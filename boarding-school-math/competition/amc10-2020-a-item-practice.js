(function(root){
  const previous=root.GFIELDAMCItemPractice;
  const items=[
  {
    "number": 1,
    "answer": "24",
    "tags": [
      "fraction",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "미지수 x가 (5/8)x + 1/9 = (1/6)x + 100/9를 만족한다. x의 값은 얼마인가?",
        "hint": "x가 포함된 항은 한쪽에, 상수항은 다른 쪽에 모아 보세요. 분수를 뺄 때는 공통분모를 사용하세요.",
        "working": "1. x항과 상수항을 모으면 ((5/8) − (1/6))x = 100/9 − 1/9이다.\n2. 따라서 (11/24)x = 11이고, x = 24이다.\n3. 확인: x = 24를 대입하면 양변이 모두 136/9이므로 식이 성립한다."
      },
      "en": {
        "prompt": "An unknown number x satisfies (5/8)x + 1/9 = (1/6)x + 100/9. What is x?",
        "hint": "Collect the terms containing x on one side and the constants on the other. Use a common denominator when subtracting fractions.",
        "working": "1. Collecting the x-terms and constants gives ((5/8) − (1/6))x = 100/9 − 1/9.\n2. Thus (11/24)x = 11, so x = 24.\n3. Check: substituting x = 24 makes both sides equal 136/9, so the equation holds."
      },
      "zh-Hans": {
        "prompt": "未知数 x 满足 (5/8)x + 1/9 = (1/6)x + 100/9。求 x 的值。",
        "hint": "把含 x 的项移到等式一边，常数项移到另一边；计算分数时先通分。",
        "working": "1. 移项后得到 ((5/8) − (1/6))x = 100/9 − 1/9。\n2. 因此 (11/24)x = 11，解得 x = 24。\n3. 验算：代入 x = 24，等式两边都等于 136/9，原方程成立。"
      }
    }
  },
  {
    "number": 2,
    "answer": "56",
    "tags": [
      "mean"
    ],
    "version": {
      "ko": {
        "prompt": "센서가 11개의 측정값을 기록했고 이 값들의 평균은 26이다. 그중 하나를 제외하자 나머지 10개의 평균은 23이 되었다. 제외한 측정값은 얼마인가?",
        "hint": "평균에 측정값의 개수를 곱해 전체 합을 구한 뒤, 두 합의 차이를 계산하세요.",
        "working": "1. 11개 측정값의 합은 11 × 26 = 286이다.\n2. 남은 10개 측정값의 합은 10 × 23 = 230이므로, 제외한 값은 286 − 230 = 56이다.\n3. 확인: 230 + 56 = 286이고, 286 ÷ 11 = 26이므로 주어진 평균과 일치한다."
      },
      "en": {
        "prompt": "A sensor records 11 readings with a mean of 26. One reading is removed, and the mean of the remaining 10 readings is 23. What was the removed reading?",
        "hint": "Multiply each mean by the number of readings to find the corresponding total, then compare the totals.",
        "working": "1. The sum of all 11 readings is 11 × 26 = 286.\n2. The sum of the remaining 10 readings is 10 × 23 = 230, so the removed reading is 286 − 230 = 56.\n3. Check: 230 + 56 = 286, and 286 ÷ 11 = 26, as required."
      },
      "zh-Hans": {
        "prompt": "传感器记录了11个读数，平均数为26。删去其中一个读数后，剩下10个读数的平均数为23。被删去的读数是多少？",
        "hint": "分别用平均数乘以读数的个数，求出删去前后的总和，再比较这两个总和。",
        "working": "1. 11个读数的总和是 11 × 26 = 286。\n2. 剩下10个读数的总和是 10 × 23 = 230，所以被删去的读数是 286 − 230 = 56。\n3. 验算：230 + 56 = 286，且 286 ÷ 11 = 26，符合题意。"
      }
    }
  },
  {
    "number": 3,
    "answer": "14",
    "tags": [
      "algebraic-manipulation",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "0이 아닌 두 수 m과 n이 m/n = 29/12를 만족한다. (2m + 15n)/(m − n)의 값은 얼마인가?",
        "hint": "분자와 분모를 모두 n으로 나누어 m/n만으로 나타내 보세요.",
        "working": "1. 분자와 분모를 n으로 나누면 (2m + 15n)/(m − n) = (2(m/n) + 15)/(m/n − 1)이다.\n2. m/n = 29/12를 대입하면 (58/12 + 180/12)/(17/12) = 238/17 = 14이다.\n3. 확인: m = 29, n = 12를 대입하면 원래 식은 (58 + 180)/17 = 14가 된다."
      },
      "en": {
        "prompt": "Nonzero numbers m and n satisfy m/n = 29/12. What is the value of (2m + 15n)/(m − n)?",
        "hint": "Divide both the numerator and denominator by n so the expression depends only on m/n.",
        "working": "1. Dividing the numerator and denominator by n gives (2m + 15n)/(m − n) = (2(m/n) + 15)/(m/n − 1).\n2. Substituting m/n = 29/12 gives (58/12 + 180/12)/(17/12) = 238/17 = 14.\n3. Check: taking m = 29 and n = 12 in the original expression gives (58 + 180)/17 = 14."
      },
      "zh-Hans": {
        "prompt": "非零数 m 和 n 满足 m/n = 29/12。求 (2m + 15n)/(m − n) 的值。",
        "hint": "将分子和分母同时除以 n，把整个式子化成只含 m/n 的形式。",
        "working": "1. 分子和分母同时除以 n，得到 (2m + 15n)/(m − n) = (2(m/n) + 15)/(m/n − 1)。\n2. 代入 m/n = 29/12，得 (58/12 + 180/12)/(17/12) = 238/17 = 14。\n3. 验算：取 m = 29、n = 12 代入原式，得到 (58 + 180)/17 = 14。"
      }
    }
  },
  {
    "number": 4,
    "answer": "63",
    "tags": [
      "rate",
      "money"
    ],
    "version": {
      "ko": {
        "prompt": "싱가포르의 한 인쇄소는 천을 인쇄할 때 제곱미터당 일정한 요금을 받으며 기본요금은 없다. 20제곱미터를 인쇄하는 데 35싱가포르 달러, 28제곱미터를 인쇄하는 데 49싱가포르 달러가 든다. 같은 요금으로 36제곱미터를 인쇄하면 비용은 몇 싱가포르 달러인가?",
        "hint": "인쇄 면적의 증가량에 대한 비용의 증가량으로 제곱미터당 요금을 구해 보세요.",
        "working": "1. 면적이 8제곱미터 늘 때 비용은 14싱가포르 달러 늘므로, 제곱미터당 요금은 14 ÷ 8 = 1.75싱가포르 달러이다.\n2. 36제곱미터의 비용은 36 × 1.75 = 63싱가포르 달러이다.\n3. 확인: 28제곱미터에서 36제곱미터로 늘면 8제곱미터만큼 늘어 비용이 14싱가포르 달러 증가한다. 49 + 14 = 63이다."
      },
      "en": {
        "prompt": "A print studio in Singapore charges a constant amount per square meter to print fabric, with no base fee. Printing 20 square meters costs S$35, and printing 28 square meters costs S$49. At the same rate, how many Singapore dollars does it cost to print 36 square meters?",
        "hint": "Use the change in cost divided by the change in area to find the charge per square meter.",
        "working": "1. The cost rises by S$14 for an increase of 8 square meters, so the rate is S$14 ÷ 8 = S$1.75 per square meter.\n2. Printing 36 square meters costs 36 × S$1.75 = S$63.\n3. Check: going from 28 to 36 square meters adds 8 square meters, so the cost increases by S$14. S$49 + S$14 = S$63."
      },
      "zh-Hans": {
        "prompt": "新加坡一家印刷店按每平方米收取固定费用，不收取基本费用。印刷20平方米布料收费35新加坡元，印刷28平方米收费49新加坡元。按相同单价印刷36平方米，费用是多少新加坡元？",
        "hint": "用费用的增加量除以面积的增加量，求出每平方米的收费。",
        "working": "1. 面积增加8平方米时，费用增加14新加坡元，所以每平方米的收费是 14 ÷ 8 = 1.75新加坡元。\n2. 印刷36平方米的费用是 36 × 1.75 = 63新加坡元。\n3. 验算：面积从28平方米增加到36平方米，多出8平方米，费用应增加14新加坡元；49 + 14 = 63。"
      }
    }
  },
  {
    "number": 5,
    "answer": "94",
    "tags": [
      "absolute-value",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "방정식 |x − 47|² − 18|x − 47| = 88을 만족하는 모든 실수 x의 합은 얼마인가?",
        "hint": "u = |x − 47|로 놓고 u ≥ 0을 이용해 이차방정식을 푼 다음, 가능한 x를 모두 찾아보세요.",
        "working": "1. u = |x − 47| ≥ 0으로 두면 u² − 18u − 88 = 0이고, 이는 (u − 22)(u + 4) = 0으로 인수분해된다.\n2. u ≥ 0이므로 u = 22이다. 따라서 |x − 47| = 22에서 x = 25 또는 69를 얻고, 두 해의 합은 94이다.\n3. 확인: 두 값 모두 |x − 47| = 22이므로 좌변은 22² − 18 × 22 = 88이다. 가능한 u가 더 없으므로 두 해가 전부다."
      },
      "en": {
        "prompt": "What is the sum of all real numbers x that satisfy |x − 47|² − 18|x − 47| = 88?",
        "hint": "Set u = |x − 47| and use u ≥ 0 to solve the quadratic equation; then find every possible x.",
        "working": "1. Let u = |x − 47| ≥ 0. Then u² − 18u − 88 = 0, which factors as (u − 22)(u + 4) = 0.\n2. Since u ≥ 0, u = 22. Thus |x − 47| = 22 gives x = 25 or 69, and their sum is 94.\n3. Check: for both values, |x − 47| = 22, so the left side is 22² − 18 × 22 = 88. There is no other nonnegative value of u, so these are all the solutions."
      },
      "zh-Hans": {
        "prompt": "满足方程 |x − 47|² − 18|x − 47| = 88 的所有实数 x 的和是多少？",
        "hint": "令 u = |x − 47|，利用 u ≥ 0 解这个二次方程，再找出所有可能的 x。",
        "working": "1. 令 u = |x − 47| ≥ 0，则 u² − 18u − 88 = 0，可因式分解为 (u − 22)(u + 4) = 0。\n2. 因为 u ≥ 0，所以 u = 22。于是 |x − 47| = 22，得到 x = 25 或 69，两解之和为 94。\n3. 验算：这两个值都满足 |x − 47| = 22，因此方程左边为 22² − 18 × 22 = 88。没有其他非负的 u，所以这就是全部解。"
      }
    }
  },
  {
    "number": 6,
    "answer": "52",
    "tags": [
      "multiplication-principle",
      "digits",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "숫자 0, 1, 2, 4, 5, 7, 8 중 서로 다른 네 개를 한 번씩 사용해 네 자리 수를 만든다. 이 중 15의 배수인 수는 몇 개인가?",
        "hint": "15의 배수는 끝자리가 0 또는 5이고 각 자리 숫자의 합이 3의 배수입니다. 끝자리를 먼저 정한 뒤, 맨 앞자리에 0이 오는 경우를 처리하세요.",
        "working": "1. 15의 배수가 되려면 끝자리가 0 또는 5이고, 각 자리 숫자의 합이 3의 배수여야 한다.\n2. 끝자리가 0이면 나머지 세 숫자는 {1, 4, 7} 또는 {2, 5, 8}이어야 한다. 두 경우 모두 배열은 3!가지이므로 2×6=12개이다.\n3. 끝자리가 5이면 가능한 나머지 숫자 조합은 {0, 2, 8} 하나와, {1, 4, 7}에서 둘 및 {2, 8}에서 하나를 고르는 여섯 조합이다. 0이 없는 여섯 조합은 각각 6가지 배열을 만들고, {0, 2, 8}은 맨 앞에 0이 오지 않도록 하면 3!−2!=4가지이므로 이 경우는 6×6+4=40개이다.\n4. 확인: 맨 앞자리에 0이 오는 것을 허용하면 12+42=54개이고, 그중 0으로 시작하는 경우는 끝자리가 5이고 가운데 두 자리에 2와 8이 오는 두 배열뿐이다. 따라서 54−2=52개이다."
      },
      "en": {
        "prompt": "Using four different digits from 0, 1, 2, 4, 5, 7, and 8 exactly once each, how many four-digit numbers are divisible by 15?",
        "hint": "A multiple of 15 must end in 0 or 5, and its digit sum must be divisible by 3. Choose the last digit first, then account for arrangements that begin with 0.",
        "working": "1. A number divisible by 15 must end in 0 or 5, and its digit sum must be divisible by 3.\n2. If the last digit is 0, the other three digits must be either {1, 4, 7} or {2, 5, 8}. Each triple has 3! arrangements, giving 2×6=12 numbers.\n3. If the last digit is 5, the possible triples for the other digits are {0, 2, 8}, or two digits from {1, 4, 7} and one from {2, 8}. The six triples without 0 each have 6 arrangements. For {0, 2, 8}, excluding arrangements with 0 first leaves 3!−2!=4, for a total of 6×6+4=40 numbers.\n4. Check: allowing a leading 0 would give 12+42=54 arrangements. Exactly two start with 0: they end in 5 and use 2 and 8 in the middle. Thus 54−2=52."
      },
      "zh-Hans": {
        "prompt": "从数字0、1、2、4、5、7、8中选取四个不同的数字，每个只用一次组成四位数。其中有多少个数能被15整除？",
        "hint": "15的倍数个位必须是0或5，而且各位数字之和必须是3的倍数。先确定个位，再处理最高位为0的情况。",
        "working": "1. 一个数能被15整除，个位必须是0或5，且各位数字之和必须是3的倍数。\n2. 若个位是0，其余三个数字只能是{1、4、7}或{2、5、8}。每组三个数字有3!种排列，因此共有2×6=12个数。\n3. 若个位是5，其余数字的可行组合是{0、2、8}，或从{1、4、7}中选两个、从{2、8}中选一个。六个不含0的组合各有6种排列。对于{0、2、8}，排除以0开头的排列后有3!−2!=4种，因此这一情况共有6×6+4=40个数。\n4. 检查：若暂时允许最高位为0，共有12+42=54种排列。其中恰有两种以0开头：个位是5，中间两位为2和8。因此有效数目为54−2=52。"
      }
    }
  },
  {
    "number": 7,
    "answer": "117",
    "tags": [
      "magic-square",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "첫째 항이 23이고 공차가 4인 등차수열의 아홉 항을 3×3 마방진의 칸에 하나씩 넣었다. 모든 가로줄, 세로줄, 두 대각선의 합이 같다면 가로줄 하나의 합은 얼마인가?",
        "hint": "아홉 항의 합을 먼저 구하세요. 세 가로줄은 아홉 칸을 모두 한 번씩 포함합니다.",
        "working": "1. 아홉째 항은 23+8×4=55이고, 아홉 항의 합은 9×(23+55)÷2=351이다.\n2. 세 가로줄의 공통합을 M이라 하면, 세 가로줄이 모든 칸을 한 번씩 포함하므로 3M=351이다.\n3. 따라서 M=117이다.\n4. 확인: 아홉 항의 평균은 39이다. 3×3 마방진의 가운데 수는 아홉 수의 평균이므로 가운데 수는 39이고, 마방진의 한 줄 합은 가운데 수의 세 배인 3×39=117이다."
      },
      "en": {
        "prompt": "The nine terms of an arithmetic sequence with first term 23 and common difference 4 are placed one per cell in a 3×3 magic square. If every row, column, and diagonal has the same sum, what is the sum of one row?",
        "hint": "First find the sum of all nine terms. The three rows together contain every entry exactly once.",
        "working": "1. The ninth term is 23+8×4=55, so the sum of all nine terms is 9×(23+55)÷2=351.\n2. If each row has sum M, the three rows contain every entry exactly once, so 3M=351.\n3. Therefore, M=117.\n4. Check: the mean of the nine terms is 39. In a 3×3 magic square, the center entry is the mean of all nine entries, and the magic sum is three times the center entry. Thus the row sum is 3×39=117."
      },
      "zh-Hans": {
        "prompt": "一个首项为23、公差为4的等差数列共有九项，将这九项分别填入一个3×3幻方的格子中。若每行、每列和两条对角线的和都相等，一行的和是多少？",
        "hint": "先求九项的总和。三行合起来恰好把九个格子各计算一次。",
        "working": "1. 第九项是23+8×4=55，因此九项的总和是9×(23+55)÷2=351。\n2. 设每行的和为M。三行合起来包含每个格子中的数恰好一次，所以3M=351。\n3. 因此，M=117。\n4. 检查：九项的平均数是39。3×3幻方的中心数等于九个数的平均数，而每行的和是中心数的三倍，所以行和为3×39=117。"
      }
    }
  },
  {
    "number": 8,
    "answer": "40400",
    "tags": [
      "summation",
      "pairing-and-grouping"
    ],
    "version": {
      "ko": {
        "prompt": "전자 안내판은 8부터 800까지의 8의 배수를 모두 한 번씩 표시한다. 표시된 수의 합은 얼마인가?",
        "hint": "첫 번째 수와 마지막 수, 두 번째 수와 끝에서 두 번째 수를 짝지어 보세요.",
        "working": "1. 표시되는 수는 8, 16, …, 800이며, 모두 800÷8=100개이다.\n2. 양 끝에서부터 짝지으면 각 쌍의 합은 8+800=808이다. 100개는 50쌍을 이룬다.\n3. 전체 합은 50×808=40,400이다.\n4. 확인: 이 합은 8×(1+2+…+100)=8×100×101÷2=40,400으로도 계산된다."
      },
      "en": {
        "prompt": "An electronic sign displays each multiple of 8 from 8 through 800 exactly once. What is the sum of the displayed numbers?",
        "hint": "Pair the first number with the last, the second with the second-to-last, and so on.",
        "working": "1. The displayed numbers are 8, 16, …, 800, for a total of 800÷8=100 numbers.\n2. Pairing from the two ends gives 8+800=808 for each pair. The 100 numbers make 50 pairs.\n3. Their sum is 50×808=40,400.\n4. Check: the sum is also 8×(1+2+…+100)=8×100×101÷2=40,400."
      },
      "zh-Hans": {
        "prompt": "电子显示牌把从8到800（含端点）的所有8的倍数各显示一次。这些数的总和是多少？",
        "hint": "把第一个数和最后一个数配成一组，第二个数和倒数第二个数配成一组，以此类推。",
        "working": "1. 显示的数是8、16、…、800，共有800÷8=100个。\n2. 从两端配对，每组的和都是8+800=808。100个数可以组成50组。\n3. 总和为50×808=40,400。\n4. 检查：也可计算8×(1+2+…+100)=8×100×101÷2=40,400。"
      }
    }
  },
  {
    "number": 9,
    "answer": "13860",
    "tags": [
      "least-common-multiple",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "세 경고등은 각각 18초, 35초, 44초마다 한 번씩 켜진다. 지금 동시에 켜졌다면, 몇 초 후에 세 등이 다음으로 동시에 켜지는가?",
        "hint": "세 등이 다시 동시에 켜지는 시간은 세 간격의 최소공배수입니다.",
        "working": "1. 세 등이 동시에 켜지는 시각은 18, 35, 44의 공배수이므로 가장 빠른 시각은 최소공배수이다.\n2. 소인수분해하면 18=2×3², 35=5×7, 44=2²×11이다.\n3. 따라서 최소공배수는 2²×3²×5×7×11=13,860초이다.\n4. 확인: 13,860÷18=770, 13,860÷35=396, 13,860÷44=315이다. 각 소인수의 필요한 최대 지수를 포함하므로 이보다 작은 양의 공배수는 없다."
      },
      "en": {
        "prompt": "Three warning lights flash at intervals of 18 seconds, 35 seconds, and 44 seconds. If they flash together now, how many seconds will pass before they next flash together?",
        "hint": "The next time all three lights flash together is the least common multiple of their intervals.",
        "working": "1. A time when all three lights flash together must be a common multiple of 18, 35, and 44, so the earliest such time is their least common multiple.\n2. Factor the intervals: 18=2×3², 35=5×7, and 44=2²×11.\n3. The least common multiple is therefore 2²×3²×5×7×11=13,860 seconds.\n4. Check: 13,860÷18=770, 13,860÷35=396, and 13,860÷44=315. The least common multiple uses the greatest required exponent of each prime, so no smaller positive common multiple exists."
      },
      "zh-Hans": {
        "prompt": "三盏警示灯分别每隔18秒、35秒和44秒闪亮一次。它们现在同时闪亮；多少秒后会再次同时闪亮？",
        "hint": "三盏灯再次同时闪亮的时间，就是这三个间隔的最小公倍数。",
        "working": "1. 三盏灯同时闪亮的时刻必须是18、35和44的公倍数，因此最早的时刻是它们的最小公倍数。\n2. 分解质因数：18=2×3²，35=5×7，44=2²×11。\n3. 所以最小公倍数为2²×3²×5×7×11=13,860秒。\n4. 检查：13,860÷18=770，13,860÷35=396，13,860÷44=315。这个最小公倍数取了每个质因数所需的最大指数，因此不存在更小的正公倍数。"
      }
    }
  },
  {
    "number": 10,
    "answer": "7434",
    "tags": [
      "surface-area",
      "cube-geometry",
      "sum-of-first-n-squares"
    ],
    "version": {
      "ko": {
        "prompt": "서로 닿지 않게 따로 놓인 정육면체 모형들이 있다. 변의 길이가 각각 2cm, 3cm, …, 15cm인 정육면체가 하나씩 있을 때, 이 모형들의 겉넓이 합은 몇 cm²인가?",
        "hint": "변의 길이가 k cm인 정육면체의 겉넓이는 6k² cm²입니다. 2²+…+15²를 1²+…+15²에서 빼 보세요.",
        "working": "1. 서로 닿지 않으므로 각 정육면체의 여섯 면이 모두 드러난다. 변의 길이가 k cm인 정육면체의 겉넓이는 6k² cm²이다.\n2. 전체 겉넓이는 6(2²+3²+…+15²)=6[(1²+2²+…+15²)−1]이다.\n3. 제곱수의 합 공식에 따라 1²+2²+…+15²=15×16×31÷6=1,240이다. 따라서 전체 겉넓이는 6×1,239=7,434 cm²이다.\n4. 확인: 2²+15², 3²+14², …, 8²+9²를 짝지으면 합은 229+205+185+169+157+149+145=1,239이다. 여기에 6을 곱하면 7,434 cm²이다."
      },
      "en": {
        "prompt": "A set of cube models is placed separately so that none touch. There is one cube of each integer side length from 2 cm through 15 cm. What is the sum of their surface areas, in cm²?",
        "hint": "A cube with side length k cm has surface area 6k² cm². Find 2²+…+15² by subtracting from 1²+…+15².",
        "working": "1. Since the cubes do not touch, all six faces of each cube are exposed. A cube with side length k cm has surface area 6k² cm².\n2. The total surface area is 6(2²+3²+…+15²)=6[(1²+2²+…+15²)−1].\n3. By the sum-of-squares formula, 1²+2²+…+15²=15×16×31÷6=1,240. Thus the total surface area is 6×1,239=7,434 cm².\n4. Check: pair 2² with 15², 3² with 14², and so on through 8² with 9². These pair sums total 229+205+185+169+157+149+145=1,239; multiplying by 6 gives 7,434 cm²."
      },
      "zh-Hans": {
        "prompt": "一组立方体模型彼此分开放置，互不接触。它们的棱长分别为从2厘米到15厘米的每个整数，各有一个。求这些立方体的表面积总和，单位为平方厘米。",
        "hint": "棱长为k厘米的立方体，表面积是6k²平方厘米。可以用1²+…+15²减去1，求出2²+…+15²。",
        "working": "1. 立方体彼此不接触，所以每个立方体的六个面都露在外面。棱长为k厘米的立方体表面积是6k²平方厘米。\n2. 表面积总和为6(2²+3²+…+15²)=6[(1²+2²+…+15²)−1]。\n3. 根据前n个平方数的和公式，1²+2²+…+15²=15×16×31÷6=1,240。因此表面积总和为6×1,239=7,434平方厘米。\n4. 检查：将2²与15²、3²与14²配对，一直到8²与9²，配对和为229+205+185+169+157+149+145=1,239；乘以6得7,434平方厘米。"
      }
    }
  },
  {
    "number": 11,
    "answer": "10",
    "tags": [
      "median-data",
      "perfect-square",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "기록 장치가 다섯 번의 측정값 37, 45, 260, 300, n을 기록했다. n은 1 이상 300 이하의 정수이다. 중앙값이 완전제곱수가 되도록 하는 n의 값은 몇 개인가?",
        "hint": "n을 넣어 정렬한 뒤 세 번째 수가 중앙값임을 이용하세요. 중앙값이 n과 같아지는 구간의 완전제곱수를 세어 보세요.",
        "working": "1. 고정된 측정값을 정렬하면 37, 45, 260, 300이다.\n2. 45 ≤ n ≤ 260이면 중앙값은 n이고, 이 구간 밖에서는 중앙값이 45 또는 260이다.\n3. 45와 260은 완전제곱수가 아니므로, n은 45와 260 사이의 완전제곱수여야 한다.\n4. 해당 수는 7²부터 16²까지로 모두 10개다. 확인하면 6²=36<45이고 17²=289>260이므로 빠진 제곱수는 없다."
      },
      "en": {
        "prompt": "A data logger records five readings: 37, 45, 260, 300, and n, where n is an integer from 1 through 300 inclusive. How many values of n make the median a perfect square?",
        "hint": "Insert n into the ordered list and identify the third entry. Count the perfect squares in the interval where that entry equals n.",
        "working": "1. The four fixed readings in order are 37, 45, 260, 300.\n2. When 45 ≤ n ≤ 260, the median is n; outside this interval, the median is 45 or 260.\n3. Neither 45 nor 260 is a perfect square, so n must be a perfect square strictly between 45 and 260.\n4. These are 7² through 16², giving 10 values. As a check, 6²=36<45 and 17²=289>260, so no square is missed."
      },
      "zh-Hans": {
        "prompt": "某记录器记录了五个读数：37、45、260、300 和 n，其中 n 是 1 到 300（含端点）的整数。要使这五个数的中位数是完全平方数，n 有多少种可能？",
        "hint": "把 n 插入排序后的数列，找出第三个数，再数出中位数等于 n 时相应区间内的完全平方数。",
        "working": "1. 四个固定读数按从小到大排列为 37、45、260、300。\n2. 当 45 ≤ n ≤ 260 时，中位数是 n；在此区间外，中位数是 45 或 260。\n3. 45 和 260 都不是完全平方数，所以 n 必须是严格介于 45 和 260 之间的完全平方数。\n4. 这些数是 7² 到 16²，共 10 个。检查两端：6²=36<45，17²=289>260，因此没有遗漏。"
      }
    }
  },
  {
    "number": 12,
    "answer": "32",
    "tags": [
      "median-geometry",
      "centroid",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 삼각형 PQR의 꼭짓점은 P=(−28, 30), Q=(38, 40)이다. M은 QR의 중점이고 PM은 중선이다. 삼각형의 무게중심이 G=(32, 34)일 때, R의 y좌표를 구하여라.",
        "hint": "무게중심이 중선 PM을 꼭짓점 쪽에서 2:1로 나눈다는 성질을 이용해 M을 구한 다음, 중점 관계를 적용하세요.",
        "working": "1. 무게중심은 중선을 꼭짓점에서부터 2:1로 나누므로 PG:GM=2:1이다. 따라서 좌표별로 M=(3G−P)/2이다.\n2. P=(−28, 30), G=(32, 34)를 대입하면 M=(62, 36)이다.\n3. M이 QR의 중점이므로 R=2M−Q=(86, 32)이다. 따라서 R의 y좌표는 32이다.\n4. 확인하면 세 꼭짓점의 좌표 평균은 ((−28+38+86)/3, (30+40+32)/3)=(32, 34)=G이다."
      },
      "en": {
        "prompt": "In the coordinate plane, triangle PQR has P=(−28, 30) and Q=(38, 40). M is the midpoint of QR, so PM is a median. The centroid of the triangle is G=(32, 34). Find the y-coordinate of R.",
        "hint": "Use the fact that the centroid divides a median in a 2:1 ratio measured from the vertex. Find M first, then use the midpoint relation.",
        "working": "1. The centroid divides a median in the ratio PG:GM=2:1, so coordinate-wise M=(3G−P)/2.\n2. Substituting P=(−28, 30) and G=(32, 34) gives M=(62, 36).\n3. Since M is the midpoint of QR, R=2M−Q=(86, 32). Thus the y-coordinate of R is 32.\n4. Check: the average of the vertices' coordinates is ((−28+38+86)/3, (30+40+32)/3)=(32, 34)=G."
      },
      "zh-Hans": {
        "prompt": "在平面直角坐标系中，三角形 PQR 的顶点为 P=(−28, 30)、Q=(38, 40)。M 是 QR 的中点，因此 PM 是一条中线。若三角形的重心为 G=(32, 34)，求 R 的纵坐标。",
        "hint": "利用重心把中线按从顶点起 2:1 分的性质，先求 M，再使用中点关系。",
        "working": "1. 重心把中线按 PG:GM=2:1 分成两段，因此逐坐标有 M=(3G−P)/2。\n2. 代入 P=(−28, 30) 和 G=(32, 34)，得到 M=(62, 36)。\n3. 因为 M 是 QR 的中点，所以 R=2M−Q=(86, 32)。因此 R 的纵坐标是 32。\n4. 检查：三个顶点坐标的平均值为 ((−28+38+86)/3, (30+40+32)/3)=(32, 34)=G。"
      }
    }
  },
  {
    "number": 13,
    "answer": "16",
    "tags": [
      "random-walk",
      "system-of-equations",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "로봇은 정수 좌표선의 0에서 출발한다. 매번 독립적으로 왼쪽 또는 오른쪽으로 한 칸 이동하며 두 방향의 확률은 같다. −4 또는 4에 처음 도착하면 멈춘다. 멈출 때까지 이동하는 횟수의 기댓값을 구하여라.",
        "hint": "위치 k에서 멈출 때까지 남은 기대 이동 횟수를 E_k라 두고, 좌우 대칭과 첫 이동에 따른 방정식을 이용하세요.",
        "working": "1. 위치 k에서 멈출 때까지의 기대 이동 횟수를 E_k라 두면 대칭성으로 E_−k=E_k이고 E_−4=E_4=0이다.\n2. 첫 이동을 기준으로 E₀=1+E₁, E₁=1+(E₀+E₂)/2, E₂=1+(E₁+E₃)/2, E₃=1+E₂/2이다.\n3. 앞의 식에서 E₁=3+E₂, E₃=1+E₂/2이다. 이를 E₂ 식에 대입하면 E₂=12이고, 따라서 E₁=15, E₀=16이다.\n4. 확인하면 E₀=1+15=16, E₁=1+(16+12)/2=15, E₂=1+(15+7)/2=12, E₃=1+12/2=7로 모든 식을 만족한다."
      },
      "en": {
        "prompt": "A robot starts at 0 on the integer number line. At each move, it independently moves one unit left or right, with equal probabilities. It stops when it first reaches −4 or 4. Find the expected number of moves before it stops.",
        "hint": "Let E_k be the expected number of remaining moves from position k. Use left-right symmetry and write equations based on the next move.",
        "working": "1. Let E_k be the expected number of moves until stopping from position k. By symmetry E_−k=E_k, and E_−4=E_4=0.\n2. Conditioning on the next move gives E₀=1+E₁, E₁=1+(E₀+E₂)/2, E₂=1+(E₁+E₃)/2, and E₃=1+E₂/2.\n3. The equations imply E₁=3+E₂ and E₃=1+E₂/2. Substituting these into the equation for E₂ gives E₂=12, hence E₁=15 and E₀=16.\n4. Check: E₀=1+15=16, E₁=1+(16+12)/2=15, E₂=1+(15+7)/2=12, and E₃=1+12/2=7, so all the equations hold."
      },
      "zh-Hans": {
        "prompt": "机器人从数轴上的 0 出发。每一步都独立地以相同概率向左或向右移动 1 个单位；第一次到达 −4 或 4 时停止。求停止前移动步数的期望值。",
        "hint": "设从位置 k 出发到停止还需移动的期望步数为 E_k，利用左右对称性，并按下一步的位置列方程。",
        "working": "1. 设从位置 k 到停止的期望步数为 E_k。由对称性，E_−k=E_k，且 E_−4=E_4=0。\n2. 根据下一步的位置列方程：E₀=1+E₁，E₁=1+(E₀+E₂)/2，E₂=1+(E₁+E₃)/2，E₃=1+E₂/2。\n3. 由这些方程可得 E₁=3+E₂、E₃=1+E₂/2。代入 E₂ 的方程，得到 E₂=12，因此 E₁=15、E₀=16。\n4. 检查：E₀=1+15=16，E₁=1+(16+12)/2=15，E₂=1+(15+7)/2=12，E₃=1+12/2=7，均满足方程。"
      }
    }
  },
  {
    "number": 14,
    "answer": "8580",
    "tags": [
      "newtons-sums",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "실수 a, b, c가 a+b+c=63, a²+b²+c²=1385, a³+b³+c³=31599를 만족한다. abc를 구하여라.",
        "hint": "e₂=ab+bc+ca를 제곱합에서 먼저 구한 뒤, 세제곱합에 대한 뉴턴 항등식을 사용하세요.",
        "working": "1. pₖ=aᵏ+bᵏ+cᵏ라 하고 e₁=a+b+c=63, e₂=ab+bc+ca라 두자. 뉴턴 항등식 p₁²=p₂+2e₂에 따라 e₂=(63²−1385)/2=1292이다.\n2. 뉴턴 항등식 p₃=e₁p₂−e₂p₁+3e₃에서 e₃=abc=(31599−63·1385+1292·63)/3=8580이다.\n3. 비에타 공식에 따라 근이 a, b, c인 일계수 삼차식은 t³−63t²+1292t−8580이다. 상수항은 −abc이므로 abc=8580이다.\n4. 확인하면 이 다항식은 (t−15)(t−22)(t−26)으로 인수분해된다. 이 세 수의 합, 제곱합, 세제곱합은 각각 63, 1385, 31599이고 곱은 8580이다."
      },
      "en": {
        "prompt": "Real numbers a, b, and c satisfy a+b+c=63, a²+b²+c²=1385, and a³+b³+c³=31599. Find abc.",
        "hint": "First use the square-sum to find e₂=ab+bc+ca, then apply Newton's identity for the cube-sum.",
        "working": "1. Let pₖ=aᵏ+bᵏ+cᵏ, e₁=a+b+c=63, and e₂=ab+bc+ca. Newton's identity p₁²=p₂+2e₂ gives e₂=(63²−1385)/2=1292.\n2. Newton's identity p₃=e₁p₂−e₂p₁+3e₃ gives e₃=abc=(31599−63·1385+1292·63)/3=8580.\n3. By Vieta's formulas, the monic cubic with roots a, b, c is t³−63t²+1292t−8580. Its constant term is −abc, so abc=8580.\n4. Check: this polynomial factors as (t−15)(t−22)(t−26). Those roots have sum 63, square-sum 1385, cube-sum 31599, and product 8580."
      },
      "zh-Hans": {
        "prompt": "实数 a、b、c 满足 a+b+c=63、a²+b²+c²=1385、a³+b³+c³=31599。求 abc。",
        "hint": "先利用平方和求出 e₂=ab+bc+ca，再对立方和使用牛顿恒等式。",
        "working": "1. 设 pₖ=aᵏ+bᵏ+cᵏ，e₁=a+b+c=63，e₂=ab+bc+ca。由牛顿恒等式 p₁²=p₂+2e₂，得 e₂=(63²−1385)/2=1292。\n2. 由牛顿恒等式 p₃=e₁p₂−e₂p₁+3e₃，得 e₃=abc=(31599−63·1385+1292·63)/3=8580。\n3. 根据韦达定理，以 a、b、c 为根的首一三次多项式是 t³−63t²+1292t−8580。常数项为 −abc，因此 abc=8580。\n4. 检查：该多项式可分解为 (t−15)(t−22)(t−26)。这三个根的和、平方和、立方和分别为 63、1385、31599，乘积为 8580。"
      }
    }
  },
  {
    "number": 15,
    "answer": "1/5",
    "tags": [
      "factor-counting",
      "perfect-square",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "N=2⁷·5⁴·13²의 모든 양의 약수 중 하나를 균등하게 무작위로 선택한다. 선택한 약수가 완전제곱수일 확률을 기약분수로 구하여라.",
        "hint": "먼저 약수의 소인수 지수 선택지를 모두 세고, 그중 지수가 모두 짝수인 경우만 세어 보세요.",
        "working": "1. 약수는 2ⁱ·5ʲ·13ᵏ 꼴이며 0≤i≤7, 0≤j≤4, 0≤k≤2이다. 전체 약수는 8·5·3=120개다.\n2. 완전제곱수가 되려면 지수가 모두 짝수여야 한다. i는 4가지, j는 3가지, k는 2가지 선택이므로 완전제곱 약수는 4·3·2=24개다.\n3. 따라서 확률은 24/120=1/5이다.\n4. 확인하면 각 지수가 짝수일 확률은 각각 4/8, 3/5, 2/3이므로 전체 확률은 (4/8)·(3/5)·(2/3)=1/5이다."
      },
      "en": {
        "prompt": "One positive divisor of N=2⁷·5⁴·13² is chosen uniformly at random. What is the probability that the chosen divisor is a perfect square? Give the probability in lowest terms.",
        "hint": "Count all exponent choices for a divisor, then count only the choices in which every exponent is even.",
        "working": "1. A divisor has the form 2ⁱ·5ʲ·13ᵏ, where 0≤i≤7, 0≤j≤4, and 0≤k≤2. There are 8·5·3=120 divisors in total.\n2. For a divisor to be a perfect square, all three exponents must be even. There are 4 choices for i, 3 for j, and 2 for k, giving 4·3·2=24 square divisors.\n3. The probability is therefore 24/120=1/5.\n4. Check by considering the exponent parities: the probabilities of even exponents are 4/8, 3/5, and 2/3. Their product is (4/8)·(3/5)·(2/3)=1/5."
      },
      "zh-Hans": {
        "prompt": "从 N=2⁷·5⁴·13² 的所有正因数中等概率随机选取一个。所选因数是完全平方数的概率是多少？请用最简分数表示。",
        "hint": "先数出因数的所有指数选择，再只数每个指数都是偶数的情况。",
        "working": "1. 因数可写成 2ⁱ·5ʲ·13ᵏ，其中 0≤i≤7、0≤j≤4、0≤k≤2。因此共有 8·5·3=120 个因数。\n2. 因数是完全平方数时，三个指数都必须是偶数。i 有 4 种选择，j 有 3 种，k 有 2 种，所以完全平方因数有 4·3·2=24 个。\n3. 所求概率为 24/120=1/5。\n4. 也可分别计算指数为偶数的概率：4/8、3/5、2/3。相乘得到 (4/8)·(3/5)·(2/3)=1/5，结果一致。"
      }
    }
  },
  {
    "number": 16,
    "answer": "49/144",
    "tags": [
      "geometric-probability",
      "circle-area",
      "lattice-point"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 6인 원판 모양 표적에서 점 하나를 균일하게 무작위로 고른다. 각 정수 격자점 (a,b) 중 a²+b² ≤ 16인 점을 중심으로 반지름이 1/2인 작은 원판을 하나씩 놓는다. 고른 점이 작은 원판 중 적어도 하나에 들어갈 확률은 얼마인가? 표적 원판의 중심은 (0,0)이며, 경계에 해당하는 점은 확률 계산에서 무시해도 된다.",
        "hint": "a 값을 고정해 가능한 b의 개수를 세어 격자점 수를 구한 뒤, 겹치지 않는 작은 원판들의 넓이를 표적의 넓이와 비교해 보세요.",
        "working": "1. a=0일 때 가능한 b는 9개, |a|=1 또는 2일 때는 각각 7개, |a|=3일 때는 5개, |a|=4일 때는 1개다. 따라서 중심은 9+2(7+7+5+1)=49개다.\n2. 서로 다른 정수 격자점 사이의 거리는 적어도 1이므로 작은 원판들은 내부가 겹치지 않는다. 각 중심은 원점에서 거리가 최대 4이고, 작은 원판의 반지름은 1/2이므로 모든 작은 원판은 반지름 6인 표적 안에 들어간다.\n3. 작은 원판 전체의 넓이는 49×π(1/2)²=49π/4이고, 표적의 넓이는 36π이다. 따라서 확률은 (49π/4)/(36π)이다.\n4. 확인: 작은 원판 하나의 넓이는 표적 넓이의 (1/2 ÷ 6)²=1/144이므로, 겹침 없이 49개를 놓으면 확률은 49/144로 같다."
      },
      "en": {
        "prompt": "A point is chosen uniformly at random from a circular target of radius 6. For every integer lattice point (a,b) satisfying a²+b² ≤ 16, place a small disk of radius 1/2 centered there. What is the probability that the chosen point lies in at least one small disk? The target is centered at (0,0), and boundary points may be ignored when calculating the probability.",
        "hint": "Count the eligible lattice points by fixing a and counting the possible values of b. Then compare the total area of the nonoverlapping small disks with the target's area.",
        "working": "1. For a=0 there are 9 possible values of b; for |a|=1 or 2 there are 7 each, for |a|=3 there are 5, and for |a|=4 there is 1. Thus there are 9+2(7+7+5+1)=49 centers.\n2. Distinct integer lattice points are at least 1 unit apart, so the small disks have disjoint interiors. Each center is at most 4 units from the origin, and each small disk has radius 1/2, so all of them lie inside the target of radius 6.\n3. The total area of the small disks is 49×π(1/2)²=49π/4, while the target area is 36π. The probability is therefore (49π/4)/(36π).\n4. Check: one small disk has 1/144 the area of the target, since (1/2 ÷ 6)²=1/144. With 49 nonoverlapping disks, the probability is again 49/144."
      },
      "zh-Hans": {
        "prompt": "在半径为 6 个单位的圆盘形靶面上，均匀随机选取一个点。对每个满足 a²+b² ≤ 16 的整数格点 (a,b)，以它为圆心放置一个半径为 1/2 个单位的小圆盘。所选点落在至少一个小圆盘内的概率是多少？靶面圆盘的圆心是 (0,0)；计算概率时可忽略边界上的点。",
        "hint": "固定 a，数出符合条件的 b 的个数，从而统计格点数；再把互不重叠的小圆盘总面积与靶面面积进行比较。",
        "working": "1. a=0 时有 9 个可能的 b；|a|=1 或 2 时各有 7 个，|a|=3 时有 5 个，|a|=4 时有 1 个。因此圆心共有 9+2(7+7+5+1)=49 个。\n2. 不同整数格点之间的距离至少为 1，所以这些小圆盘的内部互不重叠。每个圆心到原点的距离至多为 4，而小圆盘半径为 1/2，因此所有小圆盘都在半径为 6 的靶面内。\n3. 小圆盘的总面积为 49×π(1/2)²=49π/4，靶面面积为 36π。因此所求概率为 (49π/4)/(36π)。\n4. 检验：一个小圆盘的面积是靶面面积的 (1/2 ÷ 6)²=1/144。49 个小圆盘互不重叠，所以概率也可算作 49/144。"
      }
    }
  },
  {
    "number": 17,
    "answer": "12",
    "tags": [
      "polynomial",
      "inequality",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "−8 ≤ n ≤ 14인 정수 n 중에서 (n+4)(n−3)(n−11) ≥ 0을 만족하는 것은 몇 개인가?",
        "hint": "다항식의 세 근을 기준으로 부호를 나누고, 등호가 포함된다는 점을 반영해 정수 구간을 세어 보세요.",
        "working": "1. 다항식의 근은 −4, 3, 11이며 최고차항의 계수는 양수다. 따라서 부호는 이 근들을 지날 때마다 바뀐다.\n2. 부등식이 성립하는 구간은 −4 ≤ n ≤ 3 또는 n ≥ 11이다. 근에서도 곱은 0이므로 끝점을 포함한다.\n3. 주어진 범위와 교집합을 취하면 [−4,3]의 정수 8개와 [11,14]의 정수 4개가 남는다. 합계는 12개다.\n4. 확인: 전체 범위에는 23개의 정수가 있고, −8부터 −5까지 4개와 4부터 10까지 7개는 조건을 만족하지 않는다. 따라서 23−4−7=12개다."
      },
      "en": {
        "prompt": "How many integers n in the inclusive range −8 ≤ n ≤ 14 satisfy (n+4)(n−3)(n−11) ≥ 0?",
        "hint": "Make a sign chart using the polynomial's three roots, remembering that equality is allowed, and then count the integers in the resulting intervals.",
        "working": "1. The polynomial has roots −4, 3, and 11, and its leading coefficient is positive. Its sign changes at each root.\n2. The inequality holds for −4 ≤ n ≤ 3 or n ≥ 11. The roots are included because the product is zero there.\n3. Intersecting with the given range leaves 8 integers in [−4,3] and 4 in [11,14], for a total of 12.\n4. Check: the full range contains 23 integers. The 4 integers from −8 through −5 and the 7 integers from 4 through 10 fail the inequality, leaving 23−4−7=12."
      },
      "zh-Hans": {
        "prompt": "在整数范围 −8 ≤ n ≤ 14 内，有多少个整数 n 满足 (n+4)(n−3)(n−11) ≥ 0？",
        "hint": "以多项式的三个根为界画出符号变化表，注意不等式允许取等号，然后统计对应区间内的整数。",
        "working": "1. 多项式的根为 −4、3 和 11，且首项系数为正。每经过一个根，符号就改变一次。\n2. 不等式在 −4 ≤ n ≤ 3 或 n ≥ 11 时成立。根处乘积为 0，因此端点也包括在内。\n3. 与题目给定范围取交集后，[−4,3] 内有 8 个整数，[11,14] 内有 4 个整数，共 12 个。\n4. 检验：整个范围共有 23 个整数。其中 −8 到 −5 的 4 个整数以及 4 到 10 的 7 个整数不满足条件，所以剩下 23−4−7=12 个。"
      }
    }
  },
  {
    "number": 18,
    "answer": "7776",
    "tags": [
      "parity",
      "determinant",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "2×2 행렬의 네 원소를 각각 1부터 12까지의 정수 중에서 독립적으로 고른다. 행렬식이 홀수인 행렬은 몇 개인가?",
        "hint": "행렬식을 ad−bc로 쓰고, 두 곱 ad와 bc의 짝홀성만 따져 보세요.",
        "working": "1. 행렬을 [[a,b],[c,d]]라 하면 행렬식은 ad−bc다. 이 차가 홀수일 필요충분조건은 ad와 bc의 짝홀성이 서로 다른 것이다.\n2. 1부터 12까지 홀수는 6개다. 순서쌍 (a,d) 중 곱이 홀수인 경우는 6×6=36개이고, 전체 12²=144개 중 나머지 108개는 곱이 짝수다. (b,c)도 마찬가지다.\n3. 두 곱의 짝홀성이 다른 경우는 두 가지이므로 행렬 수는 2×36×108=7776이다.\n4. 확인: 전체 행렬은 12⁴=20736개다. 행렬식이 짝수인 경우는 두 곱이 모두 홀수이거나 모두 짝수이므로 36²+108²=12960개다. 따라서 홀수 행렬식인 행렬은 20736−12960=7776개다."
      },
      "en": {
        "prompt": "Each entry of a 2×2 matrix is chosen independently from the integers 1 through 12, inclusive. How many such matrices have an odd determinant?",
        "hint": "Write the determinant as ad−bc and focus on the parities of the two products ad and bc.",
        "working": "1. Write the matrix as [[a,b],[c,d]], so its determinant is ad−bc. This difference is odd exactly when ad and bc have different parities.\n2. There are 6 odd integers from 1 through 12. Of the 12²=144 ordered pairs (a,d), 6×6=36 give an odd product, and the other 108 give an even product. The same counts apply to (b,c).\n3. The two products have different parities in two cases, so the number of matrices is 2×36×108=7776.\n4. Check: there are 12⁴=20736 matrices in all. An even determinant occurs when both products are odd or both are even, giving 36²+108²=12960 matrices. Thus 20736−12960=7776 have odd determinant."
      },
      "zh-Hans": {
        "prompt": "一个 2×2 矩阵的四个元素分别且独立地从 1 到 12（含端点）的整数中选取。这样的矩阵中，行列式为奇数的有多少个？",
        "hint": "把行列式写成 ad−bc，只需判断两个乘积 ad 和 bc 的奇偶性。",
        "working": "1. 设矩阵为 [[a,b],[c,d]]，则行列式为 ad−bc。这个差为奇数，当且仅当 ad 和 bc 的奇偶性不同。\n2. 从 1 到 12 有 6 个奇数。在 12²=144 个有序数对 (a,d) 中，乘积为奇数的有 6×6=36 个，其余 108 个的乘积为偶数。(b,c) 的计数也相同。\n3. 两个乘积奇偶性不同有两种情况，因此矩阵共有 2×36×108=7776 个。\n4. 检验：矩阵总数为 12⁴=20736。行列式为偶数时，两个乘积要么都为奇数，要么都为偶数，共有 36²+108²=12960 个。因此行列式为奇数的有 20736−12960=7776 个。"
      }
    }
  },
  {
    "number": 19,
    "answer": "168",
    "tags": [
      "graph-theory",
      "multiplication-principle",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "다섯 개의 표시된 꼭짓점 A, B, C, D, E로 이루어진 그래프의 변은 AB, BC, CD, DA, BE, CE이다. 각 꼭짓점에 네 가지 색 중 하나를 칠하되, 변으로 연결된 두 꼭짓점은 서로 다른 색이어야 한다. 가능한 색칠은 몇 가지인가?",
        "hint": "먼저 삼각형 B-C-E를 색칠한 뒤, 남은 꼭짓점 A와 D의 색칠 수를 경우를 나누어 세어 보세요.",
        "working": "1. B, C, E는 서로 변으로 연결되어 있다. 이 세 꼭짓점에 색을 칠하는 방법은 4×3×2=24가지다.\n2. B, C, E에 쓰이지 않은 네 번째 색을 F라 하자. A는 B와 달라야 하므로 C, E, F 중 하나를 택한다.\n3. A와 C가 같은 색이면 D는 그 색과 달라야 하므로 3가지다. A가 E와 같은 색을 쓰거나 네 번째 색 F를 쓰면 D는 C의 색과 A의 색 둘 다와 달라야 하므로 각각 2가지다. 따라서 A와 D를 칠하는 방법은 3+2+2=7가지다.\n4. 곱의 법칙에 따라 전체 색칠 수는 24×7=168가지다.\n5. 별도 확인: 사각형 A-B-C-D를 먼저 색칠하자. A와 C가 같은 색이면 4×3×3=36가지이고, 서로 다른 색이면 4×3×2×2=48가지이므로 총 84가지다. B와 C는 변으로 연결되어 색이 다르므로 E에는 두 색을 제외한 나머지 두 색 중 하나를 칠할 수 있다. 따라서 84×2=168가지다."
      },
      "en": {
        "prompt": "A graph has five labeled vertices A, B, C, D, E and edges AB, BC, CD, DA, BE, and CE. Each vertex is assigned one of four colors, and the endpoints of every edge must have different colors. How many valid colorings are there?",
        "hint": "Color the triangle B-C-E first, then count the choices for A and D by cases.",
        "working": "1. The vertices B, C, and E are pairwise adjacent. They can be colored in 4×3×2=24 ways.\n2. Let F denote the fourth color, unused on B, C, and E. Since A is adjacent to B, A can use C’s color, E’s color, or F.\n3. If A uses C’s color, D only needs to differ from that color, giving 3 choices. If A uses E’s color or F, D must differ from two distinct colors, giving 2 choices in each case. Thus there are 3+2+2=7 ways to color A and D.\n4. By the multiplication principle, the total number of colorings is 24×7=168.\n5. Independent check: First color the cycle A-B-C-D. If A and C use the same color, there are 4×3×3=36 colorings; if they use different colors, there are 4×3×2×2=48. That gives 84 cycle colorings. Because B and C are adjacent, their colors differ, so E has 2 available colors; the total is 84×2=168."
      },
      "zh-Hans": {
        "prompt": "一个图有五个带标签的顶点 A、B、C、D、E，边为 AB、BC、CD、DA、BE 和 CE。每个顶点都涂一种颜色，共有四种颜色可选，并且每条边的两个端点必须颜色不同。有多少种合法的涂色方法？",
        "hint": "先给三角形 B-C-E 涂色，再分类统计顶点 A 和 D 的涂色方法。",
        "working": "1. 顶点 B、C、E 两两相邻，因此给它们涂色有 4×3×2=24 种方法。\n2. 将未用于 B、C、E 的第四种颜色记为 F。由于 A 与 B 相邻，A 可以使用 C 的颜色、E 的颜色或 F。\n3. 若 A 与 C 使用同一种颜色，则 D 只需避开该颜色，有 3 种选择。若 A 使用 E 的颜色或 F，则 D 必须避开两个不同的颜色，各有 2 种选择。因此给 A、D 涂色共有 3+2+2=7 种方法。\n4. 根据乘法原理，合法涂色总数为 24×7=168。\n5. 独立检验：先给环 A-B-C-D 涂色。若 A、C 使用同一种颜色，有 4×3×3=36 种；若二者颜色不同，有 4×3×2×2=48 种，共 84 种。因为 B、C 相邻，所以它们颜色不同，E 可从其余两种颜色中选择，因此总数为 84×2=168。"
      }
    }
  },
  {
    "number": 20,
    "answer": "1200",
    "tags": [
      "coordinate-geometry",
      "inscribed-angle",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 (0,0)이고 반지름이 25인 원 위에 A=(-25,0), C=(7,24), B=(25,0), D=(-7,-24)가 있다. A-C-B-D 순서로 꼭짓점을 이은 사각형의 넓이는 몇 제곱 단위인가?",
        "hint": "AB가 지름임을 이용해 두 원주각을 구하고, 대각선 AB로 사각형을 두 삼각형으로 나누세요. 좌표로 한 삼각형의 두 직각변을 구할 수 있습니다.",
        "working": "1. A와 B는 원의 양 끝점이므로 AB는 지름이다. C와 D는 x축의 서로 반대쪽에 있어 AB를 대각선으로 그으면 사각형이 두 삼각형으로 나뉜다.\n2. 지름 AB를 바라보는 원주각은 직각이므로 ∠ACB와 ∠ADB는 각각 90°다.\n3. 좌표를 이용하면 AC=√(32²+24²)=40, BC=√(18²+24²)=30이다. 따라서 삼각형 ACB의 넓이는 1/2×40×30=600이다.\n4. 마찬가지로 AD=30, BD=40이므로 삼각형 ADB의 넓이도 600이다. 사각형의 넓이는 600+600=1200이다.\n5. 확인: AB의 길이는 50이고, C와 D에서 AB가 놓인 x축까지의 거리는 각각 24다. 따라서 두 삼각형의 넓이는 각각 1/2×50×24=600이며, 합은 1200이다."
      },
      "en": {
        "prompt": "A circle centered at (0,0) with radius 25 contains the points A=(-25,0), C=(7,24), B=(25,0), and D=(-7,-24). What is the area, in square units, of the quadrilateral with vertices in the order A-C-B-D?",
        "hint": "Use AB as a diameter to identify two right angles, then split the quadrilateral along AB. The coordinates give the two legs of one triangle.",
        "working": "1. A and B are opposite endpoints of a diameter. Since C and D lie on opposite sides of the x-axis, diagonal AB splits the quadrilateral into two triangles.\n2. An inscribed angle subtending diameter AB is a right angle, so ∠ACB and ∠ADB are both 90°.\n3. From the coordinates, AC=√(32²+24²)=40 and BC=√(18²+24²)=30. Thus triangle ACB has area 1/2×40×30=600.\n4. Similarly, AD=30 and BD=40, so triangle ADB also has area 600. The quadrilateral's area is 600+600=1200.\n5. Check: AB has length 50, and both C and D are 24 units from the x-axis containing AB. Each triangle therefore has area 1/2×50×24=600, for a total of 1200."
      },
      "zh-Hans": {
        "prompt": "一个圆的圆心为 (0,0)，半径为 25。圆上有四点 A=(-25,0)、C=(7,24)、B=(25,0)、D=(-7,-24)。按 A-C-B-D 的顺序连接所得四边形的面积是多少平方单位？",
        "hint": "利用 AB 是直径来确定两个圆周角，再沿 AB 把四边形分成两个三角形。坐标可以用来求其中一个三角形的两条直角边。",
        "working": "1. A 和 B 是直径的两个端点。C 和 D 分别在 x 轴两侧，因此以 AB 为对角线可将四边形分成两个三角形。\n2. 对着直径 AB 的圆周角是直角，所以 ∠ACB 和 ∠ADB 都是 90°。\n3. 根据坐标，AC=√(32²+24²)=40，BC=√(18²+24²)=30。因此三角形 ACB 的面积为 1/2×40×30=600。\n4. 同理，AD=30、BD=40，所以三角形 ADB 的面积也是 600。四边形面积为 600+600=1200。\n5. 检验：AB 的长度为 50，C、D 到 AB 所在 x 轴的距离都是 24。两个三角形的面积各为 1/2×50×24=600，总面积为 1200。"
      }
    }
  },
  {
    "number": 21,
    "answer": "4515",
    "tags": [
      "number-base",
      "factoring",
      "pairing-and-grouping"
    ],
    "version": {
      "ko": {
        "prompt": "7진법에서 P의 표기가 243₇이다. P×32₇ + P×15₇의 십진법 값을 구하여라.",
        "hint": "먼저 7진법 수를 십진법으로 바꾸고, 곱셈을 하기 전에 공통인수를 묶어 보세요.",
        "working": "1. P=243₇=2×49+4×7+3=129이다.\n2. 공통인수 P로 묶으면 P×32₇+P×15₇=P×(32₇+15₇)=129×(23+12)=129×35=4515이다.\n3. 확인: 두 항을 따로 계산해도 129×23+129×12=2967+1548=4515이므로 값이 일치한다."
      },
      "en": {
        "prompt": "In base 7, P is represented by 243₇. Find the decimal value of P×32₇ + P×15₇.",
        "hint": "Convert the base-7 numerals to decimal, then group the terms using their common factor before multiplying.",
        "working": "1. P=243₇=2×49+4×7+3=129.\n2. Factoring out P gives P×32₇+P×15₇=P×(32₇+15₇)=129×(23+12)=129×35=4515.\n3. Check: evaluating the two terms separately gives 129×23+129×12=2967+1548=4515, the same value."
      },
      "zh-Hans": {
        "prompt": "在七进制中，P 的表示为 243₇。求 P×32₇ + P×15₇ 的十进制值。",
        "hint": "先把七进制数换算成十进制，再利用两个乘积的公因数把它们合并后计算。",
        "working": "1. P=243₇=2×49+4×7+3=129。\n2. 提出公因数 P，得 P×32₇+P×15₇=P×(32₇+15₇)=129×(23+12)=129×35=4515。\n3. 检查：分别计算两项也有 129×23+129×12=2967+1548=4515，结果一致。"
      }
    }
  },
  {
    "number": 22,
    "answer": "8",
    "tags": [
      "floor-and-ceiling-functions",
      "divisibility",
      "factor-counting"
    ],
    "version": {
      "ko": {
        "prompt": "⌊n/17⌋=11, ⌈n/19⌉=11이고 13으로 나누어떨어지는 가장 작은 양의 정수 n을 생각하자. n의 양의 약수는 몇 개인가?",
        "hint": "바닥 함수와 천장 함수 조건을 각각 정수의 범위로 바꾼 뒤, 그 범위에서 13의 배수를 찾으세요.",
        "working": "1. ⌊n/17⌋=11이면 187≤n≤203이고, ⌈n/19⌉=11이면 190<n≤209이다. 따라서 191≤n≤203이다.\n2. 이 범위에서 가장 작은 13의 배수는 n=195이다.\n3. 195=3×5×13이므로 서로 다른 소인수의 지수는 각각 1이다. 양의 약수의 개수는 (1+1)³=8이다.\n4. 확인: ⌊195/17⌋=11, ⌈195/19⌉=11이고 13|195이다. 약수 1, 3, 5, 13, 15, 39, 65, 195를 세어도 8개이다."
      },
      "en": {
        "prompt": "Let n be the least positive integer such that ⌊n/17⌋=11, ⌈n/19⌉=11, and 13 divides n. How many positive divisors does n have?",
        "hint": "Translate the floor and ceiling conditions into integer intervals, intersect them, and then find a multiple of 13 in the interval.",
        "working": "1. ⌊n/17⌋=11 gives 187≤n≤203, while ⌈n/19⌉=11 gives 190<n≤209. Thus 191≤n≤203.\n2. The least multiple of 13 in this interval is n=195.\n3. Since 195=3×5×13, its three distinct prime factors each have exponent 1. Its number of positive divisors is (1+1)³=8.\n4. Check: ⌊195/17⌋=11, ⌈195/19⌉=11, and 13 divides 195. Listing its divisors as 1, 3, 5, 13, 15, 39, 65, 195 also confirms there are 8."
      },
      "zh-Hans": {
        "prompt": "设 n 是满足 ⌊n/17⌋=11、⌈n/19⌉=11 且能被 13 整除的最小正整数。n 有多少个正因数？",
        "hint": "先把取整函数条件分别化为整数范围，求出交集，再在其中寻找 13 的倍数。",
        "working": "1. ⌊n/17⌋=11 给出 187≤n≤203；⌈n/19⌉=11 给出 190<n≤209。因此 191≤n≤203。\n2. 该范围内最小的 13 的倍数是 n=195。\n3. 因为 195=3×5×13，三个不同质因数的指数都为 1，所以正因数个数为 (1+1)³=8。\n4. 检查：⌊195/17⌋=11、⌈195/19⌉=11，且 195 能被 13 整除。列出正因数 1、3、5、13、15、39、65、195，也可确认共有 8 个。"
      }
    }
  },
  {
    "number": 23,
    "answer": "4",
    "tags": [
      "transformation",
      "systematic-listing"
    ],
    "version": {
      "ko": {
        "prompt": "점 (2, 5)에서 시작하여 다음 세 변환을 각각 정확히 한 번씩 임의의 순서로 적용한다: x축 대칭 F, 원점을 중심으로 반시계 방향 90° 회전 R, 오른쪽으로 3만큼 평행이동 T. 가능한 서로 다른 최종 점은 몇 개인가?",
        "hint": "세 변환의 여섯 순서를 모두 적고, 각 순서는 왼쪽에서 오른쪽으로 적용한 뒤 같은 끝점을 합쳐 세세요.",
        "working": "1. 순서는 왼쪽부터 적용한다. FRT→(8, 2), FTR→(5, 5), RFT→(−2, −2)이다.\n2. 나머지는 RTF→(−2, −2), TFR→(5, 5), TRF→(−5, −5)이다.\n3. 서로 다른 끝점은 (8, 2), (5, 5), (−2, −2), (−5, −5)이므로 모두 4개이다.\n4. 확인: 여섯 순서 중 FTR과 TFR이 한 쌍으로, RFT와 RTF가 한 쌍으로 각각 같은 점에 도달하고, 나머지 두 점은 서로 다르므로 6−2=4개이다."
      },
      "en": {
        "prompt": "Starting at (2, 5), apply each of these transformations exactly once, in any order: reflect across the x-axis (F), rotate 90° counterclockwise about the origin (R), and translate 3 units to the right (T). How many distinct final points are possible?",
        "hint": "List all six orders, apply each order from left to right, and count coincident endpoints only once.",
        "working": "1. Read each order from left to right. FRT gives (8, 2), FTR gives (5, 5), and RFT gives (−2, −2).\n2. The remaining orders give RTF→(−2, −2), TFR→(5, 5), and TRF→(−5, −5).\n3. The distinct endpoints are (8, 2), (5, 5), (−2, −2), and (−5, −5), for a total of 4.\n4. Check: FTR and TFR form one duplicate pair, and RFT and RTF form another; the other two endpoints are distinct, so the six orders produce 6−2=4 points."
      },
      "zh-Hans": {
        "prompt": "从点 (2, 5) 出发，按任意顺序各进行一次以下变换：关于 x 轴对称（F）、绕原点逆时针旋转 90°（R）、向右平移 3 个单位（T）。可能得到多少个不同的终点？",
        "hint": "列出六种顺序，按从左到右的顺序逐一应用变换，并把相同的终点只算一次。",
        "working": "1. 每种顺序都从左向右应用。FRT 得到 (8, 2)，FTR 得到 (5, 5)，RFT 得到 (−2, −2)。\n2. 其余顺序得到：RTF→(−2, −2)，TFR→(5, 5)，TRF→(−5, −5)。\n3. 不同的终点是 (8, 2)、(5, 5)、(−2, −2)、(−5, −5)，共 4 个。\n4. 检查：FTR 与 TFR 是一对重复结果，RFT 与 RTF 是另一对；另外两个终点各不相同，所以六种顺序共得到 6−2=4 个不同点。"
      }
    }
  },
  {
    "number": 24,
    "answer": "35",
    "tags": [
      "greatest-common-divisor",
      "chinese-remainder-theorem",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "x≡3 (mod 23), x≡7 (mod 29)를 만족하는 가장 작은 양의 정수를 x라 하자. x와 385의 최대공약수를 구하여라.",
        "hint": "첫 번째 합동식으로 x를 나타내어 두 번째 식에 대입한 뒤, 나머지 정리를 이용해 해를 찾고 최대공약수를 계산하세요.",
        "working": "1. x=3+23k로 놓으면 두 번째 합동식에서 23k≡4 (mod 29)를 얻는다.\n2. 23×24≡1 (mod 29)이므로 k≡4×24≡9 (mod 29)이다. 따라서 x=3+23×9=210이며, 중국인의 나머지 정리에 따라 해는 23×29=667을 주기로 반복하므로 가장 작은 양의 해는 210이다.\n3. 210=2×3×5×7이고 385=5×7×11이므로 최대공약수는 5×7=35이다.\n4. 확인: 210은 23으로 나누면 나머지가 3이고 29로 나누면 나머지가 7이다. 또 유클리드 알고리즘에서 385=210+175, 210=175+35, 175=5×35이므로 최대공약수는 35이다."
      },
      "en": {
        "prompt": "Let x be the least positive integer satisfying x≡3 (mod 23) and x≡7 (mod 29). Find the greatest common divisor of x and 385.",
        "hint": "Write x using the first congruence and substitute into the second; then solve the resulting congruence and compute the gcd.",
        "working": "1. Write x=3+23k. The second congruence then gives 23k≡4 (mod 29).\n2. Since 23×24≡1 (mod 29), k≡4×24≡9 (mod 29). Thus x=3+23×9=210; by the Chinese remainder theorem, solutions repeat every 23×29=667, so 210 is the least positive one.\n3. Since 210=2×3×5×7 and 385=5×7×11, their greatest common divisor is 5×7=35.\n4. Check: 210 leaves remainders 3 and 7 modulo 23 and 29, respectively. The Euclidean algorithm also gives 385=210+175, 210=175+35, and 175=5×35, confirming the gcd is 35."
      },
      "zh-Hans": {
        "prompt": "设 x 是满足 x≡3 (mod 23) 且 x≡7 (mod 29) 的最小正整数。求 x 与 385 的最大公因数。",
        "hint": "先用第一个同余式表示 x，再代入第二个同余式求解，最后计算最大公因数。",
        "working": "1. 令 x=3+23k。代入第二个同余式，得到 23k≡4 (mod 29)。\n2. 因为 23×24≡1 (mod 29)，所以 k≡4×24≡9 (mod 29)。因此 x=3+23×9=210；根据中国剩余定理，解每隔 23×29=667 重复一次，所以最小正解是 210。\n3. 210=2×3×5×7，385=5×7×11，因此它们的最大公因数是 5×7=35。\n4. 检查：210 除以 23 和 29 的余数分别是 3 和 7。欧几里得算法还给出 385=210+175、210=175+35、175=5×35，确认最大公因数为 35。"
      }
    }
  },
  {
    "number": 25,
    "answer": "9",
    "tags": [
      "dice-probability",
      "optimization",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "정수 t를 2부터 12까지 하나 고른 뒤, 공정한 6면체 주사위 두 개를 굴려 첫째와 둘째 결과를 순서쌍으로 기록한다. 두 눈의 합이 t이거나 곱이 t이면 이긴다. t를 최적으로 골랐을 때 이기는 순서쌍의 최대 개수는 얼마인가?",
        "hint": "각 t에 대해 합이 t인 순서쌍과 곱이 t인 순서쌍을 세고, 두 조건을 동시에 만족하는 결과가 있으면 중복을 빼세요.",
        "working": "1. 가능한 순서쌍은 (a,b)에서 a,b∈{1,2,3,4,5,6}인 36개이다.\n2. t=2,3,…,12일 때 ‘합이 t 또는 곱이 t’인 순서쌍의 개수는 차례로 3, 4, 5, 6, 9, 6, 7, 5, 5, 2, 5이다.\n3. 이 개수의 최댓값은 t=6일 때의 9이다.\n4. 확인: t=6에서 합이 6인 결과는 (1,5),(2,4),(3,3),(4,2),(5,1)이고, 곱이 6인 결과는 (1,6),(2,3),(3,2),(6,1)이다. 두 목록은 겹치지 않아 총 5+4=9개이며, 확률로는 9/36=1/4이다."
      },
      "en": {
        "prompt": "Choose an integer t from 2 through 12, then roll two fair six-sided dice and record the ordered pair of results. You win if the sum of the two faces equals t or their product equals t. What is the greatest possible number of winning ordered outcomes, over all choices of t?",
        "hint": "For each t, count the ordered pairs whose sum is t and whose product is t; subtract any overlap before comparing the counts.",
        "working": "1. There are 36 possible ordered pairs (a,b), where a,b∈{1,2,3,4,5,6}.\n2. For t=2,3,…,12, the numbers of pairs with sum t or product t are, respectively, 3, 4, 5, 6, 9, 6, 7, 5, 5, 2, 5.\n3. The maximum count is 9, attained when t=6.\n4. Check: for t=6, the sum condition gives (1,5),(2,4),(3,3),(4,2),(5,1), while the product condition gives (1,6),(2,3),(3,2),(6,1). These lists do not overlap, so there are 5+4=9 outcomes, a probability of 9/36=1/4."
      },
      "zh-Hans": {
        "prompt": "从 2 到 12 中选一个整数 t，然后掷两枚公平的六面骰子，并按顺序记录结果。若两枚骰子的点数之和等于 t，或点数之积等于 t，就算获胜。选择 t 后，最多可能有多少个获胜的有序结果？",
        "hint": "对每个 t 分别统计点数和为 t、点数积为 t 的有序结果；若有重合，要扣除重复部分，再比较各个数量。",
        "working": "1. 有序结果 (a,b) 共 36 个，其中 a,b∈{1,2,3,4,5,6}。\n2. 当 t=2,3,…,12 时，满足“和为 t 或积为 t”的有序结果个数依次为 3、4、5、6、9、6、7、5、5、2、5。\n3. 最大数量是 9，在 t=6 时达到。\n4. 检查：t=6 时，和为 6 的结果是 (1,5)、(2,4)、(3,3)、(4,2)、(5,1)；积为 6 的结果是 (1,6)、(2,3)、(3,2)、(6,1)。两组不重合，因此共有 5+4=9 个结果，对应概率 9/36=1/4。"
      }
    }
  }
];
  const bank=Object.freeze(Object.fromEntries(items.map(item=>[item.number,Object.freeze(item)])));
  function forPaper(program,year,form){
    if(program==='amc10'&&Number(year)===2020&&String(form||'').toUpperCase()==='A') return bank;
    return previous?.forPaper(program,year,form)||null;
  }
  const api=Object.freeze({forPaper});
  root.GFIELDAMCItemPractice=api;
  if(typeof module==='object'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
