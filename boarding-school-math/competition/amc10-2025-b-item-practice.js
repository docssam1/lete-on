// GFIELD-authored item-specific practice linked to 2025 AMC 10B questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "floor-and-ceiling-functions"
    ],
    "answer": "41",
    "version": {
      "ko": {
        "prompt": "학교 동아리에 스티커가 500장 있습니다. 포스터를 한 장 만들 때마다 스티커가 12장씩 필요하고, 포스터를 만들기 전에 작업대를 꾸미는 데 스티커 7장이 딱 한 번만 필요합니다. 스티커를 쪼개 쓸 수 없다고 할 때, 만들 수 있는 포스터의 최대 장수를 구하시오.",
        "hint": "포스터 n장에 필요한 스티커 수를 12n+7로 쓰고, 이 값이 500 이하가 되는 가장 큰 정수 n을 찾으세요. 7장은 포스터마다 드는 것이 아니라 한 번만 듭니다.",
        "working": "1단계: 포스터를 n장 만든다면 필요한 스티커는 12n + 7장이다. 조건은 12n + 7 ≤ 500, 즉 12n ≤ 493이다.\n2단계: n ≤ 493 ÷ 12 = 41.08…이다. n은 정수이므로 n ≤ 41이고, 가장 큰 값은 바닥 함수로 ⌊493 ÷ 12⌋ = 41이다.\n3단계: 경계 확인. n = 41이면 12·41 + 7 = 499 ≤ 500으로 가능하다. n = 42이면 12·42 + 7 = 511 > 500으로 불가능하다.\n4단계: 예외 확인. 남는 스티커는 1장뿐이라 포스터를 하나 더 만들 수 없고, 41.08…장처럼 소수 장수는 허용되지 않는다. 작업대용 7장은 한 번만 계산했다.\n최종 확인: 41장에 499장을 쓰고 1장이 남는다. 답은 41."
      },
      "en": {
        "prompt": "A school club has 500 stickers. Each poster it makes needs 12 stickers, and before any posters are made, setting up the work table uses 7 stickers exactly once. Stickers cannot be split. Find the greatest number of posters the club can make.",
        "hint": "Write the stickers needed for n posters as 12n+7 and find the largest integer n with 12n+7 ≤ 500. The 7 stickers are spent once, not once per poster.",
        "working": "Step 1: For n posters the club needs 12n + 7 stickers. The condition is 12n + 7 ≤ 500, i.e. 12n ≤ 493.\nStep 2: So n ≤ 493 ÷ 12 = 41.08…. Since n is an integer, the largest value is the floor ⌊493 ÷ 12⌋ = 41.\nStep 3: Boundary check. For n = 41, 12·41 + 7 = 499 ≤ 500, which works. For n = 42, 12·42 + 7 = 511 > 500, which fails.\nStep 4: Edge cases. Only 1 sticker is left over, so no further poster is possible, and a fractional count such as 41.08 posters is not allowed. The 7 setup stickers were counted only once.\nFinal check: 41 posters use 499 stickers and leave 1. The answer is 41."
      },
      "zh-Hans": {
        "prompt": "某学校社团有 500 张贴纸。每做一张海报需要 12 张贴纸，而在做任何海报之前，布置工作台需要用掉 7 张贴纸，且只用这一次。贴纸不能拆开使用。求社团最多能做多少张海报。",
        "hint": "把做 n 张海报所需的贴纸数写成 12n+7，找出使 12n+7 ≤ 500 的最大整数 n。注意那 7 张只用一次，而不是每张海报都用。",
        "working": "第 1 步：做 n 张海报需要 12n + 7 张贴纸。条件是 12n + 7 ≤ 500，即 12n ≤ 493。\n第 2 步：于是 n ≤ 493 ÷ 12 = 41.08…。n 是整数，所以最大值为取整（向下取整）⌊493 ÷ 12⌋ = 41。\n第 3 步：边界检验。n = 41 时，12·41 + 7 = 499 ≤ 500，可行；n = 42 时，12·42 + 7 = 511 > 500，不可行。\n第 4 步：特殊情况。只剩 1 张贴纸，无法再做一张海报；也不能做 41.08 张这样的小数张。布置工作台的 7 张只计算了一次。\n最后检验：41 张海报用去 499 张贴纸，剩下 1 张。答案是 41。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "units-digit",
      "perfect-square",
      "pattern-recognition"
    ],
    "answer": "460",
    "version": {
      "ko": {
        "prompt": "양의 정수 k에 대하여 T_k = k(k+1)/2 라고 하자. 수 T_1, T_2, …, T_130 각각의 일의 자리 숫자를 모두 더한 값을 구하시오.",
        "hint": "T_(k+20) − T_k 를 계산해 보세요. 이 값이 10의 배수라면 일의 자리 숫자는 20개마다 되풀이됩니다. 한 주기(20개)의 합을 먼저 구하세요.",
        "working": "1단계: T_(k+20) − T_k = [(k+20)(k+21) − k(k+1)] ÷ 2 = (40k + 420) ÷ 2 = 20k + 210 이다. 이것은 항상 10의 배수이므로 T_k의 일의 자리 숫자는 20개마다 같은 순서로 되풀이된다.\n2단계: T_1부터 T_20까지의 값은 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91, 105, 120, 136, 153, 171, 190, 210 이고, 일의 자리 숫자는 1, 3, 6, 0, 5, 1, 8, 6, 5, 5, 6, 8, 1, 5, 0, 6, 3, 1, 0, 0 이다.\n3단계: 앞 10개의 합은 1+3+6+0+5+1+8+6+5+5 = 40, 뒤 10개의 합은 6+8+1+5+0+6+3+1+0+0 = 30 이므로 한 주기의 합은 70이다.\n4단계: 130 = 6 × 20 + 10 이므로 완전한 주기가 6번 있고, 나머지 10개(T_121~T_130)의 일의 자리 숫자는 T_1~T_10과 같아 합이 40이다.\n5단계: 구하는 합은 6 × 70 + 40 = 460 이다.\n최종 확인: 주기가 10이 아니라 20이라는 점이 핵심이다. 예를 들어 T_11 = 66, T_21 = 231 의 일의 자리 숫자는 6과 1로 다르지만, T_21과 T_1 = 1 은 같다. 답은 460."
      },
      "en": {
        "prompt": "For a positive integer k, let T_k = k(k+1)/2. Find the sum of the units digits of the 130 numbers T_1, T_2, …, T_130.",
        "hint": "Compute T_(k+20) − T_k. If it is always a multiple of 10, the units digits repeat every 20 terms. Find the sum over one period first.",
        "working": "Step 1: T_(k+20) − T_k = [(k+20)(k+21) − k(k+1)] ÷ 2 = (40k + 420) ÷ 2 = 20k + 210, which is always a multiple of 10. So the units digit of T_k repeats in the same order every 20 terms.\nStep 2: T_1 through T_20 are 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91, 105, 120, 136, 153, 171, 190, 210, with units digits 1, 3, 6, 0, 5, 1, 8, 6, 5, 5, 6, 8, 1, 5, 0, 6, 3, 1, 0, 0.\nStep 3: The first ten digits sum to 1+3+6+0+5+1+8+6+5+5 = 40 and the next ten sum to 6+8+1+5+0+6+3+1+0+0 = 30, so one full period sums to 70.\nStep 4: Since 130 = 6 × 20 + 10, there are 6 full periods, and the remaining ten terms T_121 through T_130 have the same units digits as T_1 through T_10, summing to 40.\nStep 5: The total is 6 × 70 + 40 = 460.\nFinal check: the period is 20, not 10. For instance T_11 = 66 and T_21 = 231 end in 6 and 1, which differ, while T_21 and T_1 = 1 agree. The answer is 460."
      },
      "zh-Hans": {
        "prompt": "对正整数 k，设 T_k = k(k+1)/2。求 T_1, T_2, …, T_130 这 130 个数的个位数字之和。",
        "hint": "计算 T_(k+20) − T_k。若它总是 10 的倍数，则个位数字每 20 项重复一次。先求一个周期（20 项）内的数字之和。",
        "working": "第 1 步：T_(k+20) − T_k = [(k+20)(k+21) − k(k+1)] ÷ 2 = (40k + 420) ÷ 2 = 20k + 210，它总是 10 的倍数。因此 T_k 的个位数字每 20 项按同样的顺序重复。\n第 2 步：T_1 到 T_20 依次为 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 66, 78, 91, 105, 120, 136, 153, 171, 190, 210，个位数字依次为 1, 3, 6, 0, 5, 1, 8, 6, 5, 5, 6, 8, 1, 5, 0, 6, 3, 1, 0, 0。\n第 3 步：前 10 个数字之和为 1+3+6+0+5+1+8+6+5+5 = 40，后 10 个之和为 6+8+1+5+0+6+3+1+0+0 = 30，所以一个完整周期之和为 70。\n第 4 步：因为 130 = 6 × 20 + 10，所以有 6 个完整周期，剩下的 10 项 T_121 到 T_130 的个位数字与 T_1 到 T_10 相同，和为 40。\n第 5 步：总和为 6 × 70 + 40 = 460。\n最后检验：周期是 20 而不是 10。例如 T_11 = 66 与 T_21 = 231 的个位分别是 6 和 1，并不相同，而 T_21 与 T_1 = 1 的个位相同。答案是 460。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "pascals-triangle",
      "recursion",
      "geometric-sequence"
    ],
    "answer": "15",
    "version": {
      "ko": {
        "prompt": "수를 삼각형 모양으로 늘어놓는다. 1행은 2, 5 두 수이고, 이후 각 행은 항상 2로 시작해 5로 끝난다. 그 사이의 각 수는 바로 윗행에서 왼쪽 위와 오른쪽 위에 있는 두 수의 합이다. 예를 들어 2행은 2, 7, 5이고 3행은 2, 9, 12, 5이다. 한 행에 적힌 모든 수의 합이 처음으로 100000을 넘는 행의 번호를 구하시오.",
        "hint": "k행의 합을 S_k라 하고 (k+1)행의 합을 S_k로 나타내 보세요. 윗행의 수는 양끝을 뺀 모든 수가 두 번씩 쓰이고, 양끝의 수는 한 번씩만 쓰입니다.",
        "working": "1단계: k행의 수를 a_0, a_1, …, a_k라 하자(a_0 = 2, a_k = 5). (k+1)행의 안쪽 수들은 a_0+a_1, a_1+a_2, …, a_(k−1)+a_k 이다.\n2단계: 안쪽 수들의 합은 S_k의 각 수를 두 번씩 더한 것에서 양끝을 한 번씩 뺀 2S_k − a_0 − a_k = 2S_k − 7 이다. 양끝의 2와 5를 더하면 S_(k+1) = 2S_k − 7 + 7 = 2S_k 이다.\n3단계: S_1 = 2 + 5 = 7 이므로 S_n = 7 · 2^(n−1) 이다. 검산: 2행 2+7+5 = 14, 3행 2+9+12+5 = 28 이다.\n4단계: 7 · 2^(n−1) > 100000 ⟺ 2^(n−1) > 14285.7… 이다. 2^13 = 8192, 2^14 = 16384 이므로 n − 1 ≥ 14, 즉 n ≥ 15 이다.\n경계 확인: 14행의 합은 7 · 2^13 = 57344 < 100000, 15행의 합은 7 · 2^14 = 114688 > 100000 이다.\n최종 확인: 합이 매 행 정확히 2배가 되므로 처음으로 넘는 행은 15행이다. 답은 15."
      },
      "en": {
        "prompt": "Numbers are arranged in a triangular array. Row 1 is 2, 5. Every later row begins with 2 and ends with 5, and each number strictly between them is the sum of the two numbers diagonally above it (above-left and above-right). For example, row 2 is 2, 7, 5 and row 3 is 2, 9, 12, 5. Find the number of the first row whose entries have a sum greater than 100000.",
        "hint": "Let S_k be the sum of row k and express S_(k+1) in terms of S_k. Every entry of the row above is used twice except the two end entries, which are used once each.",
        "working": "Step 1: Let row k have entries a_0, a_1, …, a_k with a_0 = 2 and a_k = 5. The interior entries of row k+1 are a_0+a_1, a_1+a_2, …, a_(k−1)+a_k.\nStep 2: Their sum counts every entry of row k twice except the two ends, which are counted once: 2S_k − a_0 − a_k = 2S_k − 7. Adding the new end entries 2 and 5 gives S_(k+1) = 2S_k − 7 + 7 = 2S_k.\nStep 3: Since S_1 = 2 + 5 = 7, we get S_n = 7 · 2^(n−1). Check: row 2 gives 2+7+5 = 14 and row 3 gives 2+9+12+5 = 28.\nStep 4: 7 · 2^(n−1) > 100000 is equivalent to 2^(n−1) > 14285.7…. Because 2^13 = 8192 and 2^14 = 16384, we need n − 1 ≥ 14, i.e. n ≥ 15.\nBoundary check: row 14 has sum 7 · 2^13 = 57344 < 100000, while row 15 has sum 7 · 2^14 = 114688 > 100000.\nFinal check: the sums double exactly each row, so the first row to exceed 100000 is row 15. The answer is 15."
      },
      "zh-Hans": {
        "prompt": "把一些数排成三角形数阵。第 1 行是 2, 5。之后每一行都以 2 开头、以 5 结尾，中间的每个数等于它左上方与右上方两个数之和。例如第 2 行是 2, 7, 5，第 3 行是 2, 9, 12, 5。求各数之和第一次大于 100000 的那一行的行号。",
        "hint": "设第 k 行的和为 S_k，用 S_k 表示第 (k+1) 行的和。上一行除两端外的每个数都被用了两次，而两端的数各只用一次。",
        "working": "第 1 步：设第 k 行的数为 a_0, a_1, …, a_k（a_0 = 2，a_k = 5）。第 k+1 行中间的数为 a_0+a_1, a_1+a_2, …, a_(k−1)+a_k。\n第 2 步：它们的和是把第 k 行每个数加两次、再减去两端各一次：2S_k − a_0 − a_k = 2S_k − 7。再加上新的两端 2 和 5，得 S_(k+1) = 2S_k − 7 + 7 = 2S_k。\n第 3 步：S_1 = 2 + 5 = 7，所以 S_n = 7 · 2^(n−1)。验算：第 2 行 2+7+5 = 14，第 3 行 2+9+12+5 = 28。\n第 4 步：7 · 2^(n−1) > 100000 等价于 2^(n−1) > 14285.7…。由于 2^13 = 8192，2^14 = 16384，需要 n − 1 ≥ 14，即 n ≥ 15。\n边界检验：第 14 行的和为 7 · 2^13 = 57344 < 100000，第 15 行的和为 7 · 2^14 = 114688 > 100000。\n最后检验：每行的和恰好翻倍，所以第一次超过 100000 的是第 15 行。答案是 15。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "number-base",
      "place-value",
      "diophantine-equation"
    ],
    "answer": "153",
    "version": {
      "ko": {
        "prompt": "어떤 양의 정수를 5진법으로 쓰면 세 자리 수 abc이고(a ≠ 0), 같은 정수를 7진법으로 쓰면 세 자리 수 cba이다(c ≠ 0). 이런 정수를 모두 찾아 10진법의 값으로 더한 합을 구하시오.",
        "hint": "두 표기를 10진법으로 바꾸어 25a + 5b + c = 49c + 7b + a 를 만드세요. 5진법의 자릿수는 0 이상 4 이하이므로 b가 매우 제한됩니다.",
        "working": "1단계: 5진법 abc는 25a + 5b + c, 7진법 cba는 49c + 7b + a 이다. 둘을 같게 놓으면 24a = 2b + 48c, 즉 12a = b + 24c 이다.\n2단계: 5진법의 자릿수이므로 0 ≤ b ≤ 4 이다. 12a − 24c = b 의 좌변은 12의 배수이므로 b는 12의 배수이고, 0 ≤ b ≤ 4 에서 b = 0 이다.\n3단계: 그러면 a = 2c 이다. a ≤ 4 이고 c ≥ 1 이므로 c = 1, a = 2 또는 c = 2, a = 4 이다. c = 3이면 a = 6으로 자릿수 범위를 벗어나고, c = 0이면 최고 자릿수 조건에 어긋난다.\n4단계: (a, b, c) = (2, 0, 1)이면 5진법 201 = 50 + 1 = 51 이고 7진법 102 = 49 + 2 = 51 로 일치한다. (a, b, c) = (4, 0, 2)이면 5진법 402 = 100 + 2 = 102 이고 7진법 204 = 98 + 4 = 102 로 일치한다.\n5단계: 구하는 정수는 51과 102뿐이고 합은 51 + 102 = 153 이다.\n최종 확인: 두 경우 모두 5진법·7진법의 자릿수가 허용 범위 안에 있다. 답은 153."
      },
      "en": {
        "prompt": "A positive integer is written in base five as the three-digit numeral abc (a ≠ 0), and the same integer is written in base seven as the three-digit numeral cba (c ≠ 0). Find the sum, in base ten, of all such integers.",
        "hint": "Convert both numerals to base ten to get 25a + 5b + c = 49c + 7b + a. Base-five digits lie between 0 and 4, which restricts b severely.",
        "working": "Step 1: In base five, abc = 25a + 5b + c; in base seven, cba = 49c + 7b + a. Setting them equal gives 24a = 2b + 48c, i.e. 12a = b + 24c.\nStep 2: Because b is a base-five digit, 0 ≤ b ≤ 4. Since b = 12a − 24c is a multiple of 12, b must be 0.\nStep 3: Then a = 2c. With a ≤ 4 and c ≥ 1, either c = 1, a = 2 or c = 2, a = 4. The case c = 3 would need a = 6, which is not a digit, and c = 0 violates the leading-digit condition.\nStep 4: For (a, b, c) = (2, 0, 1): base five 201 = 50 + 1 = 51 and base seven 102 = 49 + 2 = 51, which agree. For (a, b, c) = (4, 0, 2): base five 402 = 100 + 2 = 102 and base seven 204 = 98 + 4 = 102, which agree.\nStep 5: The only such integers are 51 and 102, with sum 51 + 102 = 153.\nFinal check: in both cases all digits are valid in both bases. The answer is 153."
      },
      "zh-Hans": {
        "prompt": "某个正整数用五进制写作三位数 abc（a ≠ 0），同一个整数用七进制写作三位数 cba（c ≠ 0）。求所有这样的整数之和（用十进制表示）。",
        "hint": "把两个数字串都化为十进制，得 25a + 5b + c = 49c + 7b + a。五进制的数位在 0 到 4 之间，这对 b 的限制很强。",
        "working": "第 1 步：五进制的 abc 等于 25a + 5b + c，七进制的 cba 等于 49c + 7b + a。令二者相等，得 24a = 2b + 48c，即 12a = b + 24c。\n第 2 步：b 是五进制数位，故 0 ≤ b ≤ 4。又 b = 12a − 24c 是 12 的倍数，所以 b = 0。\n第 3 步：于是 a = 2c。由 a ≤ 4 且 c ≥ 1，得 c = 1, a = 2 或 c = 2, a = 4。c = 3 时 a = 6 不是数位，c = 0 违反首位非零的条件。\n第 4 步：(a, b, c) = (2, 0, 1) 时，五进制 201 = 50 + 1 = 51，七进制 102 = 49 + 2 = 51，相等。(a, b, c) = (4, 0, 2) 时，五进制 402 = 100 + 2 = 102，七进制 204 = 98 + 4 = 102，相等。\n第 5 步：满足条件的整数只有 51 和 102，和为 51 + 102 = 153。\n最后检验：两种情形中所有数位在两个进制下都合法。答案是 153。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "circumcircle-circumcenter-and-circumradius",
      "inscribed-angle",
      "isosceles-triangle"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "삼각형 PQR의 외심을 O라 하자. ∠P = 47°, ∠R = 29° 일 때, ∠OPR의 크기를 도 단위의 정수로 구하시오.",
        "hint": "먼저 ∠Q를 구하세요. 둔각인 원주각은 중심각이 180°보다 큰 호를 가리킵니다. 그 호가 아니라 작은 쪽 중심각 ∠POR을 쓰고, 삼각형 POR이 이등변삼각형임을 이용하세요.",
        "working": "1단계: ∠Q = 180° − 47° − 29° = 104° 이다. 이것은 둔각이므로 점 Q는 외접원에서 호 PR의 작은 쪽 위에 있고, 외심 O와 Q는 직선 PR의 반대편에 있다.\n2단계: 원주각 ∠PQR = 104°가 가리키는 호는 Q를 지나지 않는 쪽 호 PR이며 그 크기는 2 × 104° = 208° 이다. 따라서 작은 쪽 중심각은 ∠POR = 360° − 208° = 152° 이다.\n3단계: OP = OR (외접원의 반지름)이므로 삼각형 POR은 이등변삼각형이다. 밑각은 ∠OPR = (180° − 152°) ÷ 2 = 14° 이다.\n4단계: 검산. 호 PQ(R을 지나지 않는 쪽)는 2 × 29° = 58° 이므로 ∠POQ = 58° 이고 삼각형 POQ의 밑각은 ∠OPQ = (180° − 58°) ÷ 2 = 61° 이다. O가 직선 PR에 대해 Q의 반대편에 있으므로 ∠OPQ = ∠QPR + ∠OPR = 47° + 14° = 61° 로 일치한다.\n최종 확인: 만약 208°를 중심각으로 그대로 썼다면 밑각이 −14°가 되어 불가능하다. 답은 14."
      },
      "en": {
        "prompt": "Let O be the circumcenter of triangle PQR. If ∠P = 47° and ∠R = 29°, find the measure of ∠OPR in degrees (an integer).",
        "hint": "First find ∠Q. An obtuse inscribed angle intercepts an arc larger than 180°. Use the smaller central angle ∠POR, not that arc, and use that triangle POR is isosceles.",
        "working": "Step 1: ∠Q = 180° − 47° − 29° = 104°. This is obtuse, so Q lies on the minor arc PR of the circumcircle, and O and Q are on opposite sides of line PR.\nStep 2: The inscribed angle ∠PQR = 104° intercepts the arc PR not containing Q, whose measure is 2 × 104° = 208°. So the smaller central angle is ∠POR = 360° − 208° = 152°.\nStep 3: OP = OR (radii of the circumcircle), so triangle POR is isosceles with base angle ∠OPR = (180° − 152°) ÷ 2 = 14°.\nStep 4: Cross-check. Arc PQ not containing R measures 2 × 29° = 58°, so ∠POQ = 58° and the base angle of triangle POQ is ∠OPQ = (180° − 58°) ÷ 2 = 61°. Since O is on the opposite side of PR from Q, ∠OPQ = ∠QPR + ∠OPR = 47° + 14° = 61°, which agrees.\nFinal check: using 208° directly as the central angle would give a negative base angle, which is impossible. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "设 O 为三角形 PQR 的外心。若 ∠P = 47°，∠R = 29°，求 ∠OPR 的度数（整数）。",
        "hint": "先求 ∠Q。钝角的圆周角所对的弧大于 180°。应使用较小的圆心角 ∠POR，而不是那段弧本身，并利用三角形 POR 是等腰三角形。",
        "working": "第 1 步：∠Q = 180° − 47° − 29° = 104°，是钝角，所以点 Q 在外接圆的劣弧 PR 上，外心 O 与 Q 位于直线 PR 的两侧。\n第 2 步：圆周角 ∠PQR = 104° 所对的是不含 Q 的弧 PR，其度数为 2 × 104° = 208°。因此较小的圆心角为 ∠POR = 360° − 208° = 152°。\n第 3 步：OP = OR（外接圆半径），所以三角形 POR 是等腰三角形，底角 ∠OPR = (180° − 152°) ÷ 2 = 14°。\n第 4 步：交叉验证。不含 R 的弧 PQ 为 2 × 29° = 58°，故 ∠POQ = 58°，三角形 POQ 的底角 ∠OPQ = (180° − 58°) ÷ 2 = 61°。因为 O 与 Q 在直线 PR 的两侧，所以 ∠OPQ = ∠QPR + ∠OPR = 47° + 14° = 61°，两者一致。\n最后检验：若直接把 208° 当作圆心角，会得到负的底角，这是不可能的。答案是 14。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "trapezoid",
      "area",
      "quadratic"
    ],
    "answer": "36",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 0 ≤ x ≤ 6 이고 0 ≤ y ≤ x + 3 을 만족하는 점 전체의 영역을 R이라 하자. 0 < a < 6 인 수 a에 대하여 수직선 x = a 가 R을 두 부분으로 나누고, 왼쪽 부분의 넓이가 R 전체 넓이의 1/3 이 된다. a = √m − n (m, n은 양의 정수)으로 쓸 때, m + n 의 값을 구하시오.",
        "hint": "R은 x축과 y축 위쪽의 두 평행한 변(높이 3과 9)을 가진 사다리꼴이다. 왼쪽 부분도 사다리꼴이므로, 높이가 3과 a + 3 이고 폭이 a 인 사다리꼴의 넓이를 a로 나타내어 12와 같다고 놓아 보자.",
        "working": "1단계: R은 x = 0 에서 높이 3, x = 6 에서 높이 9, 폭 6 인 사다리꼴이다. 전체 넓이는 (3 + 9) × 6 ÷ 2 = 36 이다.\n2단계: 왼쪽 부분의 넓이는 전체의 1/3 이므로 12 이다.\n3단계: 0 ≤ x ≤ a 인 왼쪽 부분은 높이가 3과 a + 3 이고 폭이 a 인 사다리꼴이므로 넓이는 (3 + (a + 3)) × a ÷ 2 = (a² + 6a)/2 이다.\n4단계: (a² + 6a)/2 = 12 에서 a² + 6a − 24 = 0, 즉 (a + 3)² = 33 이므로 a = −3 ± √33 이다.\n5단계: 경계 확인: a > 0 이어야 하므로 −3 − √33 은 버린다. 5 < √33 < 6 이므로 a = √33 − 3 ≈ 2.74 는 0 < a < 6 을 만족한다.\n6단계: √33 은 무리수이므로 a = √m − n 꼴의 양의 정수 표현은 m = 33, n = 3 하나뿐이다. 따라서 m + n = 36 이다.\n7단계: 검산: a² = 42 − 6√33, 6a = 6√33 − 18 이므로 a² + 6a = 24 이고 왼쪽 넓이는 12 = 36의 1/3 이다."
      },
      "en": {
        "prompt": "In the coordinate plane, let R be the region of points satisfying 0 ≤ x ≤ 6 and 0 ≤ y ≤ x + 3. For a number a with 0 < a < 6, the vertical line x = a splits R into two pieces, and the left piece has area equal to 1/3 of the area of R. Write a = √m − n, where m and n are positive integers. Find m + n.",
        "hint": "R is a trapezoid with parallel vertical sides of heights 3 and 9 on top of the x-axis. The left piece is also a trapezoid, with heights 3 and a + 3 and width a. Express its area in terms of a and set it equal to 12.",
        "working": "Step 1: R is a trapezoid with height 3 at x = 0, height 9 at x = 6, and width 6. Its area is (3 + 9) × 6 ÷ 2 = 36.\nStep 2: The left piece must have 1/3 of that area, which is 12.\nStep 3: The piece with 0 ≤ x ≤ a is a trapezoid with parallel sides 3 and a + 3 and width a, so its area is (3 + (a + 3)) × a ÷ 2 = (a² + 6a)/2.\nStep 4: Setting (a² + 6a)/2 = 12 gives a² + 6a − 24 = 0, that is (a + 3)² = 33, so a = −3 ± √33.\nStep 5: Edge case: a must be positive, so −3 − √33 is rejected. Since 5 < √33 < 6, a = √33 − 3 ≈ 2.74 satisfies 0 < a < 6.\nStep 6: Because √33 is irrational, the only way to write a = √m − n with positive integers is m = 33, n = 3. So m + n = 36.\nStep 7: Check: a² = 42 − 6√33 and 6a = 6√33 − 18, so a² + 6a = 24 and the left area is 12, which is 1/3 of 36."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,设 R 为满足 0 ≤ x ≤ 6 且 0 ≤ y ≤ x + 3 的所有点组成的区域。对于满足 0 < a < 6 的数 a,竖直直线 x = a 把 R 分成两部分,其中左边部分的面积等于 R 总面积的 1/3。将 a 写成 √m − n(m、n 为正整数)的形式,求 m + n 的值。",
        "hint": "R 是一个梯形,两条平行竖边(高)分别为 3 和 9,底在 x 轴上。左边部分也是梯形,两条平行边为 3 和 a + 3,宽为 a。用 a 表示它的面积,并令其等于 12。",
        "working": "第 1 步:R 是梯形,x = 0 处高为 3,x = 6 处高为 9,宽为 6,所以总面积为 (3 + 9) × 6 ÷ 2 = 36。\n第 2 步:左边部分的面积为总面积的 1/3,即 12。\n第 3 步:0 ≤ x ≤ a 的部分是平行边为 3 和 a + 3、宽为 a 的梯形,面积为 (3 + (a + 3)) × a ÷ 2 = (a² + 6a)/2。\n第 4 步:令 (a² + 6a)/2 = 12,得 a² + 6a − 24 = 0,即 (a + 3)² = 33,所以 a = −3 ± √33。\n第 5 步:边界检验:a 必须为正,故舍去 −3 − √33。因为 5 < √33 < 6,所以 a = √33 − 3 ≈ 2.74 满足 0 < a < 6。\n第 6 步:由于 √33 是无理数,a = √m − n(m、n 为正整数)的写法只有 m = 33、n = 3 一种,所以 m + n = 36。\n第 7 步:验算:a² = 42 − 6√33,6a = 6√33 − 18,所以 a² + 6a = 24,左边面积为 12,正好是 36 的 1/3。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "coordinate-geometry",
      "pythagorean-theorem",
      "radical"
    ],
    "answer": "33",
    "version": {
      "ko": {
        "prompt": "평평한 땅 위에 높이 9 m 의 전망 탑이 수직으로 서 있다. 탑 꼭대기에서 땅 위의 한 지점 P까지 직선 짚라인이 설치되어 있고, P는 탑 바닥에서 d m 떨어져 있다 (d > 0). 한편 계단으로 탑 바닥까지 내려간 뒤 땅 위를 곧장 걸어 P까지 가는 경로의 길이는 짚라인의 길이보다 정확히 4 m 더 길다. d = p/q (p, q는 서로소인 양의 정수)로 쓸 때, p + q 의 값을 구하시오.",
        "hint": "탑 바닥, 탑 꼭대기, P는 직각삼각형을 이룬다. 짚라인의 길이는 √(d² + 81) 이다. 걷는 경로 9 + d 에서 4 를 뺀 값과 같다고 놓고 제곱해 보자. 제곱하기 전에 양변의 부호도 확인해야 한다.",
        "working": "1단계: 직각삼각형에서 짚라인의 길이는 √(d² + 81) m 이고, 계단과 걷기를 합친 경로의 길이는 9 + d m 이다.\n2단계: 조건에서 9 + d = √(d² + 81) + 4 이므로 d + 5 = √(d² + 81) 이다.\n3단계: 우변이 양수이므로 d + 5 > 0 이어야 한다. 양변을 제곱하면 d² + 10d + 25 = d² + 81 이고 d² 이 소거되어 10d = 56, d = 28/5 이다.\n4단계: 경계 확인: d = 28/5 > 0 이고 d + 5 = 53/5 > 0 이므로 제곱 과정에서 생기는 불필요한 해가 아니다. 식이 d에 대해 일차이므로 해는 하나뿐이다.\n5단계: 28과 5는 서로소이므로 p = 28, q = 5 이고 p + q = 33 이다.\n6단계: 검산: d² + 81 = 784/25 + 2025/25 = 2809/25 이므로 짚라인은 53/5 m 이다. 걷는 경로는 9 + 28/5 = 73/5 m 이고 차는 20/5 = 4 m 이다."
      },
      "en": {
        "prompt": "A lookout tower 9 m tall stands vertically on level ground. A straight zipline runs from the top of the tower to a point P on the ground, where P is d m from the base of the tower (d > 0). Another route goes down the stairs to the base and then walks straight along the ground to P; this route is exactly 4 m longer than the zipline. Write d = p/q, where p and q are relatively prime positive integers. Find p + q.",
        "hint": "The base, the top, and P form a right triangle, so the zipline has length √(d² + 81). Set the walking route 9 + d minus 4 equal to this length and square, but check the signs of both sides before squaring.",
        "working": "Step 1: By the Pythagorean theorem the zipline has length √(d² + 81) m, and the stairs-plus-walk route has length 9 + d m.\nStep 2: The condition says 9 + d = √(d² + 81) + 4, so d + 5 = √(d² + 81).\nStep 3: The right side is positive, so we need d + 5 > 0. Squaring gives d² + 10d + 25 = d² + 81; the d² terms cancel, so 10d = 56 and d = 28/5.\nStep 4: Edge case: d = 28/5 > 0 and d + 5 = 53/5 > 0, so squaring did not introduce an extraneous root. The equation is linear in d after cancelling, so there is only one solution.\nStep 5: 28 and 5 are relatively prime, so p = 28, q = 5 and p + q = 33.\nStep 6: Check: d² + 81 = 784/25 + 2025/25 = 2809/25, so the zipline is 53/5 m. The walking route is 9 + 28/5 = 73/5 m, and the difference is 20/5 = 4 m."
      },
      "zh-Hans": {
        "prompt": "一座高 9 米的瞭望塔垂直立在平地上。从塔顶到地面上一点 P 架设有一条笔直的滑索,P 距塔底 d 米(d > 0)。另一条路线是先沿楼梯下到塔底,再沿地面直走到 P;这条路线的长度恰好比滑索长 4 米。将 d 写成 p/q(p、q 为互质的正整数),求 p + q 的值。",
        "hint": "塔底、塔顶与 P 构成直角三角形,滑索长为 √(d² + 81)。令步行路线 9 + d 减去 4 等于该长度,然后两边平方。平方之前要先检查两边的符号。",
        "working": "第 1 步:由勾股定理,滑索长为 √(d² + 81) 米;楼梯加步行的路线长为 9 + d 米。\n第 2 步:由条件得 9 + d = √(d² + 81) + 4,即 d + 5 = √(d² + 81)。\n第 3 步:右边为正,所以要求 d + 5 > 0。两边平方得 d² + 10d + 25 = d² + 81,d² 抵消后得 10d = 56,即 d = 28/5。\n第 4 步:边界检验:d = 28/5 > 0 且 d + 5 = 53/5 > 0,所以平方没有引入增根。抵消后方程对 d 是一次的,因此只有一个解。\n第 5 步:28 与 5 互质,所以 p = 28,q = 5,p + q = 33。\n第 6 步:验算:d² + 81 = 784/25 + 2025/25 = 2809/25,所以滑索长 53/5 米。步行路线为 9 + 28/5 = 73/5 米,两者之差为 20/5 = 4 米。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "divisibility",
      "modular-arithmetic",
      "place-value"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "한 동아리가 똑같은 모자 44개를 주문했다. 청구서의 총액은 센트 단위로 다섯 자리 수 \\overline{AB5BA} 이다. 여기서 A는 맨 앞 자리의 0이 아닌 숫자, B는 숫자이다 (A와 B는 같을 수도 있다). 모자 한 개의 가격은 센트 단위의 자연수이다. A + B 의 값을 구하시오.",
        "hint": "44 = 4 × 11 이다. 4의 배수 조건은 끝 두 자리 \\overline{BA} 로, 11의 배수 조건은 홀수 자리 숫자의 합과 짝수 자리 숫자의 합의 차로 따져 보자.",
        "working": "1단계: 총액 N = \\overline{AB5BA} = 10001A + 1010B + 500 이 44의 배수여야 한다. 44 = 4 × 11 이고 4와 11은 서로소이므로 N이 4의 배수이면서 11의 배수이면 된다.\n2단계: 11의 배수 조건: 교대합 A − B + 5 − B + A = 2(A − B) + 5 가 11의 배수이다. 2(A − B) ≡ −5 ≡ 6 (mod 11) 이므로 A − B ≡ 3 (mod 11) 이다. A − B 는 −9 이상 9 이하이므로 A − B = 3 또는 A − B = −8 이다.\n3단계: 후보를 나열한다. A − B = 3 이면 (A, B) = (3,0), (4,1), (5,2), (6,3), (7,4), (8,5), (9,6) 이고, A − B = −8 이면 A ≥ 1 이므로 (1, 9) 뿐이다. A = B 이면 교대합이 5가 되어 11의 배수가 아니므로 제외된다.\n4단계: 4의 배수 조건: 끝 두 자리 10B + A 가 4의 배수, 즉 2B + A 가 4의 배수여야 한다. 후보의 2B + A 는 각각 3, 6, 9, 12, 15, 18, 21, 19 이므로 12인 (A, B) = (6, 3) 만 만족한다.\n5단계: 따라서 A + B = 9 이다.\n6단계: 검산: N = 63536 이고 63536 ÷ 44 = 1444 이므로 모자 한 개는 1444센트(14.44달러)로 자연수이다."
      },
      "en": {
        "prompt": "A club orders 44 identical caps. The total bill, in cents, is the five-digit number \\overline{AB5BA}, where A is a nonzero leading digit and B is a digit (A and B may be equal). The price of one cap is a whole number of cents. Find A + B.",
        "hint": "44 = 4 × 11. Test divisibility by 4 with the last two digits \\overline{BA}, and divisibility by 11 with the difference between the digit sums in the odd and even places.",
        "working": "Step 1: The total N = \\overline{AB5BA} = 10001A + 1010B + 500 must be a multiple of 44. Since 44 = 4 × 11 with 4 and 11 relatively prime, N must be divisible by both 4 and 11.\nStep 2: Divisibility by 11: the alternating sum A − B + 5 − B + A = 2(A − B) + 5 must be a multiple of 11. So 2(A − B) ≡ −5 ≡ 6 (mod 11), giving A − B ≡ 3 (mod 11). Since −9 ≤ A − B ≤ 9, either A − B = 3 or A − B = −8.\nStep 3: List the candidates. If A − B = 3: (A, B) = (3,0), (4,1), (5,2), (6,3), (7,4), (8,5), (9,6). If A − B = −8 and A ≥ 1: only (1, 9). The case A = B is impossible because the alternating sum would be 5, not a multiple of 11.\nStep 4: Divisibility by 4: the last two digits 10B + A must be a multiple of 4, i.e. 2B + A must be a multiple of 4. For the candidates, 2B + A equals 3, 6, 9, 12, 15, 18, 21, 19 respectively, so only (A, B) = (6, 3) works.\nStep 5: Therefore A + B = 9.\nStep 6: Check: N = 63536 and 63536 ÷ 44 = 1444, so each cap costs 1444 cents ($14.44), a whole number of cents."
      },
      "zh-Hans": {
        "prompt": "一个社团订购了 44 顶完全相同的帽子。账单总额以分为单位,是五位数 \\overline{AB5BA},其中 A 是非零的首位数字,B 是数字(A 与 B 可以相等)。每顶帽子的价格是整数分。求 A + B 的值。",
        "hint": "44 = 4 × 11。用末两位 \\overline{BA} 判断 4 的整除性,用奇数位与偶数位数字和之差判断 11 的整除性。",
        "working": "第 1 步:总额 N = \\overline{AB5BA} = 10001A + 1010B + 500 必须是 44 的倍数。因为 44 = 4 × 11 且 4 与 11 互质,所以 N 须同时被 4 和 11 整除。\n第 2 步:被 11 整除:交替和 A − B + 5 − B + A = 2(A − B) + 5 必须是 11 的倍数。于是 2(A − B) ≡ −5 ≡ 6 (mod 11),得 A − B ≡ 3 (mod 11)。由于 −9 ≤ A − B ≤ 9,所以 A − B = 3 或 A − B = −8。\n第 3 步:列出候选。若 A − B = 3:(A, B) = (3,0)、(4,1)、(5,2)、(6,3)、(7,4)、(8,5)、(9,6);若 A − B = −8 且 A ≥ 1:只有 (1, 9)。A = B 的情形不可能,因为此时交替和为 5,不是 11 的倍数。\n第 4 步:被 4 整除:末两位 10B + A 须是 4 的倍数,即 2B + A 是 4 的倍数。各候选的 2B + A 依次为 3、6、9、12、15、18、21、19,只有 (A, B) = (6, 3) 满足。\n第 5 步:所以 A + B = 9。\n第 6 步:验算:N = 63536,63536 ÷ 44 = 1444,所以每顶帽子 1444 分(14.44 元),是整数分。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "substitution",
      "parity",
      "systematic-listing"
    ],
    "answer": "161",
    "version": {
      "ko": {
        "prompt": "x + y ≥ 0, y + z ≥ 0, z + x ≥ 0, x + y + z ≤ 5 를 모두 만족하는 정수의 순서쌍 (x, y, z) 의 개수를 구하시오. (x, y, z 는 음수일 수도 있다.)",
        "hint": "s = x + y, t = y + z, r = z + x 로 놓으면 조건은 s, t, r ≥ 0 과 s + t + r ≤ 10 이 된다. 거꾸로 x = (s + r − t)/2 등이 정수가 되려면 s + t + r 의 홀짝이 어때야 하는지 따져 보자.",
        "working": "1단계: s = x + y, t = y + z, r = z + x 로 놓는다. 그러면 s, t, r 은 0 이상의 정수이고, s + t + r = 2(x + y + z) ≤ 10 이다.\n2단계: 역으로 x = (s + r − t)/2, y = (s + t − r)/2, z = (t + r − s)/2 이다. 이것들이 정수가 되려면 s + r − t 가 짝수여야 하고, 이는 s + t + r 이 짝수인 것과 같다. s + t + r 이 짝수이면 세 값 모두 정수이다. 따라서 (x, y, z) 와 (s, t, r) 은 1대1 대응이다.\n3단계: 세고자 하는 것은 0 이상의 정수 순서쌍 (s, t, r) 중 합이 짝수이고 10 이하인 것의 개수이다. 합 k 가 0, 2, 4, 6, 8, 10 일 때이다.\n4단계: 합이 k 인 0 이상의 정수 순서쌍은 C(k + 2, 2) 개이므로 각각 1, 6, 15, 28, 45, 66 개이다.\n5단계: 합하면 1 + 6 + 15 + 28 + 45 + 66 = 161 이다.\n6단계: 경계 확인: 예를 들어 (s, t, r) = (0, 0, 2) 는 (x, y, z) = (1, −1, 1) 에 대응하며 x + y = 0, y + z = 0, z + x = 2 로 조건을 만족하므로 음수 성분도 센 것이 맞다. 합이 홀수인 (0, 0, 1) 은 x = 1/2 이 되어 제외된다. 따라서 답은 161 이다."
      },
      "en": {
        "prompt": "Find the number of ordered triples of integers (x, y, z) satisfying x + y ≥ 0, y + z ≥ 0, z + x ≥ 0, and x + y + z ≤ 5. (Some of x, y, z may be negative.)",
        "hint": "Let s = x + y, t = y + z, r = z + x. The conditions become s, t, r ≥ 0 and s + t + r ≤ 10. Work out what parity s + t + r must have for x = (s + r − t)/2 and the others to be integers.",
        "working": "Step 1: Let s = x + y, t = y + z, r = z + x. Then s, t, r are nonnegative integers and s + t + r = 2(x + y + z) ≤ 10.\nStep 2: Conversely x = (s + r − t)/2, y = (s + t − r)/2, z = (t + r − s)/2. These are integers exactly when s + r − t is even, which is equivalent to s + t + r being even; then all three are integers. So (x, y, z) and (s, t, r) correspond one to one.\nStep 3: We therefore count ordered triples (s, t, r) of nonnegative integers with even sum at most 10, that is, sum k ∈ {0, 2, 4, 6, 8, 10}.\nStep 4: The number of nonnegative integer triples with sum k is C(k + 2, 2), giving 1, 6, 15, 28, 45, 66 respectively.\nStep 5: The total is 1 + 6 + 15 + 28 + 45 + 66 = 161.\nStep 6: Edge cases: (s, t, r) = (0, 0, 2) corresponds to (x, y, z) = (1, −1, 1), which satisfies x + y = 0, y + z = 0, z + x = 2, so triples with negative entries are correctly included. (0, 0, 1) has odd sum and would give x = 1/2, so it is excluded. The answer is 161."
      },
      "zh-Hans": {
        "prompt": "求满足 x + y ≥ 0、y + z ≥ 0、z + x ≥ 0 且 x + y + z ≤ 5 的整数有序三元组 (x, y, z) 的个数。(x、y、z 可以为负数。)",
        "hint": "令 s = x + y,t = y + z,r = z + x,则条件变为 s、t、r ≥ 0 且 s + t + r ≤ 10。再考虑:要使 x = (s + r − t)/2 等都是整数,s + t + r 的奇偶性必须如何。",
        "working": "第 1 步:令 s = x + y,t = y + z,r = z + x。则 s、t、r 是非负整数,且 s + t + r = 2(x + y + z) ≤ 10。\n第 2 步:反过来,x = (s + r − t)/2,y = (s + t − r)/2,z = (t + r − s)/2。它们为整数当且仅当 s + r − t 为偶数,即 s + t + r 为偶数;此时三个值都是整数。因此 (x, y, z) 与 (s, t, r) 一一对应。\n第 3 步:于是只需数非负整数有序三元组 (s, t, r),其和为不超过 10 的偶数,即和 k ∈ {0, 2, 4, 6, 8, 10}。\n第 4 步:和为 k 的非负整数有序三元组共有 C(k + 2, 2) 个,依次为 1、6、15、28、45、66。\n第 5 步:总数为 1 + 6 + 15 + 28 + 45 + 66 = 161。\n第 6 步:边界情形:(s, t, r) = (0, 0, 2) 对应 (x, y, z) = (1, −1, 1),满足 x + y = 0、y + z = 0、z + x = 2,所以含负分量的三元组也被正确计入。(0, 0, 1) 的和为奇数,会得到 x = 1/2,故被排除。答案为 161。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "polynomial",
      "factoring",
      "divisibility"
    ],
    "answer": "52",
    "version": {
      "ko": {
        "prompt": "분수 (n³ − n² − 65n − 63) / (n³ − 13n² + 31n + 45) 의 값이 정의되고 정수가 되도록 하는 모든 정수 n 의 합을 구하시오.",
        "hint": "분자와 분모를 각각 일차식 세 개의 곱으로 인수분해하여 공통인수를 찾자. 약분한 뒤 (일차식)/(일차식) 을 1 + (상수)/(일차식) 꼴로 바꾸면 약수 문제가 된다. 단, 약분하기 전 분모가 0이 되는 n 은 처음부터 제외해야 한다.",
        "working": "1단계: 분자는 (n + 7)(n + 1)(n − 9), 분모는 (n − 5)(n + 1)(n − 9) 로 인수분해된다. (n² − 8n − 9 = (n + 1)(n − 9) 를 공통으로 가진다.)\n2단계: 분모가 0이 되는 n = 5, −1, 9 에서는 원래 식이 정의되지 않으므로 제외한다. (n = −1, 9 에서는 0/0 꼴이어서 약분으로 값을 얻을 수 없다.)\n3단계: 그 외의 n 에서는 식이 (n + 7)/(n − 5) = 1 + 12/(n − 5) 로 약분된다.\n4단계: 정수가 되려면 n − 5 가 12의 약수여야 한다. n − 5 ∈ {±1, ±2, ±3, ±4, ±6, ±12} 이므로 n ∈ {6, 7, 8, 9, 11, 17, 4, 3, 2, 1, −1, −7} 이다.\n5단계: 이 중 제외할 −1 과 9 를 빼면 n ∈ {−7, 1, 2, 3, 4, 6, 7, 8, 11, 17} 이다. n = −7 에서는 값이 0 인데 0 도 정수이므로 포함한다.\n6단계: 합은 (6 + 7 + 8 + 11 + 17) + (4 + 3 + 2 + 1) + (−7) = 49 + 10 − 7 = 52 이다.\n7단계: 검산: n = 6 이면 분자 −273, 분모 −21 이어서 값이 13 = 1 + 12/1 이고, n = 17 이면 분자 3456, 분모 1728 이어서 값이 2 = 1 + 12/12 이다. 모두 일치한다."
      },
      "en": {
        "prompt": "Find the sum of all integers n for which the fraction (n³ − n² − 65n − 63) / (n³ − 13n² + 31n + 45) is defined and is an integer.",
        "hint": "Factor the numerator and the denominator into three linear factors each and look for common factors. After cancelling, rewrite (linear)/(linear) as 1 + constant/(linear) so it becomes a divisor problem. Remember that any n making the original denominator zero must be excluded from the start.",
        "working": "Step 1: The numerator factors as (n + 7)(n + 1)(n − 9) and the denominator as (n − 5)(n + 1)(n − 9), since both contain n² − 8n − 9 = (n + 1)(n − 9).\nStep 2: The original expression is undefined where the denominator is zero: n = 5, −1, 9. At n = −1 and n = 9 it has the form 0/0, so cancelling cannot rescue them.\nStep 3: For every other n the fraction reduces to (n + 7)/(n − 5) = 1 + 12/(n − 5).\nStep 4: It is an integer exactly when n − 5 divides 12. So n − 5 ∈ {±1, ±2, ±3, ±4, ±6, ±12}, giving n ∈ {6, 7, 8, 9, 11, 17, 4, 3, 2, 1, −1, −7}.\nStep 5: Remove the excluded values −1 and 9, leaving n ∈ {−7, 1, 2, 3, 4, 6, 7, 8, 11, 17}. At n = −7 the value is 0, which is an integer, so it is kept.\nStep 6: The sum is (6 + 7 + 8 + 11 + 17) + (4 + 3 + 2 + 1) + (−7) = 49 + 10 − 7 = 52.\nStep 7: Check: for n = 6 the numerator is −273 and the denominator is −21, giving 13 = 1 + 12/1; for n = 17 they are 3456 and 1728, giving 2 = 1 + 12/12. Both agree."
      },
      "zh-Hans": {
        "prompt": "求所有使分数 (n³ − n² − 65n − 63) / (n³ − 13n² + 31n + 45) 有意义且值为整数的整数 n 之和。",
        "hint": "把分子、分母各分解成三个一次因式,找出公因式。约分后把 (一次式)/(一次式) 写成 1 + 常数/(一次式),就变成约数问题。注意:使原分母为零的 n 一开始就必须排除。",
        "working": "第 1 步:分子分解为 (n + 7)(n + 1)(n − 9),分母分解为 (n − 5)(n + 1)(n − 9),二者都含有 n² − 8n − 9 = (n + 1)(n − 9)。\n第 2 步:原式在分母为零处无意义,即 n = 5、−1、9。在 n = −1 和 n = 9 处原式为 0/0 型,不能靠约分补救。\n第 3 步:对其余的 n,分式化简为 (n + 7)/(n − 5) = 1 + 12/(n − 5)。\n第 4 步:它为整数当且仅当 n − 5 整除 12。所以 n − 5 ∈ {±1, ±2, ±3, ±4, ±6, ±12},得 n ∈ {6, 7, 8, 9, 11, 17, 4, 3, 2, 1, −1, −7}。\n第 5 步:去掉被排除的 −1 和 9,剩下 n ∈ {−7, 1, 2, 3, 4, 6, 7, 8, 11, 17}。n = −7 时值为 0,0 是整数,所以保留。\n第 6 步:和为 (6 + 7 + 8 + 11 + 17) + (4 + 3 + 2 + 1) + (−7) = 49 + 10 − 7 = 52。\n第 7 步:验算:n = 6 时分子为 −273,分母为 −21,值为 13 = 1 + 12/1;n = 17 时分子为 3456,分母为 1728,值为 2 = 1 + 12/12。两者都吻合。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "derangements",
      "permutations",
      "basic-probability"
    ],
    "answer": "361",
    "version": {
      "ko": {
        "prompt": "학생 8명이 각자 편지 한 통씩을 쓴 뒤, 8통을 모아 섞어서 학생마다 한 통씩 나누어 줍니다. 8!가지 나누는 방법은 모두 같은 확률로 일어납니다. 정확히 5명만 자기 편지를 받을 확률을 기약분수 m/n으로 나타낼 때, m+n의 값을 구하시오.",
        "hint": "먼저 자기 편지를 받을 5명을 고르세요. 그러면 남은 3명은 모두 남의 편지를 받아야 하므로, 3명에 대한 완전순열의 개수만 세면 됩니다.",
        "working": "1단계: 전체 경우의 수는 8! = 40320입니다.\n2단계: 자기 편지를 받는 5명을 고르는 방법은 C(8,5) = 56가지입니다.\n3단계: 남은 3명을 X, Y, Z라 하고 각자의 편지를 x, y, z라 합니다. 이 3명은 모두 자기 편지를 받으면 안 됩니다. X가 y를 받으면 Y는 x 또는 z를 받을 수 있습니다. Y가 x를 받으면 Z가 자기 편지 z를 받게 되어 안 되므로, Y는 z를 받고 Z는 x를 받습니다. X가 z를 받는 경우도 대칭이므로 완전순열은 정확히 2가지입니다.\n4단계: 경계 확인: 정확히 5명이 맞고 나머지 3명이 모두 틀려야 하므로, 3명 중 일부가 맞는 경우(예: 1명만 맞는 경우)는 세지 않습니다. 3명 중 2명이 맞으면 나머지 1명도 맞게 되므로 불가능하고, 이 경우는 '정확히 5명'이 아니라 8명 모두 맞는 경우가 됩니다. 따라서 유리한 경우의 수는 56 × 2 = 112입니다.\n5단계: 확률은 112/40320 = 1/360이므로 m = 1, n = 360이고 m+n = 361입니다.\n검산: 포함·배제로 3명의 완전순열 수를 구하면 3! − 3×2! + 3×1! − 1 = 6 − 6 + 3 − 1 = 2로 3단계와 일치합니다. 또 40320 ÷ 112 = 360입니다."
      },
      "en": {
        "prompt": "Eight students each write one letter. The eight letters are collected, shuffled, and handed back one to each student, with all 8! ways of handing them back equally likely. The probability that exactly five students receive their own letter equals m/n in lowest terms. Find m+n.",
        "hint": "First choose which five students get their own letters. The other three must all receive someone else's letter, so you only need the number of derangements of three objects.",
        "working": "Step 1: The total number of outcomes is 8! = 40320.\nStep 2: The five students who get their own letters can be chosen in C(8,5) = 56 ways.\nStep 3: Call the other three students X, Y, Z with letters x, y, z. None of them may receive their own letter. If X gets y, then Y gets x or z. If Y gets x, Z would receive z, her own letter, which is not allowed. So Y gets z and Z gets x. The case where X gets z is symmetric. There are exactly 2 derangements of three objects.\nStep 4: Edge cases: 'exactly five' means the other three must all be wrong, so outcomes where one or two of those three are also correct are not counted. Exactly two of the three being correct is impossible, because the third would then also be correct, giving all eight correct. The number of favourable outcomes is 56 × 2 = 112.\nStep 5: The probability is 112/40320 = 1/360, so m = 1, n = 360 and m+n = 361.\nCheck: inclusion–exclusion gives 3! − 3×2! + 3×1! − 1 = 6 − 6 + 3 − 1 = 2 derangements of three objects, matching Step 3. Also 40320 ÷ 112 = 360."
      },
      "zh-Hans": {
        "prompt": "8名学生各写一封信，把8封信收集起来打乱后，再给每名学生发回一封，8!种发法出现的可能性都相同。恰好有5名学生拿到自己的信的概率化为最简分数 m/n，求 m+n 的值。",
        "hint": "先选出拿到自己那封信的5名学生。剩下的3人必须全都拿到别人的信，所以只需要数3个元素的错位排列个数。",
        "working": "第1步：总的结果数为 8! = 40320。\n第2步：选出拿到自己信的5名学生，有 C(8,5) = 56 种选法。\n第3步：把其余3名学生记为 X、Y、Z，他们的信记为 x、y、z，三人都不能拿到自己的信。若 X 拿到 y，则 Y 拿到 x 或 z。若 Y 拿到 x，则 Z 只能拿到 z（自己的信），不符合要求；因此 Y 拿到 z，Z 拿到 x。X 拿到 z 的情形对称。所以3个元素的错位排列恰有2种。\n第4步：边界情形：“恰好5人”要求其余3人全部拿错，所以这3人中有1人或2人拿对的情形不计入。3人中恰有2人拿对是不可能的，因为第3人也会拿对，变成8人全对。有利结果数为 56 × 2 = 112。\n第5步：概率为 112/40320 = 1/360，所以 m = 1，n = 360，m+n = 361。\n检验：用容斥原理，3个元素的错位排列数为 3! − 3×2! + 3×1! − 1 = 6 − 6 + 3 − 1 = 2，与第3步一致；另外 40320 ÷ 112 = 360。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "tangent-circles",
      "area-ratio",
      "regular-polygon"
    ],
    "answer": "29",
    "version": {
      "ko": {
        "prompt": "반지름이 1인 원 19개를 다음과 같이 놓습니다. 19개 원의 중심은, 점 O를 중심으로 하고 한 변의 길이가 4인 정육각형 K의 안쪽과 둘레에 있는 점들 중 '이웃한 점 사이의 거리가 2인 정삼각형 격자점' 전부입니다. 따라서 K의 각 변 위에는 중심이 3개 있고, 한 변 위의 이웃한 원끼리는 서로 접합니다. 정육각형 H는 각 변이 K의 대응하는 변과 평행하고, 각 변이 K의 그 변 위에 중심이 있는 세 원에 접하며, 19개 원을 모두 안에 포함합니다. H의 넓이를 K의 넓이로 나눈 값이 (a + b√3)/c (a, b, c는 양의 정수이고 최대공약수가 1)일 때, a + b + c의 값을 구하시오.",
        "hint": "H의 각 변은 K의 변에서 바깥쪽으로 정확히 1(원의 반지름)만큼 떨어져 있습니다. 두 정육각형은 닮은꼴이므로 넓이의 비는 변심거리(내접원 반지름)의 비의 제곱입니다.",
        "working": "1단계: K는 한 변의 길이가 4인 정육각형이므로 중심에서 변까지의 거리(변심거리)는 4 × (√3/2) = 2√3입니다. 한 변 위의 중심 3개(두 꼭짓점과 중점)는 간격이 2이므로 모두 K의 변 위에 있습니다.\n2단계: H의 한 변이 K의 한 변 위에 놓인 세 원에 접하고 변이 서로 평행하므로, H의 변은 K의 변에서 바깥쪽으로 반지름 1만큼 떨어져 있습니다. 따라서 H의 변심거리는 2√3 + 1입니다.\n3단계: 경계 확인: 꼭짓점 쪽 원은 K의 꼭짓점에 중심이 있고 H의 이웃한 두 변에 각각 거리 1로 접합니다(H의 꼭짓점과 이 중심 사이 거리는 2/√3이고, 이 거리에 sin 60°를 곱하면 1입니다). 안쪽 원들은 O에 더 가까워 H 밖으로 나가지 않습니다.\n4단계: 정육각형은 모두 닮은꼴이므로 넓이의 비는 변심거리의 비의 제곱입니다. [H]/[K] = ((2√3 + 1)/(2√3))² = (13 + 4√3)/12입니다.\n5단계: 13, 4, 12의 최대공약수는 1이므로 a = 13, b = 4, c = 12이고 a + b + c = 29입니다.\n검산: 변심거리가 a인 정육각형의 넓이는 2√3 a²이므로 [H] = 2√3(13 + 4√3) = 24 + 26√3 ≈ 69.03이고 [K] = 24√3 ≈ 41.57입니다. 비는 약 1.6606이며 (13 + 6.928)/12 ≈ 1.6607과 일치합니다."
      },
      "en": {
        "prompt": "Nineteen circles of radius 1 are placed as follows. Their centres are exactly the points of the triangular lattice with spacing 2 that lie inside or on a regular hexagon K with side 4 centred at O. So each side of K contains 3 centres, and consecutive circles along a side are tangent. A regular hexagon H has each side parallel to a side of K, each side tangent to the three circles whose centres lie on the corresponding side of K, and all 19 circles inside H. The ratio (area of H)/(area of K) equals (a + b√3)/c, where a, b, c are positive integers with gcd 1. Find a + b + c.",
        "hint": "Each side of H lies exactly 1 (the radius) outside the corresponding side of K. The two hexagons are similar, so their area ratio is the square of the ratio of their apothems.",
        "working": "Step 1: K is a regular hexagon of side 4, so its apothem is 4 × (√3/2) = 2√3. The three centres on one side (two vertices and the midpoint) are spaced 2 apart and lie on that side of K.\nStep 2: A side of H is parallel to the corresponding side of K and tangent to circles centred on that side, so it lies a distance 1 (the radius) outside it. Hence the apothem of H is 2√3 + 1.\nStep 3: Edge check: a circle centred at a vertex of K is tangent to both neighbouring sides of H, each at distance 1. The vertex of H is 2/√3 from that centre, and (2/√3) × sin 60° = 1. The inner circles are closer to O and cannot cross H.\nStep 4: Regular hexagons are all similar, so the area ratio is the square of the apothem ratio: [H]/[K] = ((2√3 + 1)/(2√3))² = (13 + 4√3)/12.\nStep 5: gcd(13, 4, 12) = 1, so a = 13, b = 4, c = 12 and a + b + c = 29.\nCheck: a regular hexagon with apothem p has area 2√3 p². So [H] = 2√3(13 + 4√3) = 24 + 26√3 ≈ 69.03 and [K] = 24√3 ≈ 41.57. The ratio is about 1.6606, matching (13 + 6.928)/12 ≈ 1.6607."
      },
      "zh-Hans": {
        "prompt": "把19个半径为1的圆按如下方式摆放：它们的圆心恰好是以点 O 为中心、边长为4的正六边形 K 内部及边界上，间距为2的正三角形格点的全部点。因此 K 的每条边上有3个圆心，同一条边上相邻的圆彼此相切。正六边形 H 的每条边都与 K 的对应边平行，并与圆心在 K 的这条边上的三个圆相切，且19个圆都在 H 内。(H 的面积)/(K 的面积) 等于 (a + b√3)/c，其中 a、b、c 为正整数且最大公约数为1。求 a + b + c 的值。",
        "hint": "H 的每条边都在 K 对应边的外侧，距离恰好为1（圆的半径）。两个正六边形相似，所以面积比等于边心距之比的平方。",
        "working": "第1步：K 是边长为4的正六边形，所以它的边心距为 4 × (√3/2) = 2√3。一条边上的3个圆心（两个顶点和中点）间距为2，都在 K 的这条边上。\n第2步：H 的一条边与 K 的对应边平行，并与圆心在 K 这条边上的圆相切，所以它在 K 这条边外侧、距离为1（半径）。因此 H 的边心距为 2√3 + 1。\n第3步：边界检查：圆心在 K 顶点处的圆与 H 的两条相邻边都相切，距离均为1（H 的顶点到该圆心的距离为 2/√3，而 (2/√3) × sin 60° = 1）。内部的圆离 O 更近，不会越出 H。\n第4步：正六边形都相似，所以面积比等于边心距之比的平方：[H]/[K] = ((2√3 + 1)/(2√3))² = (13 + 4√3)/12。\n第5步：13、4、12 的最大公约数为1，所以 a = 13，b = 4，c = 12，a + b + c = 29。\n检验：边心距为 p 的正六边形面积为 2√3 p²，所以 [H] = 2√3(13 + 4√3) = 24 + 26√3 ≈ 69.03，[K] = 24√3 ≈ 41.57，比值约为 1.6606，与 (13 + 6.928)/12 ≈ 1.6607 吻合。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "special-right-triangle",
      "altitude",
      "median-geometry"
    ],
    "answer": "21",
    "version": {
      "ko": {
        "prompt": "직각삼각형 ABC에서 ∠C = 90°, ∠B = 60°입니다. M은 변 AC의 중점이고, H는 꼭짓점 C에서 빗변 AB에 내린 수선의 발입니다. 선분 BM과 CH가 만나는 점을 P라 합니다. 삼각형 BPH의 넓이는 삼각형 ABC 넓이의 m/n배이고 m, n은 서로소인 양의 정수일 때, m + n의 값을 구하시오.",
        "hint": "BC = 1로 두고 C를 원점에 놓은 좌표를 잡으세요. 30°-60°-90° 삼각형이므로 AC = √3입니다. P의 좌표를 구한 뒤, 삼각형 BPH가 H에서 직각임을 이용하세요.",
        "working": "1단계: C = (0, 0), B = (1, 0), A = (0, √3)로 놓습니다. tan B = AC/BC = √3이므로 ∠B = 60°가 맞습니다.\n2단계: 직선 AB는 y = √3(1 − x)이고 기울기가 −√3이므로, 이에 수직인 CH는 y = x/√3입니다. 두 식을 연립하면 x/√3 = √3(1 − x), 즉 x = 3(1 − x)이므로 x = 3/4이고 H = (3/4, √3/4)입니다.\n3단계: M = (0, √3/2)이므로 직선 BM은 y = (√3/2)(1 − x)입니다. CH와 연립하면 x/√3 = (√3/2)(1 − x), 즉 x = (3/2)(1 − x)이므로 x = 3/5이고 P = (3/5, √3/5)입니다.\n4단계: P의 x좌표 3/5가 0과 3/4 사이에 있으므로 P는 선분 CH 위에 있습니다. CH = √3/2, CP = √(9/25 + 3/25) = 2√3/5이므로 PH = CH − CP = √3/10입니다. 또 BH = BC cos 60° = 1/2이고 CH ⊥ AB이므로 삼각형 BPH는 H에서 직각입니다. 넓이는 (1/2)(1/2)(√3/10) = √3/40입니다.\n5단계: 삼각형 ABC의 넓이는 (1/2)(1)(√3) = √3/2이므로 넓이의 비는 (√3/40)/(√3/2) = 1/20입니다. m = 1, n = 20이므로 m + n = 21입니다.\n검산: 행렬식으로 B, P, H의 넓이를 구하면 B에서의 벡터 (−2/5, √3/5), (−1/4, √3/4)의 외적 절댓값은 √3/20이고, 절반은 √3/40으로 4단계와 일치합니다. 삼각형의 크기를 바꿔도 넓이의 비는 변하지 않으므로 BC = 1로 둔 것은 일반성을 잃지 않습니다."
      },
      "en": {
        "prompt": "In right triangle ABC, ∠C = 90° and ∠B = 60°. Let M be the midpoint of side AC, and let H be the foot of the altitude from C to the hypotenuse AB. Segments BM and CH meet at P. The area of triangle BPH is m/n times the area of triangle ABC, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Take BC = 1 and place C at the origin, so AC = √3 in this 30°-60°-90° triangle. Find the coordinates of P, then use that triangle BPH has a right angle at H.",
        "working": "Step 1: Set C = (0, 0), B = (1, 0), A = (0, √3). Since tan B = AC/BC = √3, we do have ∠B = 60°.\nStep 2: Line AB is y = √3(1 − x) with slope −√3, so the perpendicular CH is y = x/√3. Solving x/√3 = √3(1 − x) gives x = 3(1 − x), so x = 3/4 and H = (3/4, √3/4).\nStep 3: M = (0, √3/2), so line BM is y = (√3/2)(1 − x). With CH: x/√3 = (√3/2)(1 − x) gives x = (3/2)(1 − x), so x = 3/5 and P = (3/5, √3/5).\nStep 4: Since 3/5 lies between 0 and 3/4, P is on segment CH. CH = √3/2 and CP = √(9/25 + 3/25) = 2√3/5, so PH = CH − CP = √3/10. Also BH = BC cos 60° = 1/2, and CH ⊥ AB, so triangle BPH has a right angle at H. Its area is (1/2)(1/2)(√3/10) = √3/40.\nStep 5: Triangle ABC has area (1/2)(1)(√3) = √3/2, so the ratio is (√3/40)/(√3/2) = 1/20. Thus m = 1, n = 20 and m + n = 21.\nCheck: using a determinant, the vectors from B are (−2/5, √3/5) and (−1/4, √3/4), whose cross product has absolute value √3/20. Half of that is √3/40, matching Step 4. An area ratio does not change under scaling, so taking BC = 1 loses no generality."
      },
      "zh-Hans": {
        "prompt": "在直角三角形 ABC 中，∠C = 90°，∠B = 60°。M 是边 AC 的中点，H 是从顶点 C 向斜边 AB 所作垂线的垂足。线段 BM 与 CH 相交于点 P。三角形 BPH 的面积是三角形 ABC 面积的 m/n 倍，其中 m、n 为互质的正整数。求 m + n 的值。",
        "hint": "取 BC = 1，把 C 放在原点，则在这个30°-60°-90°三角形中 AC = √3。先求出 P 的坐标，再利用三角形 BPH 在 H 处是直角这一点。",
        "working": "第1步：设 C = (0, 0)，B = (1, 0)，A = (0, √3)。因为 tan B = AC/BC = √3，所以确实有 ∠B = 60°。\n第2步：直线 AB 为 y = √3(1 − x)，斜率为 −√3，所以与之垂直的 CH 为 y = x/√3。联立 x/√3 = √3(1 − x)，得 x = 3(1 − x)，所以 x = 3/4，H = (3/4, √3/4)。\n第3步：M = (0, √3/2)，所以直线 BM 为 y = (√3/2)(1 − x)。与 CH 联立：x/√3 = (√3/2)(1 − x)，得 x = (3/2)(1 − x)，所以 x = 3/5，P = (3/5, √3/5)。\n第4步：因为 3/5 在 0 与 3/4 之间，所以 P 在线段 CH 上。CH = √3/2，CP = √(9/25 + 3/25) = 2√3/5，所以 PH = CH − CP = √3/10。又 BH = BC cos 60° = 1/2，且 CH ⊥ AB，所以三角形 BPH 在 H 处为直角，面积为 (1/2)(1/2)(√3/10) = √3/40。\n第5步：三角形 ABC 的面积为 (1/2)(1)(√3) = √3/2，所以面积之比为 (√3/40)/(√3/2) = 1/20。于是 m = 1，n = 20，m + n = 21。\n检验：用行列式，从 B 出发的两个向量为 (−2/5, √3/5) 和 (−1/4, √3/4)，叉积的绝对值为 √3/20，取一半得 √3/40，与第4步一致。面积比在放缩下不变，所以取 BC = 1 不失一般性。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "basic-probability",
      "conditional-probability"
    ],
    "answer": "118",
    "version": {
      "ko": {
        "prompt": "키가 모두 다른 학생 15명을 무작위로 3명씩 5개 모둠으로 나눕니다. 모든 나누는 방법은 같은 확률로 일어나고, 각 모둠의 모둠장은 그 모둠에서 키가 가장 큰 학생입니다. 키가 가장 큰 학생 4명이 모두 모둠장이 될 확률을 기약분수 m/n으로 나타낼 때, m + n의 값을 구하시오.",
        "hint": "키 큰 4명 중 두 명이 같은 모둠에 있으면 그 둘 중 한 명만 모둠장이 될 수 있습니다. 그러면 4명이 모두 모둠장이 되려면 어떤 조건이 필요한지 생각하고, 한 명씩 차례로 자리를 정한다고 보세요.",
        "working": "1단계: 키 큰 순서대로 학생을 S1, S2, S3, S4라 합니다. S1~S4 중 두 명이 같은 모둠이면 그 모둠의 모둠장은 한 명뿐이므로 4명이 모두 모둠장일 수 없습니다. 반대로 4명이 서로 다른 모둠에 있으면, 각자 자기 모둠에서 (자기보다 큰 학생이 없으므로) 가장 크니 모두 모둠장입니다. 따라서 구하는 사건은 '4명이 서로 다른 모둠에 있다'와 같습니다.\n2단계: S1의 자리를 정하면 S1의 모둠에 빈자리가 2개 남고 전체 빈자리는 14개입니다. S2가 S1과 다른 모둠이 되려면 나머지 12자리 중 하나여야 하므로 확률은 12/14입니다.\n3단계: 이제 S1, S2가 서로 다른 모둠에 하나씩 있고, 전체 빈자리는 13개이며 이 중 두 모둠의 빈자리가 4개입니다. S3이 다른 모둠에 들어갈 확률은 9/13입니다.\n4단계: S1, S2, S3이 서로 다른 3개 모둠에 있으면 전체 빈자리는 12개이고 이 중 세 모둠의 빈자리가 6개입니다. S4가 나머지 두 모둠 중 한 곳에 들어갈 확률은 6/12 = 1/2입니다.\n5단계: 곱하면 (12/14)(9/13)(1/2) = 108/364 = 27/91입니다. 27 = 3³이고 91 = 7 × 13이므로 기약분수이며 m + n = 27 + 91 = 118입니다.\n검산: 경계 확인으로 4명이 서로 다른 모둠에 들어가려면 모둠 수가 4 이상이어야 하는데 5개이므로 가능합니다. 또 각 단계의 '빈자리' 수는 14, 13, 12로 한 개씩 줄어들어 일관됩니다."
      },
      "en": {
        "prompt": "Fifteen students, all of different heights, are randomly divided into 5 teams of 3, with all divisions equally likely. Each team's captain is the tallest student on that team. The probability that the four tallest students are all captains equals m/n in lowest terms. Find m + n.",
        "hint": "If two of the four tallest share a team, only one of them can be captain. Work out exactly what must be true for all four to be captains, then place the students one at a time.",
        "working": "Step 1: Call the four tallest students S1, S2, S3, S4 in order of height. If two of them share a team, that team has only one captain, so they cannot all be captains. Conversely, if all four are on different teams, each is the tallest on his or her team (nobody taller is on it), so all four are captains. So the event is exactly 'the four are on four different teams'.\nStep 2: Place S1. His team then has 2 open spots out of 14 remaining spots in total. S2 avoids S1's team if she takes one of the other 12 spots, so the probability is 12/14.\nStep 3: Now S1 and S2 are on different teams, with 13 open spots in total, 4 of them on those two teams. S3 lands on a different team with probability 9/13.\nStep 4: With S1, S2, S3 on three different teams, there are 12 open spots, 6 of them on those three teams. S4 lands on one of the other two teams with probability 6/12 = 1/2.\nStep 5: The product is (12/14)(9/13)(1/2) = 108/364 = 27/91. Since 27 = 3³ and 91 = 7 × 13, this is in lowest terms, and m + n = 27 + 91 = 118.\nCheck: four different teams are possible because there are 5 teams (at least 4 are needed). The open-spot counts 14, 13, 12 drop by one each step, so the bookkeeping is consistent."
      },
      "zh-Hans": {
        "prompt": "15名身高各不相同的学生被随机分成5个3人小组，所有分法的可能性相同。每组的组长是该组中最高的学生。最高的4名学生全部担任组长的概率化为最简分数 m/n，求 m + n 的值。",
        "hint": "如果最高的4人中有两人同组，则这两人中只有一人能当组长。先想清楚4人都当组长需要满足什么条件，再把学生一个一个地安排进去。",
        "working": "第1步：把最高的4名学生按身高从高到低记为 S1、S2、S3、S4。若其中两人同组，则该组只有一名组长，4人不可能都是组长。反过来，若4人分在不同的组，则每人所在组中没有比自己更高的人，所以4人都是组长。因此所求事件恰为“4人分在4个不同的组”。\n第2步：先安排 S1，其所在组还剩2个空位，所有空位共14个。S2 要避开 S1 的组，只能占其余12个空位之一，概率为 12/14。\n第3步：此时 S1、S2 在不同的组，剩余空位共13个，其中这两组的空位有4个。S3 进入另一个组的概率为 9/13。\n第4步：S1、S2、S3 在三个不同的组后，剩余空位共12个，其中这三组的空位有6个。S4 进入其余两组之一的概率为 6/12 = 1/2。\n第5步：相乘得 (12/14)(9/13)(1/2) = 108/364 = 27/91。因为 27 = 3³，91 = 7 × 13，所以已是最简分数，m + n = 27 + 91 = 118。\n检验：共有5个组，至少需要4个组才能容纳4名组长，所以事件可能发生。各步的剩余空位数 14、13、12 逐步减少1，计数前后一致。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "partial-fractions",
      "telescoping"
    ],
    "answer": "43",
    "version": {
      "ko": {
        "prompt": "무한급수 1/(1·2·4) + 1/(2·3·5) + 1/(3·4·6) + ⋯ 의 일반항은 n = 1, 2, 3, …에 대해 1/(n(n + 1)(n + 3))입니다. 이 급수의 합을 기약분수 m/n으로 나타낼 때, m + n의 값을 구하시오. (분수의 분모 n은 일반항의 번호 n과 무관한 기호입니다.)",
        "hint": "일반항을 A/n + B/(n + 1) + C/(n + 3) 꼴로 분해하세요. 세 계수의 합이 0이 되므로, 부분합에서 대부분의 항이 서로 소거되고 처음 몇 개의 항만 남습니다.",
        "working": "1단계: 1/(n(n + 1)(n + 3)) = A/n + B/(n + 1) + C/(n + 3)로 놓고 각 근에서 계수를 구합니다. A = 1/((1)(3)) = 1/3, B = 1/((−1)(2)) = −1/2, C = 1/((−3)(−2)) = 1/6입니다. A + B + C = 1/3 − 1/2 + 1/6 = 0입니다.\n2단계: 부분합 S_N = Σ_{n=1}^{N}으로 쓰고 H_k = 1 + 1/2 + ⋯ + 1/k라 하면, Σ1/n = H_N, Σ1/(n + 1) = H_{N+1} − 1, Σ1/(n + 3) = H_{N+3} − 1 − 1/2 − 1/3입니다.\n3단계: 대입하면 S_N = (1/3)H_N − (1/2)(H_{N+1} − 1) + (1/6)(H_{N+3} − 11/6)입니다. N이 커질 때 H_{N+1} − H_N, H_{N+3} − H_N은 모두 0으로 가므로, 계수의 합이 0이라는 점에서 조화급수 부분은 사라집니다.\n4단계: 따라서 합은 극한 S = 1/2 − (1/6)(11/6) = 1/2 − 11/36 = 18/36 − 11/36 = 7/36입니다.\n5단계: 7과 36은 서로소이므로 m = 7, n = 36이고 m + n = 43입니다.\n검산: 처음 10개 항의 합은 약 0.1909이고, 그 이후의 꼬리는 약 0.0036이므로 합은 약 0.1945입니다. 7/36 ≈ 0.19444로 일치합니다. (경계 확인: 급수는 항이 1/n³ 정도로 줄어들어 수렴하므로 부분합으로 분해해도 됩니다.)"
      },
      "en": {
        "prompt": "The infinite series 1/(1·2·4) + 1/(2·3·5) + 1/(3·4·6) + ⋯ has general term 1/(n(n + 1)(n + 3)) for n = 1, 2, 3, …. Its sum equals m/n in lowest terms (here the denominator n is a different symbol from the term index). Find m + n.",
        "hint": "Split the general term as A/n + B/(n + 1) + C/(n + 3). The three coefficients add to 0, so in the partial sums almost everything cancels and only the first few terms survive.",
        "working": "Step 1: Write 1/(n(n + 1)(n + 3)) = A/n + B/(n + 1) + C/(n + 3) and find each coefficient at its root: A = 1/((1)(3)) = 1/3, B = 1/((−1)(2)) = −1/2, C = 1/((−3)(−2)) = 1/6. Then A + B + C = 1/3 − 1/2 + 1/6 = 0.\nStep 2: Let S_N be the sum of the first N terms and H_k = 1 + 1/2 + ⋯ + 1/k. Then Σ1/n = H_N, Σ1/(n + 1) = H_{N+1} − 1, and Σ1/(n + 3) = H_{N+3} − 1 − 1/2 − 1/3.\nStep 3: Substituting, S_N = (1/3)H_N − (1/2)(H_{N+1} − 1) + (1/6)(H_{N+3} − 11/6). As N grows, H_{N+1} − H_N and H_{N+3} − H_N both tend to 0, and because the coefficients sum to 0 the harmonic parts cancel out.\nStep 4: The sum is therefore S = 1/2 − (1/6)(11/6) = 1/2 − 11/36 = 18/36 − 11/36 = 7/36.\nStep 5: 7 and 36 are coprime, so m = 7, n = 36 and m + n = 43.\nCheck: the first 10 terms add to about 0.1909 and the tail is about 0.0036, giving about 0.1945, which matches 7/36 ≈ 0.19444. (Edge check: the terms behave like 1/n³, so the series converges and splitting into partial sums is legitimate.)"
      },
      "zh-Hans": {
        "prompt": "无穷级数 1/(1·2·4) + 1/(2·3·5) + 1/(3·4·6) + ⋯ 的通项为 1/(n(n + 1)(n + 3))，n = 1, 2, 3, …。它的和化为最简分数 m/n（这里分母 n 与通项序号 n 是不同的符号），求 m + n 的值。",
        "hint": "把通项拆成 A/n + B/(n + 1) + C/(n + 3)。三个系数之和为0，所以在部分和中绝大部分项相互抵消，只剩开头的几项。",
        "working": "第1步：设 1/(n(n + 1)(n + 3)) = A/n + B/(n + 1) + C/(n + 3)，在各自的根处求系数：A = 1/((1)(3)) = 1/3，B = 1/((−1)(2)) = −1/2，C = 1/((−3)(−2)) = 1/6。于是 A + B + C = 1/3 − 1/2 + 1/6 = 0。\n第2步：记 S_N 为前 N 项之和，H_k = 1 + 1/2 + ⋯ + 1/k。则 Σ1/n = H_N，Σ1/(n + 1) = H_{N+1} − 1，Σ1/(n + 3) = H_{N+3} − 1 − 1/2 − 1/3。\n第3步：代入得 S_N = (1/3)H_N − (1/2)(H_{N+1} − 1) + (1/6)(H_{N+3} − 11/6)。当 N 增大时，H_{N+1} − H_N 与 H_{N+3} − H_N 都趋于0，又因为系数之和为0，调和级数的部分全部消去。\n第4步：因此和为 S = 1/2 − (1/6)(11/6) = 1/2 − 11/36 = 18/36 − 11/36 = 7/36。\n第5步：7 与 36 互质，所以 m = 7，n = 36，m + n = 43。\n检验：前10项之和约为 0.1909，其后的尾部约为 0.0036，合计约 0.1945，与 7/36 ≈ 0.19444 吻合。（边界检查：通项约为 1/n³ 量级，级数收敛，所以可以按部分和拆分。）"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "graph-theory",
      "complementary-counting",
      "casework"
    ],
    "answer": "60",
    "version": {
      "ko": {
        "prompt": "원형 복도를 따라 6개의 방이 차례로 이어져 있고, 마지막 방은 첫 번째 방과도 맞닿아 있습니다. 각 방을 빨강, 파랑, 노랑 중 한 가지 색으로 칠하되, 서로 맞닿은 두 방은 반드시 다른 색이어야 하고 세 가지 색이 모두 한 번 이상 쓰여야 합니다. 방은 서로 구별된다고 할 때, 가능한 칠하는 방법의 수를 구하시오.",
        "hint": "먼저 세 색을 모두 쓴다는 조건을 잠시 잊고 이웃한 방이 다르게 되는 칠하기 전체를 센 다음, 색이 두 가지뿐인 경우를 빼 보세요.",
        "working": "1단계: 방을 차례로 R1, R2, …, R6이라 하고 R6은 R1과도 이웃합니다. R1의 색을 먼저 정하면 3가지입니다.\n2단계: R1~Rn까지 칠했을 때 Rn이 R1과 같은 색인 경우의 수를 s_n, 다른 색인 경우의 수를 d_n이라 합시다. s_1=1, d_1=0이고, 새 방은 바로 앞 방과 달라야 하므로 s_(n+1)=d_n, d_(n+1)=2·s_n+d_n 입니다. (앞 방이 R1과 같으면 새 방은 두 색 모두 R1과 다르고, 앞 방이 R1과 다르면 새 방은 R1의 색 또는 남은 한 색 중 하나입니다.)\n3단계: 표를 만들면 (s,d)는 n=1: (1,0), n=2: (0,2), n=3: (2,2), n=4: (2,6), n=5: (6,10), n=6: (10,22) 입니다. R6이 R1과도 달라야 하므로 R1의 색 하나당 d_6=22가지이고, 이웃한 방이 모두 다른 칠하기는 3×22=66가지입니다.\n4단계: 이 중 색이 두 가지뿐인 경우를 뺍니다. 한 가지 색만 쓰면 이웃한 방이 같아지므로 불가능합니다. 두 가지 색을 쓰는 경우 색 쌍을 고르는 방법이 3가지이고, 이웃한 방이 다르려면 두 색이 번갈아 나와야 하므로 R1에 어느 색을 놓느냐로 2가지, 합 3×2=6가지입니다.\n5단계: 따라서 66−6=60입니다.\n검산: 원형으로 6개를 3색으로 이웃이 다르게 칠하는 수는 2^6+2=66으로 공식과도 일치하고, 세 색을 모두 쓰는 경우의 수는 60입니다."
      },
      "en": {
        "prompt": "Six rooms are arranged in order along a circular corridor, and the last room also touches the first. Each room is painted red, blue, or yellow so that any two rooms that touch have different colours and all three colours are used at least once. The rooms are distinguishable. How many ways are there to paint them?",
        "hint": "Temporarily ignore the condition that all three colours appear, count every painting where touching rooms differ, then subtract the paintings that use only two colours.",
        "working": "Step 1: Call the rooms R1, R2, …, R6, with R6 also touching R1. Choose R1's colour first: 3 ways.\nStep 2: After painting R1 through Rn, let s_n be the number of ways in which Rn has the same colour as R1 and d_n the number in which it differs. Then s_1=1, d_1=0. Each new room must differ from the one before, so s_(n+1)=d_n and d_(n+1)=2·s_n+d_n. (If the previous room matches R1, both allowed colours differ from R1; if it differs from R1, the new room is either R1's colour or the one remaining colour.)\nStep 3: The pairs (s,d) are n=1: (1,0), n=2: (0,2), n=3: (2,2), n=4: (2,6), n=5: (6,10), n=6: (10,22). Since R6 also touches R1, R6 must differ from R1, giving d_6=22 for each colour of R1. So paintings with touching rooms different number 3×22=66.\nStep 4: Subtract the paintings using only two colours. One colour alone is impossible because neighbours would match. For two colours there are 3 ways to choose the pair, and the colours must alternate around the ring, so 2 ways to decide which colour R1 gets: 3×2=6.\nStep 5: The answer is 66−6=60.\nCheck: the number of proper 3-colourings of a 6-cycle is 2^6+2=66, matching the formula, so the count with all three colours is 60."
      },
      "zh-Hans": {
        "prompt": "六个房间沿一条环形走廊依次排列，最后一个房间也与第一个房间相邻。每个房间涂成红、蓝、黄三种颜色之一，要求相邻的两个房间颜色不同，并且三种颜色都至少用到一次。房间彼此可以区分。共有多少种涂法？",
        "hint": "先暂时不管“三种颜色都要用到”这个条件，数出所有相邻房间颜色不同的涂法，再减去只用了两种颜色的涂法。",
        "working": "第1步：把房间依次记为 R1, R2, …, R6，其中 R6 也与 R1 相邻。先决定 R1 的颜色，有 3 种。\n第2步：涂完 R1 到 Rn 后，记 Rn 与 R1 同色的方法数为 s_n，异色的方法数为 d_n。则 s_1=1，d_1=0。新房间必须与前一个房间不同色，所以 s_(n+1)=d_n，d_(n+1)=2·s_n+d_n。（若前一个房间与 R1 同色，则新房间的两种可选颜色都与 R1 不同；若前一个房间与 R1 异色，则新房间可以取 R1 的颜色，或取剩下的那种颜色。）\n第3步：(s,d) 依次为 n=1：(1,0)，n=2：(0,2)，n=3：(2,2)，n=4：(2,6)，n=5：(6,10)，n=6：(10,22)。因为 R6 也与 R1 相邻，必须异色，所以 R1 每取一种颜色对应 d_6=22 种，相邻房间都不同色的涂法共 3×22=66 种。\n第4步：减去只用两种颜色的涂法。只用一种颜色不可能（相邻会同色）。用两种颜色时，选颜色组合有 3 种，且两种颜色必须沿环交替出现，只需决定 R1 取哪种颜色，有 2 种，共 3×2=6 种。\n第5步：答案为 66−6=60。\n检验：6 个顶点的环用 3 种颜色做相邻不同的染色，数目为 2^6+2=66，与公式一致，因此三种颜色都用到的涂法为 60 种。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "mean",
      "summation",
      "bounding-to-limit-cases"
    ],
    "answer": "125",
    "version": {
      "ko": {
        "prompt": "양의 정수로 이루어진 순감소 수열 a_1 > a_2 > … > a_n 이 있습니다. 2 이상 n 이하의 모든 정수 k에 대해, 처음 k개 항의 평균이 500 − 2k 입니다. 가능한 n의 최댓값을 구하시오.",
        "hint": "평균에 k를 곱해 처음 k개 항의 합 S_k를 만든 뒤, 이웃한 합의 차로 일반항을 구하고 항이 양수여야 한다는 조건으로 n의 상한을 잡으세요. 그 상한이 실제로 가능한지도 첫 두 항을 직접 골라 확인해야 합니다.",
        "working": "1단계: 처음 k개 항의 합은 S_k = k(500 − 2k) (2 ≤ k ≤ n) 입니다. 특히 a_1 + a_2 = S_2 = 992 입니다.\n2단계: k ≥ 3 이면 a_k = S_k − S_(k−1) = 500 − (2k² − 2(k−1)²) = 500 − (4k − 2) = 502 − 4k 입니다. 따라서 a_3 = 490, a_4 = 486, … 처럼 4씩 줄어듭니다.\n3단계: 모든 항이 양수여야 하므로 502 − 4k ≥ 1, 즉 k ≤ 125.25 이고 k ≤ 125 입니다. a_126 = −2 < 0 이므로 n ≤ 125 입니다.\n4단계: n = 125가 실제로 가능한지 봅니다. a_1 + a_2 = 992 이고 a_1 > a_2 > a_3 = 490 이어야 합니다. a_1 = 497, a_2 = 495 로 잡으면 합이 992이고 497 > 495 > 490 입니다. 이후 항은 490, 486, …, 2 로 순감소하는 양의 정수입니다.\n5단계: 검산으로 S_125 = 125 × 250 = 31250 이어야 합니다. a_3부터 a_125까지는 123개 항의 등차수열로 합이 123 × (490 + 2)/2 = 30258 이고, 여기에 992를 더하면 31250 입니다. 같은 방식으로 2 ≤ k ≤ 125 모두 성립합니다.\n따라서 최댓값은 125입니다."
      },
      "en": {
        "prompt": "A strictly decreasing sequence of positive integers a_1 > a_2 > … > a_n has the property that for every integer k with 2 ≤ k ≤ n, the mean of its first k terms is 500 − 2k. Find the greatest possible value of n.",
        "hint": "Multiply each mean by k to get the partial sum S_k, find the general term from consecutive partial sums, and use positivity to bound n. Then check that the bound is actually reached by choosing the first two terms explicitly.",
        "working": "Step 1: The sum of the first k terms is S_k = k(500 − 2k) for 2 ≤ k ≤ n. In particular a_1 + a_2 = S_2 = 992.\nStep 2: For k ≥ 3, a_k = S_k − S_(k−1) = 500 − (2k² − 2(k−1)²) = 500 − (4k − 2) = 502 − 4k. So a_3 = 490, a_4 = 486, and so on, dropping by 4 each time.\nStep 3: Every term must be positive, so 502 − 4k ≥ 1, giving k ≤ 125.25, so k ≤ 125. Since a_126 = −2 < 0, we need n ≤ 125.\nStep 4: Check that n = 125 can occur. We need a_1 + a_2 = 992 and a_1 > a_2 > a_3 = 490. Take a_1 = 497 and a_2 = 495: the sum is 992 and 497 > 495 > 490. The later terms 490, 486, …, 2 are strictly decreasing positive integers.\nStep 5: Check: S_125 should be 125 × 250 = 31250. The terms a_3 through a_125 form 123 terms of an arithmetic progression with sum 123 × (490 + 2)/2 = 30258, and 30258 + 992 = 31250. The same reasoning confirms every k from 2 to 125.\nThe greatest possible n is 125."
      },
      "zh-Hans": {
        "prompt": "由正整数组成的严格递减数列 a_1 > a_2 > … > a_n 满足：对每个满足 2 ≤ k ≤ n 的整数 k，前 k 项的平均数都等于 500 − 2k。求 n 的最大可能值。",
        "hint": "把平均数乘以 k 得到前 k 项和 S_k，用相邻两个和的差求通项，再由各项为正整数给出 n 的上界；最后还要通过具体选取前两项来验证这个上界确实能取到。",
        "working": "第1步：前 k 项之和为 S_k = k(500 − 2k)（2 ≤ k ≤ n）。特别地，a_1 + a_2 = S_2 = 992。\n第2步：当 k ≥ 3 时，a_k = S_k − S_(k−1) = 500 − (2k² − 2(k−1)²) = 500 − (4k − 2) = 502 − 4k。所以 a_3 = 490，a_4 = 486，依此类推，每项减少 4。\n第3步：每一项都必须为正，故 502 − 4k ≥ 1，即 k ≤ 125.25，所以 k ≤ 125。由于 a_126 = −2 < 0，必须有 n ≤ 125。\n第4步：验证 n = 125 可以取到。需要 a_1 + a_2 = 992 且 a_1 > a_2 > a_3 = 490。取 a_1 = 497，a_2 = 495，则和为 992，且 497 > 495 > 490。之后各项 490, 486, …, 2 是严格递减的正整数。\n第5步：检验：S_125 应等于 125 × 250 = 31250。a_3 到 a_125 共 123 项，构成等差数列，和为 123 × (490 + 2)/2 = 30258，再加上 992 得 31250。同理对 2 到 125 的每个 k 都成立。\n因此 n 的最大值为 125。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "floor-and-ceiling-functions",
      "sum-of-first-n-squares"
    ],
    "answer": "825",
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대하여 ⌈√n⌉ 은 √n 이상인 가장 작은 정수입니다. 합 ⌈√1⌉ + ⌈√2⌉ + ⌈√3⌉ + … + ⌈√110⌉ 의 값을 구하시오.",
        "hint": "⌈√n⌉ 의 값이 같은 n들을 묶어 보세요. ⌈√n⌉ = m 이 되는 n의 범위는 (m−1)² 바로 다음 수부터 m² 까지입니다.",
        "working": "1단계: ⌈√n⌉ = m 은 (m−1)² < n ≤ m² 과 같습니다. 즉 n이 (m−1)²+1 부터 m² 까지일 때이고, 이 묶음에는 m² − (m−1)² = 2m − 1 개의 항이 있습니다. (m=1이면 n=1 하나뿐입니다.)\n2단계: m = 1, 2, …, 10 의 묶음이 n = 1 부터 100 까지를 정확히 채웁니다. 이 부분의 합은 Σ m(2m−1) = 2Σm² − Σm 입니다.\n3단계: 처음 10개 자연수의 제곱의 합은 10·11·21/6 = 385, 합은 55 이므로 2·385 − 55 = 715 입니다.\n4단계: 남은 n = 101, …, 110 은 100 < n < 121 이므로 10 < √n < 11, 따라서 올림값이 모두 11입니다. 10개 항이므로 110을 더합니다.\n5단계: 전체 합은 715 + 110 = 825 입니다.\n검산: 같은 방식으로 n=1~4의 합을 구하면 1 + 6 = 7 이고 직접 1+2+2+2 = 7 로 일치합니다. 완전제곱수 n = m² 에서 올림값이 정확히 m 이라는 점도 경계에서 확인했습니다."
      },
      "en": {
        "prompt": "For a positive integer n, ⌈√n⌉ denotes the least integer that is at least √n. Find the value of ⌈√1⌉ + ⌈√2⌉ + ⌈√3⌉ + … + ⌈√110⌉.",
        "hint": "Group the values of n that give the same ceiling. ⌈√n⌉ = m exactly when n runs from just after (m−1)² up to m².",
        "working": "Step 1: ⌈√n⌉ = m is equivalent to (m−1)² < n ≤ m². So n runs from (m−1)²+1 to m², and this block has m² − (m−1)² = 2m − 1 terms. (For m=1 the block is just n=1.)\nStep 2: The blocks m = 1, 2, …, 10 fill n = 1 through 100 exactly. Their total is Σ m(2m−1) = 2Σm² − Σm.\nStep 3: The sum of the first ten squares is 10·11·21/6 = 385 and the sum of the first ten integers is 55, so the total is 2·385 − 55 = 715.\nStep 4: The remaining n = 101, …, 110 satisfy 100 < n < 121, so 10 < √n < 11 and every ceiling is 11. There are 10 such terms, contributing 110.\nStep 5: The full sum is 715 + 110 = 825.\nCheck: applying the block rule to n = 1 to 4 gives 1 + 6 = 7, and directly 1+2+2+2 = 7. Perfect squares n = m² give exactly m, so the block endpoints are correct."
      },
      "zh-Hans": {
        "prompt": "对正整数 n，⌈√n⌉ 表示不小于 √n 的最小整数。求 ⌈√1⌉ + ⌈√2⌉ + ⌈√3⌉ + … + ⌈√110⌉ 的值。",
        "hint": "把使 ⌈√n⌉ 取值相同的 n 分成一组。⌈√n⌉ = m 恰好当 n 从 (m−1)² 的下一个数取到 m² 时成立。",
        "working": "第1步：⌈√n⌉ = m 等价于 (m−1)² < n ≤ m²。也就是 n 取 (m−1)²+1 到 m²，这一组共有 m² − (m−1)² = 2m − 1 项。（m=1 时这一组只有 n=1。）\n第2步：m = 1, 2, …, 10 的各组恰好覆盖 n = 1 到 100。这部分的和为 Σ m(2m−1) = 2Σm² − Σm。\n第3步：前 10 个正整数的平方和为 10·11·21/6 = 385，前 10 个正整数的和为 55，所以这部分为 2·385 − 55 = 715。\n第4步：剩下的 n = 101, …, 110 满足 100 < n < 121，所以 10 < √n < 11，上取整都等于 11。共 10 项，贡献 110。\n第5步：总和为 715 + 110 = 825。\n检验：对 n = 1 到 4 用分组公式得 1 + 6 = 7，直接计算 1+2+2+2 = 7，一致。完全平方数 n = m² 时上取整恰为 m，说明各组的端点划分正确。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "power-scaling-of-length-area-and-volume",
      "volume",
      "similarity"
    ],
    "answer": "146",
    "version": {
      "ko": {
        "prompt": "물통이 밑면 반지름 4, 윗면 반지름 10인 원뿔대 모양(축이 수직인 직원뿔대, 좁은 면이 바닥)으로 놓여 있습니다. 빈 통에 수도꼭지로 일정한 속도로 물을 채웠더니, 수면이 반지름 7인 원이 되는 순간까지 정확히 62분이 걸렸습니다. 같은 속도로 계속 채울 때, 물이 넘치기 시작할 때까지 앞으로 몇 분이 더 걸립니까?",
        "hint": "원뿔대의 옆면을 아래로 연장해 꼭짓점까지 만들면 바닥, 수면, 윗면은 서로 닮은 원뿔의 밑면이 됩니다. 반지름의 비가 4 : 7 : 10 이므로 부피의 비는 세제곱의 비입니다.",
        "working": "1단계: 원뿔대의 옆면을 아래로 연장하면 꼭짓점에서 만나는 큰 원뿔이 됩니다. 꼭짓점에서 바닥, 수면, 윗면까지로 만들어지는 세 원뿔은 서로 닮았고 밑면 반지름은 4, 7, 10 입니다. (반지름은 높이에 비례하여 일정하게 변하므로, 수면 반지름 7은 반지름이 4와 10의 한가운데인 높이입니다.)\n2단계: 닮은 입체의 부피비는 닮음비의 세제곱이므로 세 원뿔의 부피는 4³ : 7³ : 10³ = 64 : 343 : 1000 에 비례합니다.\n3단계: 지금까지 찬 물은 바닥 위쪽에서 수면까지이므로 343 − 64 = 279 단위, 앞으로 채울 부분은 1000 − 343 = 657 단위입니다. (바닥 아래의 작은 원뿔 64는 통에 없는 부분이므로 반드시 빼야 합니다.)\n4단계: 물이 일정한 속도로 들어오므로 시간은 부피에 비례합니다. 279 단위에 62분이 걸렸으므로 657 단위에는 62 × 657/279 분이 걸립니다. 657/279 = 73/31 이므로 62 × 73/31 = 2 × 73 = 146 분입니다.\n5단계: 검산으로 62분당 279단위이므로 1단위당 62/279 = 2/9 분이고, 657 × 2/9 = 146 분입니다.\n따라서 146분입니다."
      },
      "en": {
        "prompt": "A bucket is a right circular frustum with its narrow face (radius 4) at the bottom and its wide face (radius 10) at the top, axis vertical. A tap fills the empty bucket at a constant rate, and it takes exactly 62 minutes for the water surface to become a circle of radius 7. At the same rate, how many more minutes until the bucket starts to overflow?",
        "hint": "Extend the slanted side downwards to the apex. The bottom, the water surface and the rim are then bases of three similar cones with radii in the ratio 4 : 7 : 10, so their volumes are in the ratio of the cubes.",
        "working": "Step 1: Extend the sloping side downwards until it meets at an apex. The cones from the apex to the bottom, the water surface and the rim are similar, with base radii 4, 7 and 10. (The radius changes at a constant rate with height, so radius 7 is exactly where the container's width is between 4 and 10.)\nStep 2: Volumes of similar solids scale with the cube of the similarity ratio, so the three cones have volumes proportional to 4³ : 7³ : 10³ = 64 : 343 : 1000.\nStep 3: The water so far is the part from the bottom to the surface: 343 − 64 = 279 units. The part still to fill is 1000 − 343 = 657 units. (The small cone of volume 64 below the bucket's bottom is not part of the bucket, so it must be subtracted.)\nStep 4: The flow is constant, so time is proportional to volume. 279 units took 62 minutes, so 657 units take 62 × 657/279 minutes. Since 657/279 = 73/31, this is 62 × 73/31 = 2 × 73 = 146 minutes.\nStep 5: Check: 62/279 = 2/9 minute per unit, and 657 × 2/9 = 146 minutes.\nThe answer is 146."
      },
      "zh-Hans": {
        "prompt": "一个水桶是轴线竖直的直圆台形状，窄的一面（半径 4）在底部，宽的一面（半径 10）在顶部。水龙头以恒定速度向空桶注水，水面变成半径为 7 的圆时恰好用了 62 分钟。若保持同样速度继续注水，还需要多少分钟水桶才开始溢出？",
        "hint": "把圆台的斜侧面向下延长到顶点，桶底、水面和桶口就分别是三个相似圆锥的底面，半径之比为 4 : 7 : 10，体积之比等于半径之比的立方。",
        "working": "第1步：把圆台的侧面向下延长，交于一个顶点。从顶点到桶底、水面、桶口的三个圆锥彼此相似，底面半径分别为 4、7、10。（半径随高度均匀变化，所以半径 7 正好对应半径 4 与 10 之间相应的高度。）\n第2步：相似立体的体积比等于相似比的立方，所以三个圆锥的体积之比为 4³ : 7³ : 10³ = 64 : 343 : 1000。\n第3步：已经注入的水是从桶底到水面的部分：343 − 64 = 279 个单位；还需注入的部分为 1000 − 343 = 657 个单位。（桶底下方体积为 64 的小圆锥并不属于水桶，必须减去。）\n第4步：注水速度恒定，时间与体积成正比。279 个单位用了 62 分钟，所以 657 个单位需要 62 × 657/279 分钟。因为 657/279 = 73/31，所以为 62 × 73/31 = 2 × 73 = 146 分钟。\n第5步：检验：每个单位用 62/279 = 2/9 分钟，657 × 2/9 = 146 分钟。\n答案为 146。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "tangent-circles",
      "coordinate-geometry",
      "radical"
    ],
    "answer": "193",
    "version": {
      "ko": {
        "prompt": "반지름이 9인 원과 반지름이 16인 원이 서로 외접하고, 두 원 모두 같은 직선 ℓ 위쪽에서 ℓ에 접합니다. 이 두 원과 직선 ℓ에 모두 접하면서 두 원 사이의 틈새에 놓이는 세 번째 원의 반지름은 서로소인 양의 정수 p, q에 대해 p/q 입니다. p + q 를 구하시오.",
        "hint": "ℓ을 x축으로 잡고 세 원의 중심 좌표를 쓰세요. 외접하는 두 원의 중심 거리는 반지름의 합이므로, 접점 사이의 수평 거리가 반지름의 곱의 제곱근 꼴로 나옵니다.",
        "working": "1단계: ℓ을 x축으로 놓고 반지름 9인 원의 중심을 (0, 9), 반지름 16인 원의 중심을 (d, 16) 이라 합시다. 두 원이 외접하므로 중심 거리는 25이고, d² + (16 − 9)² = 625 에서 d² = 576, d = 24 입니다.\n2단계: 세 번째 원의 반지름을 r, 중심을 (x, r) (0 < x < 24, 틈새) 이라 합시다. 반지름 9인 원과 외접하므로 x² + (9 − r)² = (9 + r)², 즉 x² = 36r 입니다.\n3단계: 반지름 16인 원과 외접하므로 (24 − x)² + (16 − r)² = (16 + r)², 즉 (24 − x)² = 64r 입니다.\n4단계: 틈새에 있으면 x > 0, 24 − x > 0 이므로 x = 6√r, 24 − x = 8√r 입니다. 더하면 24 = 14√r, √r = 12/7, r = 144/49 입니다. (만약 x가 음수인 해를 택하면 24 + 6√r = 8√r 로 r = 144 가 되는데, 이는 두 원 바깥쪽을 감싸는 다른 접원이므로 틈새 조건에 맞지 않습니다.)\n5단계: 144와 49는 서로소이므로 p + q = 144 + 49 = 193 입니다.\n검산: x = 72/7, 24 − x = 96/7 이고 x² = 5184/49 = 36 · 144/49, (24 − x)² = 9216/49 = 64 · 144/49 로 두 조건을 모두 만족합니다."
      },
      "en": {
        "prompt": "A circle of radius 9 and a circle of radius 16 are externally tangent to each other, and both lie above a line ℓ and are tangent to it. A third circle, tangent to both circles and to ℓ, sits in the gap between them. Its radius is p/q for relatively prime positive integers p and q. Find p + q.",
        "hint": "Take ℓ as the x-axis and write the centres in coordinates. For externally tangent circles the distance between centres is the sum of the radii, which makes each horizontal gap equal to a multiple of the square root of the small radius.",
        "working": "Step 1: Put ℓ on the x-axis with the radius-9 circle centred at (0, 9) and the radius-16 circle centred at (d, 16). External tangency gives centre distance 25, so d² + (16 − 9)² = 625, hence d² = 576 and d = 24.\nStep 2: Let the third circle have radius r and centre (x, r) with 0 < x < 24 (it is in the gap). Tangency with the radius-9 circle gives x² + (9 − r)² = (9 + r)², so x² = 36r.\nStep 3: Tangency with the radius-16 circle gives (24 − x)² + (16 − r)² = (16 + r)², so (24 − x)² = 64r.\nStep 4: In the gap both x and 24 − x are positive, so x = 6√r and 24 − x = 8√r. Adding gives 24 = 14√r, so √r = 12/7 and r = 144/49. (The other sign choice, with x negative, gives 24 + 6√r = 8√r and r = 144; that is the larger circle outside the pair, not the one in the gap.)\nStep 5: 144 and 49 are relatively prime, so p + q = 144 + 49 = 193.\nCheck: x = 72/7 and 24 − x = 96/7, with x² = 5184/49 = 36 · 144/49 and (24 − x)² = 9216/49 = 64 · 144/49, so both tangency equations hold."
      },
      "zh-Hans": {
        "prompt": "半径为 9 的圆与半径为 16 的圆外切，且两圆都位于直线 ℓ 的同一侧并与 ℓ 相切。第三个圆与这两个圆以及 ℓ 都相切，并位于两圆之间的空隙中。它的半径为 p/q，其中 p、q 为互质的正整数。求 p + q。",
        "hint": "取 ℓ 为 x 轴，写出各圆圆心的坐标。外切两圆的圆心距等于半径之和，由此可知各段水平距离都是小圆半径平方根的倍数。",
        "working": "第1步：取 ℓ 为 x 轴，半径 9 的圆圆心为 (0, 9)，半径 16 的圆圆心为 (d, 16)。两圆外切，圆心距为 25，所以 d² + (16 − 9)² = 625，得 d² = 576，d = 24。\n第2步：设第三个圆半径为 r，圆心为 (x, r)，其中 0 < x < 24（位于空隙中）。与半径 9 的圆外切，得 x² + (9 − r)² = (9 + r)²，即 x² = 36r。\n第3步：与半径 16 的圆外切，得 (24 − x)² + (16 − r)² = (16 + r)²，即 (24 − x)² = 64r。\n第4步：在空隙中 x 与 24 − x 都为正，所以 x = 6√r，24 − x = 8√r。两式相加得 24 = 14√r，故 √r = 12/7，r = 144/49。（若取 x 为负的另一种符号，则 24 + 6√r = 8√r，得 r = 144，那是在两圆外侧的较大相切圆，不是空隙中的那个。）\n第5步：144 与 49 互质，所以 p + q = 144 + 49 = 193。\n检验：x = 72/7，24 − x = 96/7，x² = 5184/49 = 36 · 144/49，(24 − x)² = 9216/49 = 64 · 144/49，两个相切条件都成立。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "burnsides-lemma",
      "casework"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "팔찌에 구슬 6개가 원 모양으로 꿰어져 있고, 각 구슬은 빨강, 파랑, 초록 중 한 가지 색입니다. 이웃한 두 구슬의 색은 서로 달라야 합니다. 팔찌를 돌리거나 뒤집어서 서로 겹쳐지는 배열은 같은 것으로 봅니다. 서로 다른 팔찌는 모두 몇 가지입니까?",
        "hint": "먼저 이웃한 구슬의 색이 다른 배열(칠하는 방법)의 수를 세고, 정육각형의 12가지 대칭(회전 6개, 뒤집기 6개) 각각에서 변하지 않는 배열이 몇 개인지 센 뒤 번사이드 보조정리로 평균을 구합니다.",
        "working": "1단계: 대칭을 무시하고 이웃한 구슬의 색이 모두 다른 배열을 센다. 길이 6인 원형 배열을 3색으로 칠하는 방법은 (3-1)^6 + (3-1) = 66가지이다.\n2단계: 회전을 살핀다. 0° 회전은 66개가 그대로이다. 60°, 300° 회전에서 변하지 않으려면 모든 구슬이 같은 색이어야 하므로 이웃 조건에 어긋나 0개이다. 120°, 240° 회전은 a, b, a, b, a, b 꼴(a≠b)이어야 하므로 3×2 = 6개씩이다. 180° 회전은 a, b, c, a, b, c 꼴이며 a, b, c가 모두 달라야 하므로 3! = 6개이다. 회전 합계: 66 + 0 + 6 + 6 + 6 + 0 = 84.\n3단계: 뒤집기를 살핀다. 마주 보는 두 구슬을 지나는 축 3개: 한 쪽 반을 정하면 반대쪽이 정해지므로 구슬 순서 c0, c1, c2, c3이 이웃이 다른 길(경로)이면 된다. 3×2×2×2 = 24개씩, 합계 72. 이웃한 두 구슬 사이의 중점을 지나는 축 3개: 축으로 맞바뀌는 구슬 쌍이 서로 이웃이므로 같은 색이어야 해서 조건에 어긋나 0개이다.\n4단계: 번사이드 보조정리에 따라 (84 + 72 + 0) / 12 = 156 / 12 = 13이다.\n5단계: 검산. 두 색만 쓰는 팔찌는 a, b, a, b, a, b 꼴뿐이며 색 쌍을 고르는 3가지이다. 따라서 세 색을 모두 쓰는 팔찌는 10가지이고 합이 13이다. 156이 12로 나누어떨어지는 것도 계산이 맞다는 증거이다. 답: 13."
      },
      "en": {
        "prompt": "A bracelet has six beads arranged in a circle, each bead red, blue or green. No two neighbouring beads may have the same colour. Two arrangements count as the same bracelet if one can be turned into the other by rotating or flipping the bracelet. How many different bracelets are there?",
        "hint": "First count the colourings in which neighbours differ, then for each of the 12 symmetries of the hexagon (6 rotations, 6 reflections) count the valid colourings it leaves unchanged, and average using Burnside's lemma.",
        "working": "Step 1: Ignoring symmetry, count colourings of the 6-cycle with 3 colours and neighbours different: (3-1)^6 + (3-1) = 66.\nStep 2: Rotations. The identity fixes all 66. Rotations by 60° and 300° fix a colouring only if all beads match, which breaks the neighbour rule, so 0. Rotations by 120° and 240° force the pattern a, b, a, b, a, b with a≠b: 3×2 = 6 each. The 180° rotation forces a, b, c, a, b, c with a, b, c all different: 3! = 6. Rotation total: 66 + 0 + 6 + 6 + 6 + 0 = 84.\nStep 3: Reflections. For each of the 3 axes through two opposite beads, the colouring is determined by beads c0, c1, c2, c3, which must form a path with neighbours different: 3×2×2×2 = 24 each, total 72. For each of the 3 axes through midpoints of opposite edges, two neighbouring beads are swapped and so must match, which is forbidden: 0.\nStep 4: By Burnside's lemma the number of bracelets is (84 + 72 + 0)/12 = 156/12 = 13.\nStep 5: Check. Using only two colours gives the single pattern a, b, a, b, a, b, with 3 choices of colour pair: 3 bracelets. So 10 bracelets use all three colours, and 3 + 10 = 13. The sum 156 is divisible by 12, as it must be. Answer: 13."
      },
      "zh-Hans": {
        "prompt": "一条手链上有6颗珠子围成一圈,每颗珠子是红、蓝、绿三种颜色之一,且相邻的两颗珠子颜色不能相同。如果一种排列经过旋转或翻转可以变成另一种排列,则视为同一条手链。不同的手链共有多少种?",
        "hint": "先数相邻珠子颜色不同的涂法总数,再对正六边形的12种对称(6个旋转、6个翻转)分别数出保持不变的涂法个数,最后用伯恩赛德引理求平均值。",
        "working": "第1步:先不考虑对称,6个位置成环、3种颜色、相邻不同的涂法有 (3-1)^6 + (3-1) = 66 种。\n第2步:看旋转。恒等变换固定66种。旋转60°和300°要保持不变,所有珠子必须同色,违反相邻条件,所以是0种。旋转120°和240°要求形如 a, b, a, b, a, b(a≠b),各有 3×2 = 6 种。旋转180°要求形如 a, b, c, a, b, c 且 a, b, c 互不相同,有 3! = 6 种。旋转部分合计:66 + 0 + 6 + 6 + 6 + 0 = 84。\n第3步:看翻转。过两个相对珠子的对称轴有3条,涂法由 c0, c1, c2, c3 决定,它们需构成相邻不同的链,有 3×2×2×2 = 24 种,三条共72种。过两条相对边中点的对称轴有3条,此时有一对相邻珠子互换,必须同色,违反条件,所以是0种。\n第4步:由伯恩赛德引理,手链数为 (84 + 72 + 0)/12 = 156/12 = 13。\n第5步:检验。只用两种颜色时只有 a, b, a, b, a, b 一种图案,选颜色对有3种,共3条手链;因此三种颜色都用到的有10条,3 + 10 = 13。156能被12整除,也与引理要求一致。答案:13。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "conditional-probability",
      "divisibility",
      "stars-and-bars"
    ],
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "각 자리 숫자의 합이 59인 일곱 자리 양의 정수 중에서 하나를 같은 확률로 뽑습니다. 이 수가 11의 배수일 확률을 서로소인 양의 정수 m, n으로 m/n이라 할 때, m + n의 값을 구하시오.",
        "hint": "일곱 자리 수의 숫자 합 최댓값은 63이므로 각 자리가 9에서 모자라는 양(부족분)의 합이 4입니다. 부족분의 분배는 별과 막대로 세고, 11의 배수 조건은 홀수 번째 자리와 짝수 번째 자리의 부족분 차이로 표현합니다.",
        "working": "1단계: 각 자리의 부족분을 e_i = 9 - (그 자리 숫자)로 두면 e_i ≥ 0이고 합은 63 - 59 = 4이다. 4 < 9이므로 숫자가 음이 되지 않고 맨 앞자리도 5 이상이라 0이 될 수 없다. 따라서 가능한 수의 개수는 e_1+...+e_7 = 4의 음이 아닌 정수해의 개수 C(10, 6) = 210이다.\n2단계: 11의 배수 판정: (일의 자리부터 세어 홀수 번째 자리 4개의 숫자 합) - (짝수 번째 자리 3개의 숫자 합)이 11의 배수여야 한다. 홀수 번째 자리의 부족분 합을 h라 하면 짝수 번째 자리의 부족분 합은 4 - h이다.\n3단계: 홀수 번째 자리 숫자 합은 36 - h, 짝수 번째 자리 숫자 합은 27 - (4 - h) = 23 + h이므로 차는 13 - 2h이다.\n4단계: h = 0, 1, 2, 3, 4일 때 차는 13, 11, 9, 7, 5이다. 11의 배수는 h = 1일 때뿐이다.\n5단계: h = 1인 경우의 수: 홀수 번째 4자리에 부족분 1을 나누는 방법 C(4, 3) = 4가지, 짝수 번째 3자리에 부족분 3을 나누는 방법 C(5, 2) = 10가지이므로 4 × 10 = 40이다.\n6단계: 확률은 40/210 = 4/21이다. 따라서 m + n = 4 + 21 = 25이다.\n검산: 확률 4/21에서 m = 4, n = 21은 서로소이다. 답: 25."
      },
      "en": {
        "prompt": "One seven-digit positive integer is chosen uniformly at random from those whose digits sum to 59. The probability that it is divisible by 11 equals m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "The largest possible digit sum for seven digits is 63, so the digits fall short of 9 by a total of 4. Count how that shortfall is distributed with stars and bars, and express the divisibility-by-11 test through the shortfalls on odd-placed and even-placed digits.",
        "working": "Step 1: Let e_i = 9 - (digit i). Then e_i ≥ 0 and the shortfalls sum to 63 - 59 = 4. Since 4 < 9, no digit becomes negative, and the leading digit is at least 5, so it is never 0. The number of integers is the number of non-negative solutions of e_1 + ... + e_7 = 4, which is C(10, 6) = 210.\nStep 2: A number is divisible by 11 exactly when (sum of digits in odd places counted from the right, 4 places) minus (sum of digits in even places, 3 places) is a multiple of 11. Let h be the total shortfall on the odd places; the even places then have shortfall 4 - h.\nStep 3: The odd-place digit sum is 36 - h and the even-place digit sum is 27 - (4 - h) = 23 + h, so the difference is 13 - 2h.\nStep 4: For h = 0, 1, 2, 3, 4 the difference is 13, 11, 9, 7, 5. Only h = 1 gives a multiple of 11.\nStep 5: Count h = 1: distributing shortfall 1 among the 4 odd places gives C(4, 3) = 4 ways; distributing shortfall 3 among the 3 even places gives C(5, 2) = 10 ways. Total 4 × 10 = 40.\nStep 6: The probability is 40/210 = 4/21, so m + n = 4 + 21 = 25.\nCheck: 4 and 21 are relatively prime. Answer: 25."
      },
      "zh-Hans": {
        "prompt": "从各位数字之和为59的七位正整数中等可能地任取一个。该数能被11整除的概率写成最简分数 m/n(m、n 为互质的正整数),求 m + n 的值。",
        "hint": "七位数的数字和最大为63,所以各位数字与9相比总共少4。用隔板法(星与条)数出这个“差额”的分配方式,再用奇数位与偶数位的差额之差来表示能否被11整除。",
        "working": "第1步:令 e_i = 9 - (第i位数字),则 e_i ≥ 0,且差额之和为 63 - 59 = 4。因为 4 < 9,不会出现负数字,而且首位数字至少是5,不会为0。所以符合条件的整数个数就是 e_1 + ... + e_7 = 4 的非负整数解个数 C(10, 6) = 210。\n第2步:一个数能被11整除,当且仅当(从个位起数的奇数位4个数字之和)减去(偶数位3个数字之和)是11的倍数。设奇数位的差额总和为 h,则偶数位的差额总和为 4 - h。\n第3步:奇数位数字和为 36 - h,偶数位数字和为 27 - (4 - h) = 23 + h,两者之差为 13 - 2h。\n第4步:h = 0, 1, 2, 3, 4 时差分别为 13, 11, 9, 7, 5,只有 h = 1 时是11的倍数。\n第5步:统计 h = 1:把差额1分给4个奇数位有 C(4, 3) = 4 种,把差额3分给3个偶数位有 C(5, 2) = 10 种,共 4 × 10 = 40 种。\n第6步:概率为 40/210 = 4/21,所以 m + n = 4 + 21 = 25。\n检验:4与21互质。答案:25。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "diophantine-equation",
      "modular-arithmetic"
    ],
    "answer": "49",
    "version": {
      "ko": {
        "prompt": "물류 창고에서 17개들이 상자와 24개들이 상자만 사용하여 물건 20260개를 빈틈없이 담으려 합니다. 두 종류의 상자를 각각 적어도 한 개 이상 사용할 때, (17개들이 상자의 수, 24개들이 상자의 수)로 가능한 순서쌍은 모두 몇 개입니까?",
        "hint": "17a + 24b = 20260의 양의 정수해를 구하는 문제입니다. 24를 법으로 a의 나머지를 먼저 정하고, 해가 a의 값이 24씩 커질 때마다 b가 일정하게 줄어드는 등차 구조임을 이용해 b > 0이 되는 범위를 세세요.",
        "working": "1단계: 17a + 24b = 20260의 양의 정수해 (a, b)를 센다. gcd(17, 24) = 1이므로 해가 존재한다.\n2단계: 24를 법으로 하면 20260 = 24×844 + 4이므로 17a ≡ 4 (mod 24)이다. 17×17 = 289 = 12×24 + 1이므로 17의 역원은 17이고, a ≡ 17×4 = 68 ≡ 20 (mod 24)이다.\n3단계: a = 20 + 24k (k ≥ 0 정수)로 쓰면 b = (20260 - 17(20 + 24k))/24 = (19920 - 408k)/24 = 830 - 17k이다. 이때 a, b는 항상 정수이다.\n4단계: a ≥ 1은 k ≥ 0이면 성립하고(a의 가장 작은 양의 값이 20), b > 0은 830 - 17k > 0, 즉 k < 48.8이므로 k ≤ 48이다.\n5단계: k = 0, 1, ..., 48이므로 해는 49개이다.\n검산: k = 0일 때 (20, 830): 340 + 19920 = 20260. k = 48일 때 (1172, 14): 19924 + 336 = 20260. k = 49이면 b = -3으로 불가능하다. 답: 49."
      },
      "en": {
        "prompt": "A warehouse packs exactly 20260 items using only boxes that hold 17 items and boxes that hold 24 items, with at least one box of each kind used. How many ordered pairs (number of 17-item boxes, number of 24-item boxes) are possible?",
        "hint": "This asks for the positive integer solutions of 17a + 24b = 20260. Fix a modulo 24 first, then notice that raising a by 24 lowers b by a constant amount, and count how far this can go while b stays positive.",
        "working": "Step 1: Count positive integer solutions (a, b) of 17a + 24b = 20260. Since gcd(17, 24) = 1, solutions exist.\nStep 2: Reduce modulo 24: 20260 = 24×844 + 4, so 17a ≡ 4 (mod 24). Because 17×17 = 289 = 12×24 + 1, the inverse of 17 is 17, giving a ≡ 17×4 = 68 ≡ 20 (mod 24).\nStep 3: Write a = 20 + 24k with k ≥ 0 an integer. Then b = (20260 - 17(20 + 24k))/24 = (19920 - 408k)/24 = 830 - 17k, which is always an integer.\nStep 4: The condition a ≥ 1 holds for all k ≥ 0 (the smallest positive a is 20). The condition b > 0 means 830 - 17k > 0, i.e. k < 48.8, so k ≤ 48.\nStep 5: k = 0, 1, ..., 48 gives 49 solutions.\nCheck: k = 0 gives (20, 830): 340 + 19920 = 20260. k = 48 gives (1172, 14): 19924 + 336 = 20260. k = 49 would give b = -3, impossible. Answer: 49."
      },
      "zh-Hans": {
        "prompt": "仓库只用装17件的箱子和装24件的箱子,把恰好20260件货物装完,两种箱子都至少用一个。(17件箱的个数,24件箱的个数)有多少种可能的有序数对?",
        "hint": "这是求 17a + 24b = 20260 的正整数解的个数。先确定 a 模24的余数,再利用 a 每增加24时 b 减少固定数量的等差结构,数出使 b 仍为正的范围。",
        "working": "第1步:求 17a + 24b = 20260 的正整数解 (a, b) 的个数。因为 gcd(17, 24) = 1,所以有整数解。\n第2步:模24:20260 = 24×844 + 4,所以 17a ≡ 4 (mod 24)。由 17×17 = 289 = 12×24 + 1,17的逆元是17,得 a ≡ 17×4 = 68 ≡ 20 (mod 24)。\n第3步:设 a = 20 + 24k(k 为非负整数),则 b = (20260 - 17(20 + 24k))/24 = (19920 - 408k)/24 = 830 - 17k,恒为整数。\n第4步:a ≥ 1 对所有 k ≥ 0 成立(a 的最小正值为20);b > 0 即 830 - 17k > 0,k < 48.8,故 k ≤ 48。\n第5步:k = 0, 1, ..., 48,共49组解。\n检验:k = 0 时 (20, 830):340 + 19920 = 20260;k = 48 时 (1172, 14):19924 + 336 = 20260;k = 49 时 b = -3,不可能。答案:49。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "random-walk",
      "recursive-probability",
      "system-of-equations"
    ],
    "answer": "47",
    "version": {
      "ko": {
        "prompt": "연못에 0번부터 5번까지 번호가 붙은 연잎 6개가 일렬로 놓여 있고, 개구리가 2번 연잎에서 출발합니다. 개구리가 0번 또는 5번 연잎에 닿으면 그 즉시 움직임이 끝납니다. 1번~4번 연잎 중 k번 연잎에 있을 때, 한 번의 뛰기에서 확률 1/2로 k+1번 연잎으로, 확률 1/3로 k−1번 연잎으로 가고, 확률 1/6로 물에 빠져 움직임이 끝납니다. 개구리가 5번 연잎에 도착할 확률을 서로소인 양의 정수 m, n으로 m/n이라 할 때, m + n의 값을 구하시오.",
        "hint": "k번 연잎에서 출발해 5번에 도착할 확률을 p_k로 두고, p_0 = 0, p_5 = 1과 첫 번째 뛰기로 세운 점화식을 연립하세요. 물에 빠지는 경우는 0을 더합니다. p_1을 미지수 하나로 두면 p_2, p_3, p_4가 차례로 그 배수로 나옵니다.",
        "working": "1단계: p_k를 k번 연잎에서 출발하여 5번 연잎에 도착할 확률이라 하자. p_0 = 0, p_5 = 1이다. 확률 1/2 + 1/3 + 1/6 = 1이므로 모든 경우가 고려되며, 물에 빠지는 경우는 기여가 0이다.\n2단계: 첫 뛰기로 식을 세운다: p_1 = p_2/2, p_2 = p_3/2 + p_1/3, p_3 = p_4/2 + p_2/3, p_4 = 1/2 + p_3/3. (p_1에서 0번으로 가는 항은 0이다.)\n3단계: p_1 = x라 두면 p_2 = 2x이다. 두 번째 식에서 p_3/2 = 2x - x/3 = 5x/3이므로 p_3 = 10x/3이다. 세 번째 식에서 p_4/2 = 10x/3 - 2x/3 = 8x/3이므로 p_4 = 16x/3이다.\n4단계: 네 번째 식에 대입하면 16x/3 = 1/2 + 10x/9, 즉 48x/9 - 10x/9 = 1/2이므로 38x/9 = 1/2이고 x = 9/76이다.\n5단계: 구하는 확률은 p_2 = 2x = 18/76 = 9/38이다. 9와 38은 서로소이므로 m + n = 47이다.\n검산: p_3 = 10x/3 = 15/38, p_4 = 16x/3 = 24/38이다. p_4 = 1/2 + p_3/3 = 19/38 + 5/38 = 24/38이므로 맞고, p_2 = p_3/2 + p_1/3 = 15/76 + 3/76 = 18/76이다. 답: 47."
      },
      "en": {
        "prompt": "Six lily pads numbered 0 through 5 lie in a row, and a frog starts on pad 2. The frog's movement ends as soon as it reaches pad 0 or pad 5. While on pad k with 1 ≤ k ≤ 4, on each jump it goes to pad k+1 with probability 1/2, to pad k−1 with probability 1/3, and falls into the water, ending its movement, with probability 1/6. The probability that the frog reaches pad 5 equals m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Let p_k be the probability of reaching pad 5 starting from pad k, with p_0 = 0 and p_5 = 1, and write a relation for each pad from the first jump. Falling in the water contributes 0. Setting p_1 equal to one unknown makes p_2, p_3, p_4 successive multiples of it.",
        "working": "Step 1: Let p_k be the probability of reaching pad 5 from pad k. Then p_0 = 0 and p_5 = 1. Since 1/2 + 1/3 + 1/6 = 1, every outcome of a jump is covered, and falling into the water contributes 0.\nStep 2: Condition on the first jump: p_1 = p_2/2, p_2 = p_3/2 + p_1/3, p_3 = p_4/2 + p_2/3, p_4 = 1/2 + p_3/3. (The move from pad 1 to pad 0 contributes 0.)\nStep 3: Let p_1 = x, so p_2 = 2x. From the second equation p_3/2 = 2x - x/3 = 5x/3, so p_3 = 10x/3. From the third, p_4/2 = 10x/3 - 2x/3 = 8x/3, so p_4 = 16x/3.\nStep 4: Substitute in the fourth equation: 16x/3 = 1/2 + 10x/9, so 48x/9 - 10x/9 = 1/2, giving 38x/9 = 1/2 and x = 9/76.\nStep 5: The required probability is p_2 = 2x = 18/76 = 9/38. Since 9 and 38 are relatively prime, m + n = 47.\nCheck: p_3 = 10x/3 = 15/38 and p_4 = 16x/3 = 24/38. Then 1/2 + p_3/3 = 19/38 + 5/38 = 24/38 = p_4, and p_3/2 + p_1/3 = 15/76 + 3/76 = 18/76 = p_2. Answer: 47."
      },
      "zh-Hans": {
        "prompt": "池塘里有6片荷叶排成一行,编号为0到5,青蛙从2号荷叶出发。青蛙一旦到达0号或5号荷叶,移动立即结束。当青蛙在 k 号荷叶上(1 ≤ k ≤ 4)时,每次跳跃以概率 1/2 跳到 k+1 号,以概率 1/3 跳到 k−1 号,以概率 1/6 掉进水里,移动结束。青蛙到达5号荷叶的概率写成最简分数 m/n(m、n 为互质的正整数),求 m + n 的值。",
        "hint": "设 p_k 为从 k 号荷叶出发最终到达5号的概率,p_0 = 0,p_5 = 1,按第一次跳跃列出每片荷叶的关系式;掉进水里的贡献为0。把 p_1 设为一个未知数,p_2、p_3、p_4 就依次是它的倍数。",
        "working": "第1步:设 p_k 为从 k 号荷叶出发到达5号的概率,则 p_0 = 0,p_5 = 1。因为 1/2 + 1/3 + 1/6 = 1,每次跳跃的结果都已涵盖,掉进水里的贡献为0。\n第2步:按第一次跳跃列式:p_1 = p_2/2,p_2 = p_3/2 + p_1/3,p_3 = p_4/2 + p_2/3,p_4 = 1/2 + p_3/3。(从1号跳到0号的项贡献为0。)\n第3步:设 p_1 = x,则 p_2 = 2x。由第二式 p_3/2 = 2x - x/3 = 5x/3,所以 p_3 = 10x/3。由第三式 p_4/2 = 10x/3 - 2x/3 = 8x/3,所以 p_4 = 16x/3。\n第4步:代入第四式:16x/3 = 1/2 + 10x/9,即 48x/9 - 10x/9 = 1/2,得 38x/9 = 1/2,x = 9/76。\n第5步:所求概率为 p_2 = 2x = 18/76 = 9/38。9与38互质,所以 m + n = 47。\n检验:p_3 = 10x/3 = 15/38,p_4 = 16x/3 = 24/38。1/2 + p_3/3 = 19/38 + 5/38 = 24/38 = p_4;p_3/2 + p_1/3 = 15/76 + 3/76 = 18/76 = p_2。答案:47。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "reflection-geometry",
      "parity",
      "greatest-common-divisor",
      "coordinate-geometry"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "가로 10, 세로 7인 직사각형 모양의 당구대의 네 꼭짓점이 (0, 0), (10, 0), (10, 7), (0, 7)입니다. 공 하나가 아래쪽 변 위의 점 (4, 0)에서 출발하여, 오른쪽으로 3만큼 갈 때마다 위로 2만큼 올라가는 방향으로 움직입니다. 공은 변에 부딪히면 입사각과 반사각이 같게 튕기고, 꼭짓점에 닿으면 멈춥니다. 출발한 뒤 처음 꼭짓점에 닿아 멈출 때까지 변에 부딪히는 횟수는 모두 몇 번입니까? (꼭짓점에 닿는 마지막 순간은 세지 않습니다.)",
        "hint": "공이 튕기는 대신 직사각형을 변에 대해 계속 뒤집어 붙이면 공의 경로는 하나의 직선이 됩니다. 이 직선이 처음으로 (10a, 7b) 꼴의 격자점을 지나는 때를 합동식으로 찾고, 그 전에 지나는 세로선과 가로선의 개수를 세세요.",
        "working": "1단계: 직사각형을 변에 대해 펼치면 공의 경로는 (4, 0)에서 출발하는 직선 (x, y) = (4 + 3t, 2t)이다. 변에 부딪히는 것은 직선 x = 10, 20, ... 또는 y = 7, 14, ...를 가로지르는 것이고, 꼭짓점에 닿는 것은 (10a, 7b) 꼴의 점을 지나는 것이다.\n2단계: 4 + 3t = 10a, 2t = 7b이어야 한다. t = 7b/2를 첫 식에 대입하면 8 + 21b = 20a이다. 21b = 20a - 8은 짝수이므로 b는 짝수이다.\n3단계: b = 2c로 두면 4 + 21c = 10a이다. 10을 법으로 21c ≡ c ≡ -4 ≡ 6이므로 c ≡ 6 (mod 10)이다. 가장 작은 양의 해는 c = 6이고 b = 12, a = (4 + 126)/10 = 13이다. (c = 0은 a = 0.4가 되어 불가능하다.)\n4단계: 처음 꼭짓점은 펼친 평면의 (130, 84)에서 만난다. 그 전에 지나는 세로선은 x = 10, 20, ..., 120의 12개, 가로선은 y = 7, 14, ..., 77의 11개이다. 꼭짓점에 동시에 닿는 경우는 위 (a, b) 해뿐이므로 그 이전의 가로지름은 모두 변과의 충돌이다.\n5단계: 부딪히는 횟수는 12 + 11 = 23이다.\n검산: a = 13은 홀수, b = 12는 짝수이므로 접어서 되돌리면 (10, 0) 꼭짓점이다. 변위 (126, 84) = 42×(3, 2)로 방향과 일치한다. 답: 23."
      },
      "en": {
        "prompt": "A rectangular billiard table has corners at (0, 0), (10, 0), (10, 7) and (0, 7). A ball starts at the point (4, 0) on the bottom side and moves in the direction that goes up 2 for every 3 to the right. At each side it bounces so that the angle of incidence equals the angle of reflection, and it stops when it reaches a corner. How many times does it bounce off the sides before stopping at a corner? (The final arrival at the corner is not counted.)",
        "hint": "Instead of bouncing the ball, keep reflecting the rectangle across its sides so the path becomes one straight line. Find, using a congruence, the first time the line passes through a lattice point of the form (10a, 7b), then count the vertical and horizontal grid lines crossed before it.",
        "working": "Step 1: Unfold the table. The path becomes the straight line (x, y) = (4 + 3t, 2t) from (4, 0). A bounce is a crossing of a line x = 10, 20, ... or y = 7, 14, ..., and reaching a corner means passing through a point (10a, 7b).\nStep 2: We need 4 + 3t = 10a and 2t = 7b. Substituting t = 7b/2 gives 8 + 21b = 20a. Since 21b = 20a - 8 is even, b is even.\nStep 3: Let b = 2c. Then 4 + 21c = 10a. Modulo 10, 21c ≡ c ≡ -4 ≡ 6, so c ≡ 6 (mod 10). The smallest positive solution is c = 6, so b = 12 and a = (4 + 126)/10 = 13. (c = 0 gives a = 0.4, not an integer.)\nStep 4: So the first corner is reached at (130, 84) in the unfolded plane. Before it the path crosses the vertical lines x = 10, 20, ..., 120 (12 lines) and the horizontal lines y = 7, 14, ..., 77 (11 lines). A simultaneous crossing would be a corner, and the solution above is the first one, so every earlier crossing is a genuine bounce.\nStep 5: The number of bounces is 12 + 11 = 23.\nCheck: a = 13 is odd and b = 12 is even, so folding back puts the end at corner (10, 0). The displacement (126, 84) = 42×(3, 2) matches the direction. Answer: 23."
      },
      "zh-Hans": {
        "prompt": "一张长方形台球桌的四个顶点为 (0, 0)、(10, 0)、(10, 7)、(0, 7)。一个球从下边上的点 (4, 0) 出发,沿着向右每走3就向上走2的方向运动。球碰到边时按入射角等于反射角反弹,碰到顶点时停止。从出发到第一次碰到顶点停止为止,球一共撞击边多少次?(最后到达顶点的那一刻不计入。)",
        "hint": "不让球反弹,而是把长方形沿各边不断翻折,这样球的路径就成了一条直线。用同余式找出这条直线第一次经过形如 (10a, 7b) 的格点的位置,再数出此前穿过的竖线和横线条数。",
        "working": "第1步:把台面展开后,球的路径是从 (4, 0) 出发的直线 (x, y) = (4 + 3t, 2t)。撞边相当于穿过直线 x = 10, 20, ... 或 y = 7, 14, ...,到达顶点相当于经过形如 (10a, 7b) 的点。\n第2步:需要 4 + 3t = 10a 且 2t = 7b。把 t = 7b/2 代入得 8 + 21b = 20a。因为 21b = 20a - 8 是偶数,所以 b 为偶数。\n第3步:设 b = 2c,则 4 + 21c = 10a。模10得 21c ≡ c ≡ -4 ≡ 6,所以 c ≡ 6 (mod 10)。最小的正解是 c = 6,于是 b = 12,a = (4 + 126)/10 = 13。(c = 0 时 a = 0.4,不是整数。)\n第4步:因此球在展开平面的 (130, 84) 第一次到达顶点。此前穿过的竖线为 x = 10, 20, ..., 120 共12条,横线为 y = 7, 14, ..., 77 共11条。同时穿过一条竖线和一条横线就意味着到达顶点,而上面的解是第一个,所以此前每一次穿过都是真正的撞边。\n第5步:撞边次数为 12 + 11 = 23。\n检验:a = 13 为奇数,b = 12 为偶数,折回后终点是顶点 (10, 0)。位移 (126, 84) = 42×(3, 2),与方向一致。答案:23。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2025 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
