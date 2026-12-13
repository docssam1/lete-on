(function (root) {
  "use strict";
  // Original strings and answer keys remain in the legacy bank. Locale records are
  // keyed by immutable item id and intentionally contain no choices' answer indexes.
  const rows = {
    "sat-foundation-rate-01": {
      en: [
        "Proportional scaling",
        "A batch of 12 muffins needs 3/4 cup of flour. How many cups are needed for 20 muffins at the same rate?",
        ["1 cup", "5/4 cup", "3/2 cups", "2 cups", "5/2 cups"],
        "Find the flour for one muffin, then multiply by 20.",
        [
          "For 12 muffins, each needs (3/4) ÷ 12 = 1/16 cup.",
          "For 20 muffins, 20 × 1/16 = 20/16 = 5/4 cups.",
        ],
        "If the number of muffins doubles, how does the amount of flour change?",
      ],
      zh: [
        "按比例扩大",
        "做12个松饼需要3/4杯面粉。按相同比例做20个松饼，需要多少杯面粉？",
        ["1杯", "5/4杯", "3/2杯", "2杯", "5/2杯"],
        "先求每个松饼需要多少面粉，再乘以20。",
        [
          "12个松饼需要3/4杯，所以每个需要(3/4)÷12=1/16杯。",
          "20个需要20×1/16=20/16=5/4杯。",
        ],
        "松饼数量变成两倍时，面粉用量会怎样变化？",
      ],
    },
    "sat-foundation-rate-02": {
      en: [
        "Interpreting distance per hour",
        "A bicycle travels 54 miles in 3 hours at a constant speed. What is its distance per hour?",
        [
          "15 miles per hour",
          "16 miles per hour",
          "18 miles per hour",
          "21 miles per hour",
          "162 miles per hour",
        ],
        "Divide the total distance by the time to find the unit rate.",
        [
          "Distance per hour is total distance ÷ time.",
          "54 ÷ 3 = 18, so the speed is 18 miles per hour.",
        ],
        "How would you calculate the distance travelled in 5 hours at the same speed?",
      ],
      zh: [
        "理解每小时行驶距离",
        "自行车以恒定速度在3小时内行驶54英里。每小时行驶多少英里？",
        [
          "每小时15英里",
          "每小时16英里",
          "每小时18英里",
          "每小时21英里",
          "每小时162英里",
        ],
        "用总路程除以时间，求单位率。",
        ["每小时路程=总路程÷时间。", "54÷3=18，因此速度是每小时18英里。"],
        "以相同速度行驶5小时，路程应怎样计算？",
      ],
    },
    "sat-foundation-percent-01": {
      en: [
        "Applying a discount rate",
        "A bag costs $80 and is discounted by 15%. What is its price after the discount?",
        ["$12", "$65", "$68", "$72", "$92"],
        "Find 15% of $80, then subtract the discount from the original price.",
        [
          "The discount is 80 × 0.15 = $12.",
          "The price after the discount is 80 − 12 = $68.",
        ],
        "Explain in two ways what percentage of the original price the discounted price represents.",
      ],
      zh: [
        "按价格计算折扣",
        "一个包原价80美元，降价15%。现在的价格是多少？",
        ["12美元", "65美元", "68美元", "72美元", "92美元"],
        "先求80美元的15%，再从原价中减去折扣额。",
        ["折扣额为80×0.15=12美元。", "折后价格为80−12=68美元。"],
        "用两种方法说明折后价格是原价的百分之几。",
      ],
    },
    "sat-foundation-percent-02": {
      en: [
        "Comparing an increase with the original amount",
        "Library visits rose from 48 in one month to 60 the next month. What was the percentage increase?",
        ["12%", "20%", "25%", "48%", "125%"],
        "Find the increase first, then divide by the original number of visits, 48.",
        [
          "The increase is 60 − 48 = 12 visits.",
          "The percentage increase is 12/48 = 1/4 = 25%. The reference amount is the original 48 visits.",
        ],
        "If visits rise from 60 to 72, is the percentage increase the same? Compare the reference amounts.",
      ],
      zh: [
        "把增加量与原数量比较",
        "图书馆访客人数从一个月的48人增加到下个月的60人。增长率是多少？",
        ["12%", "20%", "25%", "48%", "125%"],
        "先求增加人数，再除以原来的48人。",
        [
          "增加人数为60−48=12人。",
          "增长率为12/48=1/4=25%。基准量是原来的48人。",
        ],
        "访客人数从60人增加到72人时，增长率相同吗？比较基准量。",
      ],
    },
    "sat-foundation-algebra-01": {
      en: [
        "A fixed fee and a per-class fee",
        "An art class charges a $9 registration fee plus $7 for each lesson. If the total is $51, how many lessons were attended?",
        ["5", "6", "7", "8", "9"],
        "Let n be the number of lessons and write the registration fee plus lesson fees as an equation.",
        [
          "The total cost is 9 + 7n = 51.",
          "Subtract 9 from both sides: 7n = 42, so n = 6.",
        ],
        "If there were no registration fee, what would 6 lessons cost?",
      ],
      zh: [
        "固定费用与按次收费",
        "美术课收取9美元报名费，每节课另收7美元。总费用为51美元，参加了几节课？",
        ["5节", "6节", "7节", "8节", "9节"],
        "设课程次数为n，把报名费和课程费写成等式。",
        ["总费用为9+7n=51。", "两边减去9，得7n=42，因此n=6。"],
        "如果没有报名费，6节课共需多少美元？",
      ],
    },
    "sat-foundation-algebra-02": {
      en: [
        "Initial savings and weekly deposits",
        "Minji saves $20 on the first day and then adds $7 each week. Which expression gives her savings after 8 weeks, and how much will she have?",
        [
          "20 + 7 × 8 = $76",
          "7 + 20 × 8 = $167",
          "20 × 7 × 8 = $1,120",
          "20 + 8 = $28",
          "(20 + 7) × 8 = $216",
        ],
        "Separate the starting amount from the amount added each week.",
        [
          "The starting savings are $20, and $7 is added each week.",
          "After 8 weeks, the amount is 20 + 7 × 8 = $76.",
        ],
        "If the number of weeks is w, what expression represents the savings?",
      ],
      zh: [
        "起始储蓄额与每周存入的金额",
        "敏智第一天存20美元，此后每周再存7美元。8周后储蓄额可用哪个算式表示？金额是多少？",
        [
          "20+7×8=76美元",
          "7+20×8=167美元",
          "20×7×8=1,120美元",
          "20+8=28美元",
          "(20+7)×8=216美元",
        ],
        "区分起始金额和每周增加的金额。",
        ["起始储蓄额是20美元，每周增加7美元。", "8周后的金额为20+7×8=76美元。"],
        "若周数为w，储蓄额可用什么算式表示？",
      ],
    },
    "sat-foundation-algebra-03": {
      en: [
        "Representing a table of two quantities with an equation",
        "In a table, y is 7 when x is 1, and y is 13 when x is 4. On the line through these points, what is y when x is 10?",
        ["19", "21", "23", "25", "27"],
        "When x increases by 3, y increases by 6. How much does y increase when x increases by 1?",
        [
          "The rate of change is (13 − 7) ÷ (4 − 1) = 2.",
          "Substitute (1, 7) into y = 2x + b to get b = 5, so y = 2x + 5.",
          "When x = 10, y = 20 + 5 = 25.",
        ],
        "If a row with x = 0 were added to the table, what would its y-value be?",
      ],
      zh: [
        "用等式表示两个量的表格关系",
        "表中x=1时y=7，x=4时y=13。经过这两点的直线上，x=10时y是多少？",
        ["19", "21", "23", "25", "27"],
        "x增加3时，y增加6；x增加1时，y增加多少？",
        [
          "变化率为(13−7)÷(4−1)=2。",
          "把(1,7)代入y=2x+b，得b=5，因此y=2x+5。",
          "x=10时，y=20+5=25。",
        ],
        "如果表格增加x=0这一行，y值应是多少？",
      ],
    },
    "sat-foundation-data-01": {
      en: [
        "The median of an even number of data values",
        "Pages read over 8 days were 12, 15, 15, 18, 20, 20, 22, and 25. What is the median number of pages?",
        ["15", "18", "19", "20", "22"],
        "There are 8 values, so find the mean of the two middle values.",
        [
          "The two middle values are the fourth, 18, and the fifth, 20.",
          "The median is (18 + 20) ÷ 2 = 19 pages.",
        ],
        "Would the median change if the greatest value, 25, changed to 35?",
      ],
      zh: [
        "偶数个数据的中位数",
        "8天阅读页数依次为12、15、15、18、20、20、22、25页。中位数是多少页？",
        ["15页", "18页", "19页", "20页", "22页"],
        "共有8个数据，求中间两个数的平均数。",
        ["中间两个数是第4个数18和第5个数20。", "中位数为(18+20)÷2=19页。"],
        "如果最大值25变成35，中位数会改变吗？",
      ],
    },
    "sat-foundation-data-02": {
      en: [
        "Finding a missing score from the mean",
        "The mean of 4 quiz scores is 84. If three scores are 72, 81, and 89, what is the remaining score?",
        ["84", "90", "92", "94", "96"],
        "Multiply the mean by the number of scores to find their total.",
        [
          "The total of the four scores is 84 × 4 = 336.",
          "The three known scores total 72 + 81 + 89 = 242.",
          "The remaining score is 336 − 242 = 94.",
        ],
        "If the fourth score is higher than 94, what happens to the mean of the four scores?",
      ],
      zh: [
        "根据平均数求缺失分数",
        "4次测验的平均分是84分。已知三次得分为72、81、89分，另一次得分是多少？",
        ["84分", "90分", "92分", "94分", "96分"],
        "用平均数乘以成绩个数，求总分。",
        [
          "四次总分为84×4=336分。",
          "已知三次总分为72+81+89=242分。",
          "另一次得分为336−242=94分。",
        ],
        "如果第四次得分高于94分，四次平均分会怎样变化？",
      ],
    },
    "sat-foundation-data-03": {
      en: [
        "Drawing a blue card from a box",
        "A box contains 4 blue cards, 3 red cards, and 1 green card. If one card is chosen at random, what is the probability that it is blue?",
        ["1/8", "1/4", "3/8", "1/2", "5/8"],
        "Count the total number of cards and the number of blue cards, then write a fraction.",
        [
          "There are 4 + 3 + 1 = 8 cards altogether.",
          "Four are blue, so the probability is 4/8 = 1/2.",
        ],
        "If one more green card is added, does the probability of drawing blue increase or decrease?",
      ],
      zh: [
        "从盒中抽到蓝卡",
        "盒中有4张蓝卡、3张红卡和1张绿卡。随机抽取一张，抽到蓝卡的概率是多少？",
        ["1/8", "1/4", "3/8", "1/2", "5/8"],
        "数出卡片总数和蓝卡数，再写成分数。",
        ["卡片总数为4+3+1=8张。", "蓝卡有4张，因此概率为4/8=1/2。"],
        "再放入一张绿卡，抽到蓝卡的概率会增大还是减小？",
      ],
    },
    "sat-foundation-data-04": {
      en: [
        "What a sample supports",
        "The student council asks 40 students in the mathematics club to name their favourite after-school activity. 75% choose chess. Which conclusion is supported by this survey?",
        [
          "75% of all students like chess.",
          "75% of the mathematics club students who responded chose chess.",
          "Chess is the most popular activity in every club at the school.",
          "Students who did not choose chess dislike it.",
          "All 40 students surveyed will join the chess club.",
        ],
        "Check whether the group surveyed is the same as the group named in the conclusion.",
        [
          "The surveyed group is 40 mathematics club students.",
          "The supported statement is that 75% of those respondents chose chess. A representative sample is needed to generalise to all students.",
        ],
        "Whom would you select, and how, to survey the preferences of all students?",
      ],
      zh: [
        "样本能够支持什么结论",
        "学生会询问数学社团的40名学生最喜欢的课后活动，其中75%选择了国际象棋。调查支持哪项结论？",
        [
          "全校75%的学生喜欢国际象棋。",
          "作答的数学社团学生中，75%选择了国际象棋。",
          "国际象棋是学校所有社团中最受欢迎的活动。",
          "没有选择国际象棋的学生都不喜欢它。",
          "受访的40名学生都会加入国际象棋社团。",
        ],
        "检查调查对象与结论所说的群体是否相同。",
        [
          "调查对象是40名数学社团学生。",
          "可以直接得出的结论是：作答者中75%选择了国际象棋。要推广到全校，需要有代表性的样本。",
        ],
        "若要调查全校学生的偏好，应怎样抽取受访者？",
      ],
    },
    "sat-foundation-algebra-04": {
      en: [
        "When two pricing plans cost the same",
        "Equipment hire A charges $8 plus $2 per hire. Hire B charges $14 plus $1 per hire. For how many hires are the costs equal?",
        ["4", "5", "6", "7", "8"],
        "Let n be the number of hires and set the two cost expressions equal.",
        [
          "Plan A costs 8 + 2n; Plan B costs 14 + n.",
          "Solve 8 + 2n = 14 + n to get n = 6.",
          "At 6 hires, both plans cost $20.",
        ],
        "Use the expressions to check which plan costs less for fewer or more than 6 hires.",
      ],
      zh: [
        "两个收费方案何时相同",
        "器材租用方案A收取8美元基本费，每次2美元。方案B收取14美元基本费，每次1美元。租用几次时费用相同？",
        ["4次", "5次", "6次", "7次", "8次"],
        "设租用次数为n，并令两个费用表达式相等。",
        [
          "A费用为8+2n，B费用为14+n。",
          "解8+2n=14+n，得n=6。",
          "租用6次时，两种方案均为20美元。",
        ],
        "用表达式检查租用少于或多于6次时哪个方案更便宜。",
      ],
    },
    "sat-foundation-advanced-01": {
      en: [
        "Finding an equivalent expression",
        "Which expression has the same value as 3(x + 4) + 2x for every x?",
        ["5x + 7", "5x + 12", "6x + 14", "3x + 20", "5(x + 12)"],
        "Use the distributive property, then combine terms containing x.",
        [
          "Expanding 3(x + 4) gives 3x + 12.",
          "3x + 12 + 2x = 5x + 12, so the equivalent expression is 5x + 12.",
        ],
        "Substitute several values of x to check the expressions, then explain using expansion.",
      ],
      zh: [
        "找出等价表达式",
        "对所有x，哪个表达式与3(x+4)+2x的值相同？",
        ["5x+7", "5x+12", "6x+14", "3x+20", "5(x+12)"],
        "先用分配律展开，再合并含x的项。",
        ["3(x+4)展开为3x+12。", "3x+12+2x=5x+12，因此等价表达式是5x+12。"],
        "代入几个x值检验两个表达式，再用展开说明。",
      ],
    },
    "sat-foundation-advanced-02": {
      en: [
        "Evaluating a quadratic expression",
        "If f(x) = x² − 2x + 1, what is f(4)?",
        ["5", "7", "9", "11", "13"],
        "Substitute 4 for x and evaluate the power first.",
        ["f(4) = 4² − 2 × 4 + 1.", "16 − 8 + 1 = 9, so f(4) = 9."],
        "Make a table to investigate whether f(x) changes by a constant amount when x increases by 1.",
      ],
      zh: [
        "求二次表达式的值",
        "若f(x)=x²−2x+1，f(4)是多少？",
        ["5", "7", "9", "11", "13"],
        "把x替换为4，并先计算乘方。",
        ["f(4)=4²−2×4+1。", "16−8+1=9，因此f(4)=9。"],
        "列表观察x每增加1时，f(x)是否总按相同的量变化。",
      ],
    },
    "sat-foundation-advanced-03": {
      en: [
        "Checking solutions to a quadratic equation",
        "Which choice gives all values of x that satisfy x² = 49?",
        ["7 only", "−7 only", "−7 and 7", "0 and 7", "−49 and 49"],
        "Check both the positive number and the negative number whose square is 49.",
        [
          "7² = 49 and (−7)² = 49.",
          "Therefore, the two solutions are −7 and 7.",
        ],
        "Predict the solutions to x² = 36, then check by squaring.",
      ],
      zh: [
        "验证二次方程的解",
        "哪项列出了满足x²=49的所有x值？",
        ["只有7", "只有−7", "−7和7", "0和7", "−49和49"],
        "检查平方后等于49的正数和负数。",
        ["7²=49，且(−7)²=49。", "因此两个解是−7和7。"],
        "先预测x²=36的解，再用平方验证。",
      ],
    },
    "sat-foundation-advanced-04": {
      en: [
        "A quantity that doubles repeatedly",
        "There are 3 items at first, and the amount doubles at each equal time interval. How many items are there after 4 intervals?",
        ["24", "36", "48", "64", "96"],
        "Write an expression that multiplies the starting amount by 2 four times.",
        [
          "Four doublings are represented by 3 × 2⁴.",
          "Since 2⁴ = 16, 3 × 16 = 48 items.",
        ],
        "If the number of intervals is n, write an expression for the total number of items.",
      ],
      zh: [
        "数量连续翻倍",
        "起初有3件物品，每经过相同时间间隔数量就翻倍。经过4个间隔后有多少件？",
        ["24件", "36件", "48件", "64件", "96件"],
        "写出把初始数量乘以2四次的表达式。",
        ["翻倍四次可表示为3×2⁴。", "2⁴=16，所以3×16=48件。"],
        "若间隔数为n，用表达式表示物品总数。",
      ],
    },
    "sat-foundation-geometry-01": {
      en: [
        "Finding an angle in a triangle",
        "The angles of a triangle are 48°, 67°, and x°. What is x?",
        ["55°", "60°", "65°", "67°", "75°"],
        "Use the sum of the three interior angles of a triangle.",
        [
          "The interior angles of a triangle sum to 180°.",
          "x = 180° − 48° − 67° = 65°.",
        ],
        "Explain why two angles are enough to find the third when one is unknown.",
      ],
      zh: [
        "求三角形的角",
        "三角形的三个角为48°、67°和x°。x是多少？",
        ["55°", "60°", "65°", "67°", "75°"],
        "利用三角形内角和。",
        ["三角形内角和为180°。", "x=180°−48°−67°=65°。"],
        "解释为什么已知两个角就能求出第三个角。",
      ],
    },
    "sat-foundation-geometry-02": {
      en: [
        "Writing a circle's area in terms of its radius",
        "What is the area of a circle with radius 3 cm, expressed using π?",
        ["3πcm²", "6πcm²", "9πcm²", "12πcm²", "18πcm²"],
        "The area of a circle is radius × radius × π.",
        ["The area is πr².", "Substitute r = 3: π × 3² = 9πcm²."],
        "If the radius doubles to 6 cm, by what factor does the area change?",
      ],
      zh: [
        "用半径表示圆的面积",
        "半径为3cm的圆，面积用π表示是多少？",
        ["3πcm²", "6πcm²", "9πcm²", "12πcm²", "18πcm²"],
        "圆的面积公式是半径×半径×π。",
        ["圆面积为πr²。", "代入r=3，得π×3²=9πcm²。"],
        "半径加倍到6cm时，面积变为原来的几倍？",
      ],
    },
    "sat-foundation-geometry-03": {
      en: [
        "Finding the area of a parallelogram",
        "A parallelogram has a base of 8 cm and a perpendicular height of 5 cm. What is its area?",
        ["13cm²", "26cm²", "32cm²", "40cm²", "80cm²"],
        "Multiply the base by the height perpendicular to that base.",
        ["Area = base × height.", "8 × 5 = 40, so the area is 40cm²."],
        "Use a diagram to explain why using a slanted side instead of the height can give a different area.",
      ],
      zh: [
        "求平行四边形面积",
        "平行四边形的底为8cm，对应高为5cm。面积是多少？",
        ["13cm²", "26cm²", "32cm²", "40cm²", "80cm²"],
        "用底乘以与该底垂直对应的高。",
        ["面积=底×高。", "8×5=40，因此面积为40cm²。"],
        "画图说明为什么用斜边长代替高会得到不同的面积。",
      ],
    },
    "sat-foundation-geometry-04": {
      en: [
        "Finding the height from the volume of a cuboid",
        "A cuboid has a base measuring 3 cm by 4 cm and a volume of 60cm³. What is its height?",
        ["3cm", "4cm", "5cm", "12cm", "20cm"],
        "Find the area of the base first, then divide the volume by that area.",
        [
          "The base area is 3 × 4 = 12cm².",
          "Height = volume ÷ base area, so 60 ÷ 12 = 5cm.",
        ],
        "If the height doubles while the base stays the same, what happens to the volume?",
      ],
      zh: [
        "根据长方体体积求高",
        "长方体底面长3cm、宽4cm，体积为60cm³。高是多少厘米？",
        ["3cm", "4cm", "5cm", "12cm", "20cm"],
        "先求底面积，再用体积除以底面积。",
        ["底面积为3×4=12cm²。", "高=体积÷底面积，因此60÷12=5cm。"],
        "底面不变而高度加倍，体积会怎样变化？",
      ],
    },
  };
  root.GFIELDSATFoundationPracticeLocales = Object.freeze(rows);
})(typeof window !== "undefined" ? window : globalThis);
