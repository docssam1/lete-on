(function (root) {
  "use strict";

  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const frac = (n, d, paired = false) => `<mfrac${paired ? ' class="paper-board-paired"' : ""}><mn>${n}</mn><mn>${d}</mn></mfrac>`;
  const power = (base, exp) => `<msup><mn>${base}</mn><mn>${exp}</mn></msup>`;
  const productDenominator = (a, b) => `<mfrac><mn>1</mn><mrow><mn>${a}</mn><mo>×</mo><mn>${b}</mn></mrow></mfrac>`;
  const multiply = "<mo>×</mo>";
  const plus = "<mo>+</mo>";
  const minus = "<mo>−</mo>";
  const equals = "<mo>=</mo>";
  const open = "<mo>(</mo>";
  const close = "<mo>)</mo>";

  const questions2020 = {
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
          math: [power(3, 4) + equals + "<mn>81</mn>", "<mn>6</mn>" + multiply + "<mn>1</mn>" + equals]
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
          math: [frac(1, 5) + multiply + open + frac(1, 20) + minus + frac(1, 2020) + close + multiply + "<mn>2020</mn>" + equals]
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
    }
  };
  root.GFIELDSASMOWorkedReview = Object.freeze({ 2020: questions2020 });
})(window);
