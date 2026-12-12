(function (root) {
  "use strict";

  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const number = value => `<mn>${value}</mn>`;
  const frac = (n, d, paired = false) => `<mfrac${paired ? ' class="paper-board-paired"' : ""}><mn>${n}</mn><mn>${d}</mn></mfrac>`;
  const power = (base, exp) => `<msup><mn>${base}</mn><mn>${exp}</mn></msup>`;
  const productDenominator = (a, b) => `<mfrac><mn>1</mn><mrow><mn>${a}</mn><mo>×</mo><mn>${b}</mn></mrow></mfrac>`;
  const multiply = "<mo>×</mo>";
  const plus = "<mo>+</mo>";
  const minus = "<mo>−</mo>";
  const equals = "<mo>=</mo>";
  const open = "<mo>(</mo>";
  const close = "<mo>)</mo>";

  const factorial = n => number(n) + "<mo>!</mo>";
  const digitSum = "<mi>A</mi>" + plus + "<mi>B</mi>";
  const packColumns = [tr("전체", "Total", "总数"), tr("3개 묶음", "Packs of 3", "3个一包"), tr("7개 묶음", "Packs of 7", "7个一包")];
  const sequenceCrop = [65, 328, 290, 57];
  const sequenceArcs = [
    "M253 372 Q258 383 266 372 l-3 1 m3 -1 l-1 3",
    "M266 372 Q271 383 278 372 l-3 1 m3 -1 l-1 3",
    "M278 372 Q283 383 291 372 l-3 1 m3 -1 l-1 3",
    "M291 372 Q298 383 305 372 l-3 1 m3 -1 l-1 3",
    "M305 372 Q311 383 321 372 l-3 1 m3 -1 l-1 3"
  ];
  const cluesCrop = [82, 148, 441, 128];
  const primaryFour = tr("4학년", "Primary 4", "小四");
  const target = tr("찾는 학생", "Matches both", "两项都符合");
  const schoolColumns = [tr("학생", "Student", "学生"), tr("학교", "School", "学校"), tr("학년", "Level", "年级")];
  const schoolRows = [
    ["Hailey", "Bright", "—"],
    ["Lydia", "—", primaryFour],
    ["Julia", "Bright", "—"],
    ["Asher", "—", "—"],
    ["Charles", "—", primaryFour]
  ];
  const voteColumns = [tr("결과", "Outcome", "结果"), "Amelia", "Diana"];
  const voteCaption = tr("현재 표 + 새 표 = 최종 득표", "Votes counted + new votes = final total", "已点算票数＋新得票数＝最终票数");
  const tiedVotes = [tr("동률", "Tie", "同票"), "90 + 44 = 134", "78 + 56 = 134"];
  const winningVotes = [tr("승리", "Win", "胜出"), "90 + 45 = 135", "78 + 55 = 133"];

  const questions2020 = {
    1: {
      crop: [65, 123, 370, 163],
      title: tr("가운데 수로 묶어 계산하기", "Use the middle number", "用中间的数来计算"),
      hint: tr("2019와 2021은 각각 2020과 얼마나 차이 나나요?", "How far are 2019 and 2021 from 2020?", "2019和2021各与2020相差多少？"),
      steps: [
        {
          title: tr("곱셈의 두 수 바꾸어 쓰기", "Rewrite the two factors", "改写两个因数"),
          text: tr("2019는 2020보다 1 작고, 2021은 2020보다 1 큽니다. 두 수를 2020을 기준으로 나타내세요.", "One factor is 1 below 2020 and the other is 1 above it. Express both factors using 2020.", "一个因数比2020小1，另一个比2020大1。用2020来表示这两个因数。"),
          crop: [65, 148, 370, 51],
          marks: ["M301 188 Q315 193 329 188", "M344 188 Q355 193 369 188"],
          math: [number(2019) + multiply + number(2021) + equals + open + number(2020) + minus + number(1) + close + multiply + open + number(2020) + plus + number(1) + close]
        },
        {
          title: tr("분배법칙으로 같은 항 없애기", "Use the distributive property", "用乘法分配律展开"),
          text: tr("두 괄호를 펼치면 2020을 한 번 더하고 한 번 뺍니다. 둘이 없어지고 2020의 제곱에서 1을 뺀 값이 남습니다.", "Expanding the product adds 2020 once and subtracts it once. Those terms cancel, leaving the square of 2020 minus 1.", "展开后，2020一加一减，互相抵消。剩下2020的平方减1。"),
          crop: [65, 148, 370, 51],
          marks: ["M301 188 Q335 193 369 188"],
          math: [power(2020, 2) + plus + number(2020) + minus + number(2020) + minus + number(1) + equals + power(2020, 2) + minus + number(1)]
        },
        {
          title: tr("두 곱의 차 계산하기", "Find the difference of the two products", "求两个乘积的差"),
          text: tr("두 번째 곱은 첫 번째 곱보다 1 작습니다. 두 곱의 차를 구하세요.", "The second product is 1 less than the first. Find the difference.", "第二个乘积比第一个小1。求这两个乘积的差。"),
          crop: [65, 148, 370, 51],
          marks: ["M220 188 Q258 193 296 188", "M301 188 Q335 193 369 188"],
          math: [power(2020, 2) + minus + open + power(2020, 2) + minus + number(1) + close + equals + number(1)]
        }
      ],
      practice: {
        question: tr("다음 식의 값을 구하세요.", "Find the value of this expression.", "求下面这个算式的值。"),
        math: [number(400) + multiply + number(400) + minus + number(396) + multiply + number(404)],
        answer: "16",
        hint: tr("396과 404는 400보다 각각 4 작고 4 큽니다.", "One factor is 4 below 400 and the other is 4 above it.", "一个因数比400小4，另一个比400大4。"),
        solution: tr("396과 404의 곱에서 400에 4를 곱한 부분은 더해졌다가 빠집니다. 400의 제곱에서 4의 제곱을 뺀 값이 남으므로 두 곱의 차는 16입니다.", "When you expand the second product, the terms adding and subtracting 400 times 4 cancel. The product is 400 squared minus 4 squared, so the difference is 16.", "展开第二个乘积时，400乘4的两项一加一减，互相抵消。剩下400的平方减4的平方，所以两个乘积的差是16。"),
        solutionMath: [power(400, 2) + minus + open + power(400, 2) + minus + power(4, 2) + close + equals + number(16)]
      }
    },
    2: {
      crop: [65, 305, 290, 165],
      title: tr("이웃한 항의 차", "Differences between neighbouring terms", "相邻两项的差"),
      hint: tr("앞의 수에서 다음 수로 갈 때 얼마나 늘어나는지 살펴보세요.", "Compare how much each term increases from the one before it.", "看看每一项比前一项增加多少。"),
      steps: [
        {
          title: tr("이웃한 수끼리 빼기", "Subtract neighbouring terms", "把相邻两项相减"),
          text: tr("다음 수에서 바로 앞 수를 뺍니다. 처음 두 차는 1과 4입니다.", "Subtract the previous term from the next term. The first two differences are 1 and 4.", "用后一项减前一项。最前面两个差是1和4。"),
          crop: sequenceCrop,
          marks: sequenceArcs.slice(0, 2),
          math: [number(2) + minus + number(1) + equals + number(1) + '<mspace width="1em"/>' + number(6) + minus + number(2) + equals + number(4)]
        },
        {
          title: tr("차를 제곱수로 쓰기", "Recognise the square numbers", "找出平方数"),
          text: tr("같은 방법으로 차를 더 구하면, 늘어난 양은 1부터 5까지의 수를 제곱한 값과 차례로 같습니다.", "Continue finding the differences. The increases are the squares of the numbers from 1 to 5, in order.", "继续求出各项的差。每次增加的数依次是1到5的平方。"),
          crop: sequenceCrop,
          marks: sequenceArcs,
          math: [[1, 2, 3, 4, 5].map(value => power(value, 2)).join("<mo>,</mo>")]
        },
        {
          title: tr("같은 규칙 이어 가기", "Continue the pattern", "按同一规律接着算"),
          text: tr("이 규칙이 이어지면 다음에는 6의 제곱만큼 늘어납니다. 마지막 수에 그 값을 더하세요.", "If the pattern continues, the next increase is 6 squared. Add it to the last term.", "如果继续按这个规律排列，下一次增加的是6的平方。把它加到最后一项。"),
          crop: sequenceCrop,
          marks: ["M319 372 Q327 383 336 372 l-4 1 m4 -1 l-1 4"],
          math: [number(56) + plus + power(6, 2) + equals + number(56 + 6 ** 2)]
        }
      ],
      practice: {
        question: tr("첫 번째 그림에 타일 8장이 있습니다. 두 번째 그림을 만들 때 1²장, 세 번째 그림을 만들 때 2²장을 붙입니다. 그다음도 같은 규칙으로 붙일 때, 여섯 번째 그림에는 세 번째 그림보다 타일이 몇 장 더 있나요?", "Figure 1 has 8 tiles. Add 1² tiles to make figure 2 and 2² more to make figure 3. If the rule continues, how many more tiles are in figure 6 than in figure 3?", "第1个图形有8块方砖。加1²块得到第2个图形，再加2²块得到第3个图形。按同一规律继续，第6个图形比第3个图形多多少块方砖？"),
        answer: "50",
        hint: tr("세 번째에서 네 번째로 갈 때부터 더하세요.", "Start with the tiles added between figures 3 and 4.", "从第3个图形到第4个图形之间增加的方砖开始算。"),
        solution: tr("세 번째 그림에 이미 있는 타일은 두 그림에 모두 들어갑니다. 그 뒤에 붙인 제곱수 세 개만 더합니다.", "The tiles in figure 3 also appear in figure 6. Add only the three square numbers of tiles placed after figure 3.", "第3个图形里的方砖在第6个图形中也有。只需把后来三次增加的平方数相加。"),
        solutionMath: [power(3, 2) + plus + power(4, 2) + plus + power(5, 2) + equals + number(50)]
      }
    },
    3: {
      crop: [65, 495, 460, 214],
      title: tr("묶음으로 만들 수 있는 수", "Totals you can make with whole packs", "用整包凑成的总数"),
      hint: tr("연달아 세 수를 만들 수 있으면 각각에 3개 묶음을 하나씩 더해 보세요.", "If you can make three consecutive totals, try adding one pack of 3 to each.", "如果能凑出连续三个总数，试试分别再加一包3个的。"),
      steps: [
        {
          title: tr("연달아 세 수 만들기", "Make three consecutive totals", "凑出连续三个总数"),
          text: tr("두 종류의 묶음을 조합하면 12개, 13개, 14개를 차례로 만들 수 있습니다.", "Combining the two pack sizes lets you make 12, 13 and 14.", "搭配两种大小的包装，可以依次凑出12个、13个和14个。"),
          crop: [65, 519, 460, 68],
          marks: ["M471 539 Q488 544 504 539"],
          table: { columns: packColumns, rows: [["12", "4", "0"], ["13", "2", "1"], ["14", "0", "2"]] }
        },
        {
          title: tr("3개씩 더 붙이기", "Add one pack of 3 at a time", "每次再加一包3个的"),
          text: tr("12, 13, 14에 3개 묶음을 하나씩 더하면 15, 16, 17입니다. 이 일을 반복하면 12 이상인 수를 모두 만들 수 있습니다.", "Add one pack of 3 to 12, 13 and 14 to get 15, 16 and 17. Repeating this covers every whole number from 12 onwards.", "在12、13、14的基础上分别加一包3个的，就得到15、16、17。不断重复这个做法，就能凑出从12开始的每个整数。"),
          crop: [65, 519, 460, 68],
          marks: ["M471 539 Q488 544 504 539", "M283 582 Q341 587 401 582"],
          table: { columns: packColumns, rows: [["12 → 15", "4 → 5", "0"], ["13 → 16", "2 → 3", "1"], ["14 → 17", "0 → 1", "2"]] }
        },
        {
          title: tr("11개가 되는지 확인하기", "Check whether 11 is possible", "检验能否凑出11个"),
          text: tr("11개 이하에서는 7개 묶음을 쓰지 않거나 하나만 쓸 수 있습니다. 그러면 3개 묶음으로 채울 수로 11이나 4가 남습니다. 둘 다 3의 배수가 아니어서 11개는 만들 수 없습니다.", "To get 11, you can use either no packs of 7 or one. You would have to make 11 or 4 with packs of 3, and neither is a multiple of 3. So 11 is impossible.", "要凑出11个，7个一包的只能用0包或1包。剩下的11个或4个都不是3的倍数，不能用整包3个的凑成。因此11个买不到。"),
          crop: [65, 561, 460, 143],
          marks: ["M283 582 Q341 587 401 582"],
          math: [number(11) + minus + number(7) + equals + number(4)]
        }
      ],
      practice: {
        question: tr("스티커는 4장 묶음이나 9장 묶음으로만 살 수 있습니다. 정확히 살 수 없는 스티커 수 중 가장 큰 수는 얼마인가요?", "Stickers are sold only in packs of 4 or packs of 9. What is the greatest number of stickers you cannot buy exactly?", "贴纸只按每包4张或每包9张出售。不能恰好买到的最大张数是多少？"),
        answer: "23",
        hint: tr("24, 25, 26, 27을 만든 뒤 4장 묶음을 하나씩 더해 보세요.", "Make 24, 25, 26 and 27 first. Then try adding packs of 4.", "先凑出24、25、26、27，再分别加4张一包的。"),
        solution: tr("24, 25, 26, 27은 각각 4×6, 9+4×4, 9×2+4×2, 9×3으로 만들 수 있습니다. 각각에 4를 반복해서 더하면 24 이상은 모두 가능합니다. 23에서는 9를 0번, 1번, 2번 쓸 때 남는 수가 23, 14, 5입니다. 어느 수도 4의 배수가 아니므로 답은 23입니다.", "Make 24, 25, 26 and 27 as 4×6, 9+4×4, 9×2+4×2 and 9×3. Repeatedly adding 4 covers every total from 24 onwards. With zero, one or two packs of 9, the amounts left to make 23 are 23, 14 and 5. None is a multiple of 4, so 23 is the answer.", "24、25、26、27可以分别写成4×6、9+4×4、9×2+4×2、9×3。接着不断加4，就能凑出24以上的每个整数。要凑23张，用0、1或2包9张的，分别还差23、14、5。它们都不是4的倍数，所以答案是23。")
      }
    },
    8: {
      crop: [65, 76, 399, 174],
      title: tr("5의 배수와 9의 배수", "Divisibility by 5 and 9", "5和9的倍数"),
      hint: tr("45는 5와 9의 곱입니다. 각 배수의 판정법을 하나씩 써 보세요.", "Since 45 is 5 times 9, apply the divisibility rules for 5 and 9.", "45等于5乘9。分别用5和9的倍数特征来判断。"),
      steps: [
        {
          title: tr("일의 자리의 범위", "Limit the ones digit", "确定个位的范围"),
          text: tr("45의 배수는 5의 배수입니다. 따라서 일의 자리 B는 0 또는 5입니다.", "A multiple of 45 is a multiple of 5. The ones digit B is therefore 0 or 5.", "45的倍数也是5的倍数，所以个位数字B只能是0或5。"),
          crop: [65, 106, 399, 28],
          marks: ["M190 126 Q207 130 224 126", "M301 126 Q310 130 318 126"],
          math: [number(45) + equals + number(5) + multiply + number(9)]
        },
        {
          title: tr("각 자리 숫자를 더하기", "Add the digits", "把各位数字相加"),
          text: tr("45의 배수는 9의 배수이기도 합니다. 가운데 세 숫자의 합이 18이므로 A와 B의 합도 9의 배수여야 합니다.", "A multiple of 45 is also a multiple of 9. The middle three digits add to 18, so A plus B must be a multiple of 9.", "45的倍数也是9的倍数。中间三个数字之和是18，因此A与B的和也必须是9的倍数。"),
          crop: [65, 106, 399, 28],
          marks: ["M190 126 Q207 130 224 126"],
          math: [number(5) + plus + number(4) + plus + number(9) + equals + number(18)]
        },
        {
          title: tr("가능한 9의 배수 찾기", "Find the only possible multiple of 9", "找出唯一可能的9的倍数"),
          text: tr("맨 앞 숫자 A는 1부터 9까지이고, B는 최대 5입니다. 두 수의 합은 1부터 14 사이입니다. 그 사이의 9의 배수는 하나뿐입니다.", "The first digit A is between 1 and 9, and B is at most 5. Their sum is between 1 and 14. There is only one multiple of 9 in that interval.", "首位数字A是1到9，B最大是5。它们的和在1到14之间，这个范围内只有一个9的倍数。"),
          crop: [65, 106, 399, 28],
          marks: ["M414 126 Q432 130 449 126"],
          math: [number(1) + "<mo>≤</mo>" + digitSum + "<mo>≤</mo>" + number(14), digitSum + equals + number(9)]
        }
      ],
      practice: {
        question: tr("다섯 자리 수 A372B는 45의 배수입니다. A와 B의 합을 구하세요.", "The five-digit number A372B is a multiple of 45. Find the sum of A and B.", "五位数A372B是45的倍数。求A与B的和。"),
        answer: "6",
        hint: tr("가운데 세 숫자의 합은 12입니다. A와 B의 합은 최대 14입니다.", "The middle three digits add to 12. The sum of A and B is at most 14.", "中间三个数字之和是12。A与B的和最大是14。"),
        solution: tr("B는 0 또는 5라서 A+B는 1 이상 14 이하입니다. 전체 자리 숫자의 합은 13부터 26 사이이고, 이 사이에서 9의 배수는 18뿐입니다. 18에서 12를 빼면 6입니다.", "Since B is 0 or 5, A+B is from 1 to 14. The digit sum is from 13 to 26, and its only possible multiple of 9 is 18. Subtract 12 to get 6.", "B是0或5，所以A+B在1到14之间。所有数位上的数字之和在13到26之间，唯一可能的9的倍数是18。18减12等于6。"),
        solutionMath: [digitSum + equals + number(18) + minus + number(12) + equals + number(6)]
      }
    },
    12: {
      crop: [65, 76, 462, 218],
      title: tr("공통인수로 끝의 0 세기", "Use a common factor to count trailing zeros", "提取公因数，数末尾的零"),
      hint: tr("9!의 곱셈을 펼쳐 보면 8!에 어떤 수를 곱한 것인가요?", "Expand 9!. Which factor is multiplied by 8!?", "展开9!，它等于8!乘哪个数？"),
      steps: [
        {
          title: tr("공통인수 8!로 묶기", "Factor out 8!", "提取公因数8!"),
          text: tr("9!은 8!에 9를 곱한 값입니다. 두 항에서 8!을 묶으면 1+9가 남습니다.", "The value of 9! is 9 times 8!. Factor 8! out of both terms, leaving 1+9.", "9!等于8!乘9。两项都提取8!后，括号里剩下1+9。"),
          crop: [65, 149, 462, 29],
          marks: ["M294 170 Q310 174 329 170"],
          math: [factorial(8) + plus + factorial(9) + equals + factorial(8) + multiply + open + number(1) + plus + number(9) + close]
        },
        {
          title: tr("10을 만드는 인수 찾기", "Find factors that make 10", "找出乘积为10的因数"),
          text: tr("곱의 끝에 0 하나를 만들려면 인수 2와 5가 한 쌍 필요합니다. 8!의 인수 1부터 8 가운데 5를 만들 수 있는 곳은 5 한 개뿐입니다. 따라서 8! 끝의 0은 하나입니다.", "One trailing zero needs a pair of factors 2 and 5. In the product of the numbers 1 to 8, only 5 provides a factor of 5. There are plenty of factors of 2, so 8! ends in one zero.", "积的末尾每出现一个0，就需要一对因数2和5。在1到8的乘积中，只有5提供一个因数5，而因数2足够，所以8!末尾有一个0。"),
          crop: [65, 149, 462, 29],
          marks: ["M294 170 Q310 174 329 170"],
          math: [number(2) + multiply + number(5) + equals + number(10)]
        },
        {
          title: tr("10을 더 곱하면 늘어나는 0", "Account for the extra factor of 10", "算上多乘10产生的零"),
          text: tr("8!에 10을 곱하면 끝의 0이 하나 더 늘어납니다. 모두 몇 개인지 세어 보세요.", "Multiplying 8! by 10 adds one more trailing zero. Count the zeros altogether.", "8!再乘10，末尾多一个0。算一算一共有几个0。"),
          crop: [65, 149, 462, 29],
          marks: ["M196 170 Q208 174 218 170"],
          math: [factorial(8) + multiply + number(10), number(1) + plus + number(1) + equals + number(2)]
        }
      ],
      practice: {
        question: tr("19! + 20!의 끝에는 0이 몇 개 연달아 있나요? n!은 1부터 n까지 자연수를 모두 곱한 수입니다.", "How many consecutive zeros are at the end of 19! + 20!? Here n! is the product of the whole numbers from 1 to n.", "19! + 20!的末尾有几个连续的0？这里的n!表示从1到n的所有正整数的乘积。"),
        answer: "3",
        hint: tr("19!로 묶은 뒤 인수 5가 몇 개인지 세어 보세요.", "Factor out 19!, then count the factors of 5 in the product.", "提取19!，再数一数乘积中有几个因数5。"),
        solution: tr("19!로 묶으면 19! × 21입니다. 5, 10, 15가 인수 5를 하나씩 제공합니다. 21에는 인수 5가 없고 인수 2는 충분하므로 끝에 0이 세 개 생깁니다.", "The sum is 19! × 21. The factors 5, 10 and 15 each provide one factor of 5. There is no factor of 5 in 21 and there are enough factors of 2. The product ends in three zeros.", "提取19!后得到19! × 21。5、10、15各提供一个因数5。21没有因数5，而因数2足够，所以积的末尾有三个0。"),
        solutionMath: [factorial(19) + plus + factorial(20) + equals + factorial(19) + multiply + open + number(1) + plus + number(20) + close + equals + factorial(19) + multiply + number(21)]
      }
    },
    14: {
      crop: [65, 76, 460, 314],
      title: tr("학교와 학년 조건", "School and level clues", "学校和年级的条件"),
      hint: tr("같은 학교에 다니는 두 사람이나 같은 학년인 두 사람을 한 묶음으로 놓아 보세요.", "Start by grouping a pair that must be at the same school or in the same level.", "先把必须在同一所学校或同一个年级的两个人分成一组。"),
      steps: [
        {
          title: tr("학교가 같은 두 사람", "The same school", "在同一所学校的两个人"),
          text: tr("Hailey와 Julia가 Light의 두 자리를 차지하면 Asher와 Charles는 둘 다 Bright에 다닙니다. 서로 다른 학교에 다니므로 Hailey와 Julia는 Bright입니다.", "If Hailey and Julia filled both places at Light, Asher and Charles would both go to Bright. Since those two go to different schools, Hailey and Julia must go to Bright.", "如果Hailey和Julia占了Light的两个名额，Asher和Charles就都在Bright。但这两人不同校，因此Hailey和Julia都在Bright。"),
          crop: cluesCrop,
          marks: ["M108 219 Q230 224 348 219", "M108 236 Q210 241 316 236", "M108 269 Q150 272 191 269"],
          table: { columns: schoolColumns, rows: schoolRows.map(([name, school]) => [name, school, "—"]) }
        },
        {
          title: tr("학년이 같은 두 사람", "The same level", "在同一个年级的两个人"),
          text: tr("Lydia와 Charles가 6학년의 두 자리를 차지하면 Julia와 Asher가 모두 4학년이 됩니다. Julia와 Asher의 학년이 다르므로 Lydia와 Charles는 4학년입니다.", "If Lydia and Charles filled both Primary 6 places, Julia and Asher would both be in Primary 4. Those two are in different levels, so Lydia and Charles are in Primary 4.", "如果Lydia和Charles占了小六的两个名额，Julia和Asher就都在小四。但这两人的年级不同，因此Lydia和Charles都在小四。"),
          crop: cluesCrop,
          marks: ["M108 169 Q225 174 341 169", "M108 186 Q214 191 321 186", "M108 202 Q308 207 507 202"],
          table: { columns: schoolColumns, rows: schoolRows }
        },
        {
          title: tr("두 조건을 함께 만족하는 학생", "Who can meet both conditions?", "谁能同时符合两个条件？"),
          text: tr("Bright인 두 사람과 4학년인 두 사람을 제외합니다. Light에 다니는 6학년이 한 명 있으므로 남은 사람을 고릅니다.", "Eliminate the two at Bright and the two in Primary 4. Since there is a Primary 6 student at Light, the only person left must be that student.", "排除Bright的两人和小四的两人。题目说明Light有一位小六学生，所以只能是剩下的人。"),
          crop: [65, 274, 460, 113],
          marks: ["M80 294 Q205 299 326 294", "M89 368 Q118 372 140 367"],
          table: { columns: schoolColumns, rows: schoolRows.map((row, i) => i === 3 ? [row[0], "Light", tr("6학년", "Primary 6", "小六")] : row), marked: [3], status: target }
        }
      ],
      practice: {
        question: tr("작품 A–F 중 3개가 결선에 올랐습니다. 두 작품은 파란 카드, 나머지는 노란 카드입니다. 결선에 오른 작품 중 파란 카드를 붙인 것은 어느 작품인가요?", "Three of the six designs A to F are finalists. Two designs have blue cards and the rest have yellow cards. Which finalist has a blue card?", "作品A至F中有3件入围。2件贴蓝卡，其余贴黄卡。哪件入围作品贴蓝卡？"),
        clues: [
          tr("결선 작품의 파란 카드는 하나뿐입니다.", "Exactly one finalist has a blue card.", "入围作品中只有1件贴蓝卡。"),
          tr("A와 B는 둘 다 결선에 올랐거나 둘 다 오르지 못했습니다. E와 F도 마찬가지입니다.", "A and B are either both finalists or neither is. The same is true of E and F.", "A和B要么都入围，要么都没入围，E和F也一样。"),
          tr("C와 D 중 하나만 결선에 올랐고, A는 결선에 오르지 않았습니다.", "Exactly one of C and D is a finalist. A is not a finalist.", "C和D中只有1件入围，A没入围。"),
          tr("E와 F의 카드 색은 같습니다. C와 D의 색은 다릅니다. D의 카드 색은 A와 같고, B는 노란 카드입니다.", "E and F have cards of the same colour. C and D have different colours. D has the same colour as A, and B has a yellow card.", "E和F的卡同色，C和D的卡不同色，D和A的卡同色，B贴黄卡。")
        ],
        options: ["A", "B", "C", "D", "E", "F"],
        answer: "D",
        hint: tr("A가 결선에 오르지 않았어요. 그러면 E와 F는 둘 다 결선에 올랐을까요?", "A is not a finalist. What does that tell you about E and F?", "A没入围。想一想，E和F都入围了吗？"),
        solution: tr("A와 B가 빠지므로 E와 F는 둘 다 결선에 올랐습니다. 결선의 파란 카드는 하나뿐이라 같은 색인 E와 F는 둘 다 노란색입니다. B도 노란색입니다. A와 D까지 노란색이면 C만 파란색이 되어 파란 카드가 두 장이라는 조건에 어긋납니다. A와 D가 파란색이고, A는 결선에 오르지 않았으므로 답은 D입니다.", "A and B are out, so E and F are both finalists. They share a colour and only one finalist has a blue card, so both have yellow cards. B is yellow too. If A and D were also yellow, only C could be blue. There are two blue cards, so A and D must be blue. A is out, leaving D.", "A和B都没入围，所以E和F都入围。E和F的卡同色，入围作品中只有1件贴蓝卡，所以E和F都贴黄卡。B也贴黄卡。如果A和D也贴黄卡，就只有C贴蓝卡。因为蓝卡有两张，A和D都贴蓝卡。A没入围，所以答案是D。")
      }
    },
    16: {
      crop: [65, 234, 310, 100],
      title: tr("곱의 일의 자리", "The ones digit of a product", "积的个位数字"),
      hint: tr("인수 2와 인수 3을 하나씩 묶으면 곱은 얼마일까요?", "What is the product of one factor of 2 and one factor of 3?", "把一个因数2和一个因数3配成一组，乘积是多少？"),
      steps: [
        {
          title: tr("인수의 개수 세기", "Count the factors", "数一数因数"),
          text: tr("2는 20개, 3은 24개입니다. 두 수를 하나씩 짝지으면 몇 묶음을 만들 수 있는지 세어 보세요.", "There are twenty factors of 2 and twenty-four of 3. Count how many pairs have one of each.", "有20个因数2和24个因数3。每组各取一个，看看能配成多少组。"),
          marks: ["M223 327 Q258 330 293 327", "M307 327 Q337 330 366 327"],
          math: [power(2, 20) + multiply + power(3, 24)]
        },
        {
          title: tr("2와 3을 짝짓기", "Pair each 2 with a 3", "把2和3配对"),
          text: tr("한 묶음의 곱은 6입니다. 스무 묶음을 만든 뒤 3이 네 개 남습니다.", "Each pair has a product of 6. After making twenty pairs, four factors of 3 remain.", "每组的乘积是6。配成20组后，还剩4个因数3。"),
          marks: ["M225 297 C242 284 287 284 309 297", "M303 293 L309 297 L304 300", "M307 327 Q337 330 366 327"],
          math: [power(2, 20) + multiply + power(3, 24) + equals + power(6, 20) + multiply + power(3, 4)]
        },
        {
          title: tr("일의 자리만 곱하기", "Multiply the ones digits", "用个位数字相乘"),
          text: tr("일의 자리가 6인 수에 6을 곱해도 일의 자리는 6입니다. 남은 3 네 개의 곱은 81이므로 두 부분의 일의 자리를 곱합니다.", "A number ending in 6 still ends in 6 when multiplied by 6. The other four factors of 3 multiply to 81. Multiply the two ones digits.", "个位是6的数乘以6，积的个位仍是6。剩下4个因数3的乘积是81。最后把两部分的个位数字相乘。"),
          marks: ["M223 327 Q258 330 293 327", "M307 327 Q337 330 366 327", "M371 315 Q374 295 369 289"],
          math: [power(3, 4) + equals + "<mn>81</mn>", "<mn>6</mn>" + multiply + "<mn>1</mn>" + equals],
          appendAnswer: true
        }
      ],
      practice: {
        question: tr("다음 곱의 일의 자리 숫자를 구하세요.", "Find the ones digit of this product.", "求下面这个乘积的个位数字。"),
        math: [power(3, 7) + multiply + power(2, 10) + multiply + power(7, 2)],
        answer: "2",
        hint: tr("3 일곱 개와 2 일곱 개를 짝짓고, 남은 인수를 따로 곱해 보세요.", "Pair seven factors of 3 with seven factors of 2. Work out the product of the remaining factors separately.", "先把7个因数3和7个因数2配对，再把剩下的因数相乘。"),
        solution: tr("일곱 묶음의 곱은 일의 자리가 6입니다. 남은 인수의 곱은 392입니다. 6과 392의 일의 자리인 2를 곱하면 12가 됩니다.", "The seven pairs give a product ending in 6. The remaining factors multiply to 392. Multiplying the ones digits, 6 and 2, gives 12.", "7组的乘积个位是6。剩下的因数相乘得392。两个个位数字6和2相乘得12。"),
        solutionMath: [power(3, 7) + multiply + power(2, 10) + multiply + power(7, 2) + equals + power(6, 7) + multiply + "<mn>392</mn>"]
      }
    },
    18: {
      crop: [65, 75, 390, 104],
      title: tr("분수의 합에서 같은 항 지우기", "Cancelling terms in a sum of fractions", "用相消法计算分数的和"),
      hint: tr("분모가 이웃한 두 분수를 통분해 빼면 분자에 무엇이 남을까요?", "What is the numerator when you subtract one twenty-fifth from one twentieth?", "把相邻两个数的倒数通分相减，分子会剩下什么？"),
      steps: [
        {
          title: tr("분수 하나를 차로 나타내기", "Rewrite one term as a difference", "把一项写成两个分数的差"),
          text: tr("분자가 1인 두 분수를 통분해 빼면 분자는 두 분모의 차인 5입니다. 그 차에 5분의 1을 곱하면 원래 첫 항이 됩니다.", "Subtract the two unit fractions using a common denominator. The numerator is the difference between the original denominators, 5. Multiply by one fifth to recover the first term.", "把两个分子是1的分数通分相减，分子是原来两个分母的差5。再乘五分之一，就得到原式的第一项。"),
          marks: ["M151 171 Q171 174 192 171", "M207 171 Q227 174 247 171"],
          math: [productDenominator(20, 25) + equals + frac(1, 5) + multiply + open + frac(1, 20) + minus + frac(1, 25) + close]
        },
        {
          title: tr("더한 항과 뺀 항을 짝짓기", "Match terms with opposite signs", "把一加一减的项配对"),
          text: tr("두 번째 항도 분수의 차로 바꾸면, 같은 25분의 1이 한 번 빠지고 한 번 더해집니다. 가운데 항은 이처럼 서로 없어집니다.", "Rewrite the second term the same way. One twenty-fifth is subtracted once and added once. The terms in the middle cancel in pairs.", "用同样的方法改写第二项。二十五分之一减去一次，又加上一次。中间各项也这样两两抵消。"),
          marks: ["M181 172 Q207 181 220 172", "M214 172 L220 172 L219 177", "M235 170 Q259 178 274 170"],
          math: [open + frac(1, 20) + minus + frac(1, 25, true) + close + plus + open + frac(1, 25, true) + minus + frac(1, 30) + close + plus + "<mo>⋯</mo>"]
        },
        {
          title: tr("양끝에 남은 분수 계산하기", "Calculate with the two end terms", "计算首尾留下的分数"),
          text: tr("처음과 마지막 분수만 남습니다. 괄호 안 두 항에 2020을 곱하면 101과 1의 차가 나옵니다. 그 차를 5로 나눕니다.", "Only the first and last fractions remain. Multiply each term inside the brackets by 2020 to get the difference between 101 and 1. Then divide by 5.", "只剩下首尾两个分数。把括号内两项分别乘2020，得到101与1的差，再把这个差除以5。"),
          marks: ["M151 171 Q170 174 191 171", "M328 171 Q360 174 396 171", "M404 164 Q424 167 444 164"],
          math: [frac(1, 5) + multiply + open + frac(1, 20) + minus + frac(1, 2020) + close + multiply + "<mn>2020</mn>" + equals],
          appendAnswer: true
        }
      ],
      practice: {
        question: tr("다음 분수의 합을 구하세요.", "Find the sum of these fractions.", "求下面这些分数的和。"),
        math: [
          productDenominator(4, 8) + plus + productDenominator(8, 12) + plus + "<mo>⋯</mo>" + plus + productDenominator(28, 32)
        ],
        answer: "7/128",
        hint: tr("분모의 두 인수 차이는 4입니다. 첫 항을 두 분수의 차로 나타내 보세요.", "The two factors in each denominator differ by 4. Rewrite the first term as a difference of two fractions.", "每个分母中的两个因数相差4。把第一项写成两个分数的差。"),
        solution: tr("모든 항을 같은 방법으로 바꾸면 가운데 분수가 한 번 더해지고 한 번 빠집니다. 처음과 마지막 분수의 차에 4분의 1을 곱합니다.", "Rewrite each term in the same way. The fractions in the middle cancel in pairs. Multiply the difference between the first and last fractions by one quarter.", "用同样的方法改写每一项。中间的分数一加一减，成对抵消。用首尾两个分数的差乘四分之一。"),
        solutionMath: [frac(1, 4) + multiply + open + frac(1, 4) + minus + frac(1, 32) + close + equals + frac(7, 128)]
      }
    },
    22: {
      crop: [65, 76, 460, 113],
      title: tr("동률과 승리", "A tie and an outright win", "同票与单独胜出"),
      hint: tr("이미 센 표와 아직 세지 않은 표를 나누어 보세요.", "Separate the votes already counted from the votes still to count.", "先把已经点算的票数和还没点算的票数分开。"),
      steps: [
        {
          title: tr("아직 세지 않은 표", "Find the votes left to count", "求还没点算的票数"),
          text: tr("네 후보가 지금까지 얻은 표를 더합니다. 전체에서 그 합을 빼면 아직 세지 않은 표의 수가 나옵니다.", "Add the four counts so far. Subtract the sum from the total to find how many votes remain.", "先把四位候选人已得到的票数相加，再用总票数减去这个和。"),
          marks: ["M218 136 Q229 138 238 136", "M93 151 Q267 157 442 151"],
          math: [number(382) + minus + open + [90, 45, 69, 78].map(number).join(plus) + close + equals + number(100)]
        },
        {
          title: tr("동률이 되는 경우", "Find the split that gives a tie", "找出同票的情况"),
          text: tr("Amelia가 받지 못한 표를 현재 2위 Diana에게 모두 준다고 생각해 보세요. 격차만큼 Diana에게 12표를 먼저 주고, 나머지 88표를 똑같이 나누면 동률입니다.", "Give every vote that Amelia does not receive to Diana, the current runner-up. Give Diana 12 votes to close the gap, then split the remaining 88 equally to produce a tie.", "把Amelia没拿到的票全算给目前排名第二的Diana。先给Diana 12票追平差距，再把剩下的88票平分，两人就会同票。"),
          marks: ["M93 151 Q100 154 106 151", "M429 151 Q435 154 442 151"],
          table: { columns: voteColumns, caption: voteCaption, rows: [tiedVotes] }
        },
        {
          title: tr("승리를 보장하는 총득표", "Find the total that guarantees a win", "求保证胜出的总票数"),
          text: tr("동률을 만드는 배분에서 Diana의 표 한 장을 Amelia에게 옮기면 Amelia가 앞섭니다. 처음 얻은 표에 새로 얻은 표를 더해 최종 득표를 구하세요.", "Move one vote from Diana to Amelia in the tied split. Amelia then finishes ahead. Add her new votes to the ones already counted to get her final total.", "把同票时分给Diana的一张票改给Amelia，Amelia就会领先。把新得到的票加到已点算的票数上，求出最终票数。"),
          marks: ["M73 166 Q158 171 251 166", "M72 181 Q119 185 168 182"],
          table: { columns: voteColumns, caption: voteCaption, rows: [tiedVotes, winningVotes], marked: [1] }
        }
      ],
      practice: {
        question: tr("축제 포스터 네 작품에 모두 264표가 들어왔습니다. 지금까지 센 표는 나래 72표, 민준 54표, 서윤 38표, 지호 26표입니다. 나래가 단독 1위를 하려면 아직 세지 않은 표 중 적어도 몇 표를 받아야 하나요?", "There are 264 votes for four festival posters. So far Nara has 72 votes, Minjun 54, Seoyun 38 and Jiho 26. What is the smallest number of uncounted votes Nara needs to finish alone in first place?", "四幅庆典海报共收到264票。目前娜拉有72票、民俊54票、瑞允38票、志浩26票。娜拉至少要拿到多少张还没点算的票，才能独占第一名？"),
        answer: "29",
        hint: tr("나래가 받지 못한 표를 현재 2위가 모두 받는다고 생각해 보세요.", "Give all the votes Nara does not receive to the current runner-up.", "把娜拉没拿到的票全算给目前排名第二的人。"),
        solution: tr("남은 표 74개를 나래 28표, 민준 46표로 나누면 두 사람 모두 100표입니다. 한 표를 나래에게 옮기면 101표 대 99표가 됩니다. 나래에게 필요한 새 표는 29표입니다.", "There are 74 votes left. If Nara gets 28 and Minjun gets the other 46, both finish with 100. Move one vote to Nara and she wins 101 to 99. She needs 29 new votes.", "还剩74票。娜拉再得28票，民俊拿到其余46票时，两人都是100票。把一张票改给娜拉，她就以101票对99票胜出。娜拉至少需要29张新票。")
      }
    }
  };
  root.GFIELDSASMOWorkedReview = Object.freeze({ 2020: questions2020 });
})(window);
