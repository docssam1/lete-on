// GFIELD-authored item-specific practice linked to 2024 AMC 10A questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "whole-number-operations"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "다음 값의 차를 구하시오: 201 × 39,801 − 199 × 40,201.",
        "hint": "x = 200으로 두면 201 = x + 1, 39,801 = x² − x + 1, 199 = x − 1, 40,201 = x² + x + 1입니다. 세제곱의 합과 차 항등식을 각각 적용해 보세요.",
        "working": "1단계: x = 200으로 두면 첫 곱은 (x + 1)(x² − x + 1), 둘째 곱은 (x − 1)(x² + x + 1)입니다.\n2단계: 세제곱의 합 항등식에 따라 (x + 1)(x² − x + 1) = x³ + 1입니다.\n3단계: 세제곱의 차 항등식에 따라 (x − 1)(x² + x + 1) = x³ − 1입니다.\n4단계: 두 곱의 차는 (x³ + 1) − (x³ − 1) = 2입니다. 따라서 답은 2입니다."
      },
      "en": {
        "prompt": "Find the difference: 201 × 39,801 − 199 × 40,201.",
        "hint": "Let x = 200. Then 201 = x + 1, 39,801 = x² − x + 1, 199 = x − 1, and 40,201 = x² + x + 1. Apply the sum-of-cubes and difference-of-cubes identities.",
        "working": "Step 1: Let x = 200. The first product is (x + 1)(x² − x + 1), and the second is (x − 1)(x² + x + 1).\nStep 2: By the sum-of-cubes identity, (x + 1)(x² − x + 1) = x³ + 1.\nStep 3: By the difference-of-cubes identity, (x − 1)(x² + x + 1) = x³ − 1.\nStep 4: Their difference is (x³ + 1) − (x³ − 1) = 2. The answer is 2."
      },
      "zh-Hans": {
        "prompt": "求下式的差：201 × 39,801 − 199 × 40,201。",
        "hint": "设 x = 200，则 201 = x + 1，39,801 = x² − x + 1，199 = x − 1，40,201 = x² + x + 1。分别使用立方和与立方差公式。",
        "working": "第1步：设 x = 200。第一个乘积是 (x + 1)(x² − x + 1)，第二个乘积是 (x − 1)(x² + x + 1)。\n第2步：根据立方和公式，(x + 1)(x² − x + 1) = x³ + 1。\n第3步：根据立方差公式，(x − 1)(x² + x + 1) = x³ − 1。\n第4步：两数之差为 (x³ + 1) − (x³ − 1) = 2。答案是 2。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "system-of-equations",
      "linear-equation"
    ],
    "answer": "720",
    "version": {
      "ko": {
        "prompt": "한 3D 프린팅 가게는 작업마다 '프린터 사용 시간 1시간당 일정한 요금'과 '필라멘트 1그램당 일정한 요금'을 더해 받습니다. 3시간 동안 필라멘트 40그램을 쓴 작업은 510센트, 5시간 동안 필라멘트 25그램을 쓴 작업은 600센트였습니다. 같은 요금 규칙으로 4시간 동안 필라멘트 60그램을 쓰는 작업의 요금은 몇 센트입니까?",
        "hint": "시간당 요금을 h, 그램당 요금을 g라 하고 3h + 40g = 510, 5h + 25g = 600을 세우세요. 두 번째 식을 5로 나누어 h + 5g = 120으로 만든 뒤 첫 번째 식에 대입해 한 문자를 없애세요.",
        "working": "1단계: 시간당 요금을 h센트, 그램당 요금을 g센트라 하면 3h + 40g = 510, 5h + 25g = 600입니다.\n2단계: 두 번째 식을 5로 나누면 h + 5g = 120이므로 h = 120 − 5g입니다.\n3단계: 첫 번째 식에 대입하면 3(120 − 5g) + 40g = 510, 즉 360 + 25g = 510이므로 g = 6입니다. 그러면 h = 120 − 30 = 90입니다.\n4단계: 두 식의 계수비가 같지 않으므로 두 식은 서로 다른 조건이며, 이 연립방정식은 h와 g를 하나로 정합니다.\n5단계: 구하는 요금은 4h + 60g = 360 + 360 = 720센트입니다.\n검산: 3·90 + 40·6 = 270 + 240 = 510, 5·90 + 25·6 = 450 + 150 = 600으로 두 기록과 일치합니다. 답은 720입니다."
      },
      "en": {
        "prompt": "A 3D-printing shop charges for each job a fixed rate per hour of printer time plus a fixed rate per gram of filament. A job using 3 hours and 40 grams of filament cost 510 cents, and a job using 5 hours and 25 grams cost 600 cents. Under the same rates, how many cents does a job using 4 hours and 60 grams cost?",
        "hint": "Let h be the rate per hour and g the rate per gram, giving 3h + 40g = 510 and 5h + 25g = 600. Dividing the second equation by 5 gives h + 5g = 120, which makes elimination easy.",
        "working": "Step 1: Let the hourly rate be h cents and the per-gram rate be g cents. Then 3h + 40g = 510 and 5h + 25g = 600.\nStep 2: Dividing the second equation by 5 gives h + 5g = 120, so h = 120 − 5g.\nStep 3: Substitute into the first equation: 3(120 − 5g) + 40g = 510, so 360 + 25g = 510 and g = 6. Then h = 120 − 30 = 90.\nStep 4: The coefficients are not proportional, so the equations give two independent conditions and determine one pair of rates.\nStep 5: The required cost is 4h + 60g = 360 + 360 = 720 cents.\nCheck: 3·90 + 40·6 = 270 + 240 = 510 and 5·90 + 25·6 = 450 + 150 = 600, matching both records. The answer is 720."
      },
      "zh-Hans": {
        "prompt": "一家3D打印店每次作业按“每小时机时的固定费率”加上“每克耗材的固定费率”收费。一次使用3小时、40克耗材的作业收费510分,一次使用5小时、25克耗材的作业收费600分。按相同费率,使用4小时、60克耗材的作业收费多少分?",
        "hint": "设每小时费率为 h,每克费率为 g,列出 3h + 40g = 510 和 5h + 25g = 600。把第二个方程两边除以5,得 h + 5g = 120,便于消元。",
        "working": "第1步:设每小时费率为 h 分,每克费率为 g 分,则 3h + 40g = 510,5h + 25g = 600。\n第2步:第二个方程除以5,得 h + 5g = 120,所以 h = 120 − 5g。\n第3步:代入第一个方程:3(120 − 5g) + 40g = 510,即 360 + 25g = 510,故 g = 6,于是 h = 120 − 30 = 90。\n第4步:两个方程的系数不成比例,因此它们给出两个独立条件,可以唯一确定费率 h 和 g。\n第5步:所求费用为 4h + 60g = 360 + 360 = 720 分。\n检验:3·90 + 40·6 = 270 + 240 = 510,5·90 + 25·6 = 450 + 150 = 600,与两条记录一致。答案是 720。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "prime",
      "parity",
      "optimization"
    ],
    "answer": "79",
    "version": {
      "ko": {
        "prompt": "서로 다른 소수 7개의 합이 다시 소수가 됩니다. 이 합이 가질 수 있는 가장 작은 값을 구하시오.",
        "hint": "소수 2를 포함하면 합의 홀짝이 어떻게 되는지 따져 보세요. 그다음 서로 다른 홀수 소수 7개의 합의 최솟값부터 시작해 그 값이 소수인지 차례로 확인하세요.",
        "working": "1단계: 7개 중에 2가 있으면 나머지 6개는 홀수 소수이므로 합은 2 + (홀수 6개의 합) = 짝수이고 2보다 크므로 소수가 아닙니다. 따라서 7개 모두 홀수 소수입니다.\n2단계: 서로 다른 홀수 소수 7개를 작은 순서로 놓으면 k번째 수는 k번째로 작은 홀수 소수 이상이므로, 합은 3 + 5 + 7 + 11 + 13 + 17 + 19 = 75 이상입니다. 또 홀수 7개의 합은 홀수입니다.\n3단계: 가능한 합은 75, 77, 79, …입니다. 75 = 3 × 25, 77 = 7 × 11은 모두 합성수이므로 소수가 될 수 없습니다.\n4단계: 79는 3 + 5 + 7 + 11 + 13 + 17 + 23 = 79로 만들 수 있습니다. 79는 2, 3, 5, 7로 나누어떨어지지 않고 9² = 81 > 79이므로 소수입니다.\n검산: 75와 77은 불가능하고 79는 가능하므로 최솟값은 79입니다."
      },
      "en": {
        "prompt": "Seven distinct prime numbers have a sum that is itself prime. What is the least possible value of that sum?",
        "hint": "Decide what parity the sum has if 2 is among the primes. Then start from the smallest possible sum of seven distinct odd primes and test the candidates in increasing order.",
        "working": "Step 1: If 2 is one of the seven, the other six are odd, so the sum is 2 + (sum of six odd numbers), which is even and greater than 2, hence not prime. So all seven primes are odd.\nStep 2: Listing the seven primes in increasing order, the k-th is at least the k-th smallest odd prime, so the sum is at least 3 + 5 + 7 + 11 + 13 + 17 + 19 = 75. Also a sum of seven odd numbers is odd.\nStep 3: The possible sums are 75, 77, 79, ... Since 75 = 3 × 25 and 77 = 7 × 11 are composite, neither works.\nStep 4: 79 is achieved by 3 + 5 + 7 + 11 + 13 + 17 + 23 = 79. It is prime because it is not divisible by 2, 3, 5 or 7 and 9² = 81 > 79.\nCheck: 75 and 77 are impossible and 79 is attainable, so the minimum is 79."
      },
      "zh-Hans": {
        "prompt": "七个互不相同的素数之和仍是素数。这个和的最小可能值是多少?",
        "hint": "先判断若素数中含有2,和的奇偶性如何。然后从七个互不相同的奇素数之和的最小值出发,按从小到大的顺序检验各个候选值是否为素数。",
        "working": "第1步:若七个数中含有2,其余六个为奇素数,和为 2 加六个奇数之和,是大于2的偶数,不是素数。所以七个素数全是奇素数。\n第2步:把七个素数从小到大排列,第k个至少是第k小的奇素数,故和至少为 3 + 5 + 7 + 11 + 13 + 17 + 19 = 75。又七个奇数之和为奇数。\n第3步:可能的和为 75、77、79、…。由于 75 = 3 × 25,77 = 7 × 11 都是合数,都不可能。\n第4步:79 可由 3 + 5 + 7 + 11 + 13 + 17 + 23 = 79 取得。79 不能被 2、3、5、7 整除,且 9² = 81 > 79,所以 79 是素数。\n检验:75 与 77 不可能,79 可以取得,所以最小值为 79。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "inequality",
      "bounding-to-limit-cases",
      "optimization"
    ],
    "answer": "22",
    "version": {
      "ko": {
        "prompt": "각 토큰에는 1 이상 49 이하의 홀수가 하나씩 적혀 있고, 같은 수가 적힌 토큰을 여러 개 써도 됩니다. 적힌 수들의 합이 정확히 1000이 되도록 토큰을 고를 때, 필요한 토큰 수의 최솟값을 구하시오.",
        "hint": "토큰 수가 k일 때 합의 최댓값 49k로 k의 하한을 구하세요. 그런 다음 홀수 k개의 합의 홀짝이 k의 홀짝과 같다는 점을 쓰고, 마지막에 실제로 만들 수 있는지 확인하세요.",
        "working": "1단계: 토큰 수를 k라 하면 합은 많아야 49k이므로 49k ≥ 1000이어야 합니다. 49 × 20 = 980 < 1000이므로 k ≥ 21입니다.\n2단계: 홀수 k개의 합은 k와 홀짝이 같습니다. 1000은 짝수이므로 k는 짝수여야 하고, 따라서 k ≥ 22입니다.\n3단계: k = 22가 가능함을 보입니다. 49를 20개 쓰면 980이고, 남은 두 토큰의 합은 20이어야 하므로 9와 11을 쓰면 됩니다(둘 다 홀수이고 49 이하).\n4단계: 21개는 합이 홀수라 1000이 될 수 없고, 20개 이하는 합이 최대 980이라 불가능합니다.\n검산: 20 × 49 + 9 + 11 = 980 + 20 = 1000이고 토큰은 22개입니다. 답은 22입니다."
      },
      "en": {
        "prompt": "Each token is labeled with one odd integer from 1 to 49 inclusive, and tokens with the same label may be used repeatedly. What is the smallest number of tokens whose labels sum to exactly 1000?",
        "hint": "With k tokens the sum is at most 49k, which gives a lower bound on k. Then use the fact that a sum of k odd numbers has the same parity as k, and finally check that the bound can actually be reached.",
        "working": "Step 1: With k tokens the sum is at most 49k, so 49k ≥ 1000. Since 49 × 20 = 980 < 1000, we need k ≥ 21.\nStep 2: A sum of k odd numbers has the same parity as k. Since 1000 is even, k must be even, so k ≥ 22.\nStep 3: k = 22 is achievable: twenty tokens labeled 49 give 980, and two more tokens must sum to 20, for example 9 and 11 (both odd and at most 49).\nStep 4: Exactly 21 tokens would give an odd sum, so it cannot be 1000, and 20 or fewer tokens give at most 980.\nCheck: 20 × 49 + 9 + 11 = 980 + 20 = 1000 using 22 tokens. The answer is 22."
      },
      "zh-Hans": {
        "prompt": "每个标记牌上写有一个1到49(含)之间的奇数,相同数字的牌可以重复使用。要使所选牌上的数之和恰好为1000,最少需要多少张牌?",
        "hint": "设牌数为 k,用和的上界 49k 得到 k 的下界。再利用“k 个奇数之和与 k 的奇偶性相同”,最后验证这个下界能否真正取到。",
        "working": "第1步:设牌数为 k,则和至多为 49k,所以 49k ≥ 1000。因为 49 × 20 = 980 < 1000,所以 k ≥ 21。\n第2步:k 个奇数之和的奇偶性与 k 相同。1000 是偶数,故 k 必为偶数,从而 k ≥ 22。\n第3步:k = 22 可以取到:20 张写49的牌共980,另两张之和须为20,例如取9和11(都是不超过49的奇数)。\n第4步:恰好21张时和为奇数,不可能是1000;20张及以下时和至多为980。\n检验:20 × 49 + 9 + 11 = 980 + 20 = 1000,共22张牌。答案是 22。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "factorial",
      "divisibility",
      "prime-factorization"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "n!이 12⁶ × 7²의 배수가 되도록 하는 가장 작은 양의 정수 n을 구하시오.",
        "hint": "12⁶ × 7² = 2¹² × 3⁶ × 7²으로 소인수분해하세요. n!에 들어 있는 2, 3, 7의 지수가 각각 12, 6, 2 이상이어야 하므로, 각 소수가 요구하는 n의 하한을 따로 구해 가장 큰 값을 고르세요.",
        "working": "1단계: 12⁶ × 7² = 2¹² × 3⁶ × 7²이므로, n!이 배수가 될 조건은 n!의 소인수 2의 지수가 12 이상, 3의 지수가 6 이상, 7의 지수가 2 이상인 것입니다.\n2단계: 7: 7의 배수가 두 개 이상 있어야 하므로(7과 14) n ≥ 14입니다.\n3단계: 3: 3의 지수는 ⌊n/3⌋ + ⌊n/9⌋입니다. n = 14이면 4 + 1 = 5 < 6이고, n = 15이면 5 + 1 = 6이므로 n ≥ 15입니다.\n4단계: 2: 15!의 2의 지수는 7 + 3 + 1 = 11 < 12이므로 15!은 조건을 만족하지 못합니다. n ≤ 15인 모든 n에 대해 n!은 15!의 약수이므로 이들도 모두 실패합니다.\n5단계: 16!에서 2의 지수는 8 + 4 + 2 + 1 = 15 ≥ 12, 3의 지수는 5 + 1 = 6 ≥ 6, 7의 지수는 2 ≥ 2이므로 모두 충족합니다.\n검산: 가장 늘어나지 않던 소인수는 2였고, 15!에는 2가 11개뿐이라 부족합니다. 따라서 최솟값은 16입니다."
      },
      "en": {
        "prompt": "What is the least positive integer n such that n! is divisible by 12⁶ × 7²?",
        "hint": "Factor 12⁶ × 7² = 2¹² × 3⁶ × 7². The exponents of 2, 3 and 7 in n! must be at least 12, 6 and 2 respectively, so find the lower bound on n that each prime forces separately and take the largest.",
        "working": "Step 1: 12⁶ × 7² = 2¹² × 3⁶ × 7², so n! is a multiple exactly when its exponent of 2 is at least 12, of 3 at least 6, and of 7 at least 2.\nStep 2: For 7: we need at least two multiples of 7 up to n (namely 7 and 14), so n ≥ 14.\nStep 3: For 3: the exponent is ⌊n/3⌋ + ⌊n/9⌋. At n = 14 it is 4 + 1 = 5 < 6, and at n = 15 it is 5 + 1 = 6, so n ≥ 15.\nStep 4: For 2: the exponent in 15! is 7 + 3 + 1 = 11 < 12, so 15! fails. For every n ≤ 15, n! divides 15!, so those fail too.\nStep 5: In 16! the exponent of 2 is 8 + 4 + 2 + 1 = 15 ≥ 12, of 3 is 5 + 1 = 6 ≥ 6, and of 7 is 2 ≥ 2, so all conditions hold.\nCheck: the binding prime is 2, since 15! has only eleven factors of 2. The least n is 16."
      },
      "zh-Hans": {
        "prompt": "求最小的正整数 n,使得 n! 是 12⁶ × 7² 的倍数。",
        "hint": "把 12⁶ × 7² 分解为 2¹² × 3⁶ × 7²。n! 中 2、3、7 的指数须分别至少为 12、6、2,先分别求出每个素数对 n 的下界,再取其中最大的。",
        "working": "第1步:12⁶ × 7² = 2¹² × 3⁶ × 7²,所以 n! 是其倍数当且仅当 n! 中2的指数至少为12、3的指数至少为6、7的指数至少为2。\n第2步:对7:n 以内至少要有两个7的倍数(7 和 14),所以 n ≥ 14。\n第3步:对3:指数为 ⌊n/3⌋ + ⌊n/9⌋。n = 14 时为 4 + 1 = 5 < 6,n = 15 时为 5 + 1 = 6,所以 n ≥ 15。\n第4步:对2:15! 中2的指数为 7 + 3 + 1 = 11 < 12,故 15! 不满足。对所有 n ≤ 15,n! 都整除 15!,所以它们也都不满足。\n第5步:16! 中2的指数为 8 + 4 + 2 + 1 = 15 ≥ 12,3的指数为 5 + 1 = 6 ≥ 6,7的指数为 2 ≥ 2,三个条件都满足。\n检验:起决定作用的是素数2,因为 15! 只含有11个因数2。所以最小的 n 为 16。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "permutations",
      "counting-pairs",
      "invariant"
    ],
    "answer": "21",
    "version": {
      "ko": {
        "prompt": "1부터 14까지 번호가 적힌 카드 14장이 작은 수부터 큰 수 순서로 한 줄로 놓여 있습니다. 한 번에 이웃한 두 카드의 자리를 맞바꿀 수 있습니다. 카드의 줄을 1, 3, 5, 7, 9, 11, 13, 2, 4, 6, 8, 10, 12, 14 순서로 바꾸려면 최소 몇 번 맞바꿔야 합니까?",
        "hint": "이웃한 두 카드를 한 번 맞바꾸면 '어느 카드가 앞에 있는가'가 바뀌는 카드 쌍은 정확히 몇 쌍일까요? 처음 줄과 목표 줄에서 앞뒤 순서가 서로 다른 쌍의 개수를 먼저 세어 보세요.",
        "working": "1단계: 카드 두 장을 짝지어 그 둘의 앞뒤 순서를 봅니다. 처음 줄에서는 작은 수가 항상 앞에 있습니다. 목표 줄에서는 홀수가 모두 짝수보다 앞에 놓입니다. 따라서 앞뒤 순서가 바뀌는 쌍은 (홀수 o, 짝수 e)이면서 o > e인 쌍뿐입니다. 홀수끼리, 짝수끼리는 순서가 그대로입니다.\n2단계: 이런 쌍을 짝수 e별로 셉니다. e=2이면 3, 5, …, 13의 6개, e=4이면 5개, e=6이면 4개, e=8이면 3개, e=10이면 2개, e=12이면 1개, e=14이면 0개입니다. 합은 6+5+4+3+2+1 = 21쌍입니다.\n3단계(하한): 이웃한 두 카드를 맞바꾸면 앞뒤 순서가 바뀌는 쌍은 맞바꾼 그 두 장뿐이고, 나머지 쌍의 순서는 그대로입니다. 떨어져 있는 두 카드는 직접 맞바꿀 수 없으므로 한 번에 두 쌍 이상을 고칠 수 없습니다. 이미 맞는 쌍을 뒤집는 맞바꿈은 오히려 손해입니다. 그러므로 21쌍을 모두 바꾸려면 최소 21번이 필요합니다.\n4단계(실제로 가능함): 3을 왼쪽으로 2 앞까지 1번, 5를 왼쪽으로 4와 2 앞까지 2번, 7을 3번, 9를 4번, 11을 5번, 13을 6번 옮깁니다. 홀수 2k+1은 자기보다 앞에 있던 짝수 k개를 지나가므로 모두 1+2+3+4+5+6 = 21번이고, 결과는 1, 3, 5, …, 13, 2, 4, …, 14입니다.\n5단계(검산): 하한 21과 실제 방법의 21이 같으므로 최솟값은 21입니다."
      },
      "en": {
        "prompt": "Fourteen cards numbered 1 through 14 lie in a row in increasing order. In one move you may swap two cards that are next to each other. What is the minimum number of moves needed to rearrange the row into 1, 3, 5, 7, 9, 11, 13, 2, 4, 6, 8, 10, 12, 14?",
        "hint": "One swap of neighbouring cards changes the relative order of exactly how many pairs of cards? First count the pairs whose front-to-back order differs between the starting row and the target row.",
        "working": "Step 1: Look at each pair of cards and which one comes first. In the starting row the smaller number is always first. In the target row every odd card comes before every even card. So the pairs whose order differs are exactly the pairs (odd o, even e) with o > e. Pairs of two odd cards or two even cards keep their order.\nStep 2: Count these pairs by the even card e. For e=2 there are the 6 odds 3, 5, ..., 13. For e=4 there are 5, for e=6 there are 4, for e=8 there are 3, for e=10 there are 2, for e=12 there is 1, and for e=14 there are 0. The total is 6+5+4+3+2+1 = 21 pairs.\nStep 3 (lower bound): Swapping two adjacent cards reverses the order of only that one pair; every other pair keeps its order. Cards that are not adjacent cannot be swapped directly, so no move fixes two pairs at once, and a move that disturbs a correct pair only hurts. Hence at least 21 moves are required.\nStep 4 (achievability): Move 3 left past 2 (1 move), 5 left past 4 and 2 (2 moves), 7 left past three evens (3 moves), 9 (4 moves), 11 (5 moves), 13 (6 moves). The odd card 2k+1 passes the k even cards that were in front of it, so the total is 1+2+3+4+5+6 = 21, and the result is 1, 3, 5, ..., 13, 2, 4, ..., 14.\nStep 5 (check): The lower bound 21 equals the number of moves used, so the minimum is 21."
      },
      "zh-Hans": {
        "prompt": "1 到 14 号共 14 张卡片按从小到大的顺序排成一行。每次可以交换相邻的两张卡片。要把这一行变成 1, 3, 5, 7, 9, 11, 13, 2, 4, 6, 8, 10, 12, 14 的顺序，至少需要交换多少次？",
        "hint": "交换相邻两张卡片一次，会改变先后顺序的卡片对恰好有多少对？先数一数起始排列和目标排列中先后顺序不同的卡片对有多少对。",
        "working": "第 1 步：对每两张卡片，看哪一张在前。起始排列中总是小数在前。目标排列中所有奇数卡都在偶数卡前面。因此先后顺序发生变化的只有（奇数 o，偶数 e）且 o > e 的卡片对；两张都是奇数或都是偶数的卡片对，顺序不变。\n第 2 步：按偶数 e 来数这样的卡片对。e=2 时有 3, 5, ..., 13 共 6 个；e=4 时 5 个；e=6 时 4 个；e=8 时 3 个；e=10 时 2 个；e=12 时 1 个；e=14 时 0 个。合计 6+5+4+3+2+1 = 21 对。\n第 3 步（下界）：交换相邻两张卡片，只会改变这两张卡片这一对的先后顺序，其余各对顺序不变。不相邻的卡片不能直接交换，所以一次交换不可能同时纠正两对；打乱已经正确的一对只会更糟。因此至少需要 21 次。\n第 4 步（可以做到）：把 3 向左越过 2（1 次），5 向左越过 4 和 2（2 次），7 越过三张偶数卡（3 次），9 需 4 次，11 需 5 次，13 需 6 次。奇数卡 2k+1 恰好越过它前面的 k 张偶数卡，所以总次数为 1+2+3+4+5+6 = 21，结果正是 1, 3, 5, ..., 13, 2, 4, ..., 14。\n第 5 步（检验）：下界 21 与实际所用次数 21 相等，所以最小次数是 21。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "factor",
      "optimization",
      "casework"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "정수 a, b, c가 abc = 1024를 만족합니다. a+b+c가 양수가 될 때, a+b+c의 가능한 가장 작은 값을 구하시오.",
        "hint": "곱이 양수이고 0이 아니므로 세 수는 모두 양수이거나 음수가 정확히 두 개입니다. 1024 = 2^10이므로 세 수의 절댓값은 모두 2의 거듭제곱입니다.",
        "working": "1단계: abc = 1024 > 0이므로 세 수는 모두 양수이거나, 음수가 정확히 두 개입니다. 음수가 두 개인 경우를 p, −u, −v (p, u, v는 양의 정수)로 쓰면 puv = 2^10이므로 p = 2^x, u = 2^y, v = 2^z, x+y+z = 10입니다. 일반성을 잃지 않고 y ≤ z로 둡니다.\n2단계(모두 양수): 산술·기하평균 부등식에서 합은 3·∛1024보다 크거나 같습니다. 10³ = 1000 < 1024이므로 합은 30보다 큽니다.\n3단계(음수 두 개): 합을 S = 2^x − 2^y − 2^z라 합니다. x ≤ z이면 S ≤ 2^z − 2^y − 2^z < 0이므로 양수가 아닙니다. 따라서 x ≥ z+1이어야 합니다.\n4단계(x = z+1): S = 2^z − 2^y이고, x+y+z = 10에서 y = 9 − 2z입니다. y ≤ z에서 z ≥ 3, y ≥ 0에서 z ≤ 4입니다. z = 3이면 y = 3이고 S = 0이라 제외합니다. z = 4이면 y = 1, x = 5이고 S = 32 − 2 − 16 = 14입니다.\n5단계(x ≥ z+2): y ≤ z이므로 2^y + 2^z ≤ 2^(z+1) ≤ 2^(x−1)이고, S ≥ 2^x − 2^(x−1) = 2^(x−1)입니다. 또 10 = x+y+z ≤ x+2z ≤ x+2(x−2) = 3x−4이므로 x ≥ 14/3, 즉 x ≥ 5입니다. 그러면 S ≥ 16 > 14입니다.\n6단계(검산): 양수인 합은 모두 14 이상이고 14가 실제로 나옵니다. 32 × (−2) × (−16) = 1024이고 합은 32 − 2 − 16 = 14이므로 답은 14입니다."
      },
      "en": {
        "prompt": "Integers a, b, c satisfy abc = 1024. Find the smallest possible positive value of a+b+c.",
        "hint": "The product is positive and nonzero, so either all three numbers are positive or exactly two are negative. Since 1024 = 2^10, the absolute values are all powers of 2.",
        "working": "Step 1: Since abc = 1024 > 0, either all three numbers are positive or exactly two are negative. Write the second case as p, -u, -v with p, u, v positive. Then puv = 2^10, so p = 2^x, u = 2^y, v = 2^z with x+y+z = 10. Assume y <= z without loss of generality.\nStep 2 (all positive): By AM-GM the sum is at least 3 times the cube root of 1024. Since 10^3 = 1000 < 1024, the sum is greater than 30.\nStep 3 (two negatives): Let S = 2^x - 2^y - 2^z. If x <= z then S <= 2^z - 2^y - 2^z < 0, which is not positive. So x >= z+1.\nStep 4 (x = z+1): Then S = 2^z - 2^y, and x+y+z = 10 gives y = 9 - 2z. From y <= z we get z >= 3, and from y >= 0 we get z <= 4. If z = 3 then y = 3 and S = 0, which is excluded. If z = 4 then y = 1, x = 5 and S = 32 - 2 - 16 = 14.\nStep 5 (x >= z+2): Because y <= z, 2^y + 2^z <= 2^(z+1) <= 2^(x-1), so S >= 2^x - 2^(x-1) = 2^(x-1). Also 10 = x+y+z <= x+2z <= x+2(x-2) = 3x-4, so x >= 14/3, i.e. x >= 5. Then S >= 16 > 14.\nStep 6 (check): Every positive sum is at least 14, and 14 occurs: 32 * (-2) * (-16) = 1024 and 32 - 2 - 16 = 14. The answer is 14."
      },
      "zh-Hans": {
        "prompt": "整数 a, b, c 满足 abc = 1024。求 a+b+c 可能取到的最小正值。",
        "hint": "乘积为正且不为 0，所以三个数要么全为正，要么恰有两个为负。因为 1024 = 2^10，所以三个数的绝对值都是 2 的幂。",
        "working": "第 1 步：因为 abc = 1024 > 0，所以三个数全为正，或恰有两个为负。把第二种情况写成 p, −u, −v（p, u, v 为正整数），则 puv = 2^10，故 p = 2^x，u = 2^y，v = 2^z，且 x+y+z = 10。不失一般性设 y ≤ z。\n第 2 步（全为正）：由均值不等式，和不小于 3·∛1024。因为 10³ = 1000 < 1024，所以和大于 30。\n第 3 步（两个负数）：记 S = 2^x − 2^y − 2^z。若 x ≤ z，则 S ≤ 2^z − 2^y − 2^z < 0，不是正数。因此必须 x ≥ z+1。\n第 4 步（x = z+1）：此时 S = 2^z − 2^y，由 x+y+z = 10 得 y = 9 − 2z。由 y ≤ z 得 z ≥ 3，由 y ≥ 0 得 z ≤ 4。z = 3 时 y = 3，S = 0，舍去。z = 4 时 y = 1，x = 5，S = 32 − 2 − 16 = 14。\n第 5 步（x ≥ z+2）：因为 y ≤ z，所以 2^y + 2^z ≤ 2^(z+1) ≤ 2^(x−1)，从而 S ≥ 2^x − 2^(x−1) = 2^(x−1)。又 10 = x+y+z ≤ x+2z ≤ x+2(x−2) = 3x−4，故 x ≥ 14/3，即 x ≥ 5，于是 S ≥ 16 > 14。\n第 6 步（检验）：所有正的和都不小于 14，而 14 确实能取到：32 × (−2) × (−16) = 1024，且 32 − 2 − 16 = 14。所以答案是 14。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "rate",
      "date-and-time"
    ],
    "answer": "65",
    "version": {
      "ko": {
        "prompt": "아이비와 존은 오전 9시 정각에 카드 분류를 시작합니다. 아이비는 5분마다 6장, 존은 3분마다 4장을 분류합니다. 나중에 카이가 합류해 4분마다 5장씩 분류하며, 세 사람은 오전 11시 45분에 정확히 카드 543장의 분류를 함께 마칩니다. 모두 일정한 속도로 일하고 카이는 끝날 때까지 쉬지 않습니다. 카이는 오전 9시 정각으로부터 몇 분 뒤에 일을 시작했습니까?",
        "hint": "아이비와 존은 9시부터 11시 45분까지 165분 내내 일합니다. 두 사람의 1분당 분류량을 합쳐 먼저 두 사람이 한 양을 구한 뒤, 나머지를 카이의 몫으로 보세요.",
        "working": "1단계: 아이비는 1분에 6/5장, 존은 1분에 4/3장을 분류하므로 함께 6/5 + 4/3 = 18/15 + 20/15 = 38/15장입니다.\n2단계: 9:00부터 11:45까지는 165분이므로 두 사람은 165 × 38/15 = 11 × 38 = 418장을 분류합니다.\n3단계: 카이가 맡은 양은 543 − 418 = 125장입니다.\n4단계: 카이는 1분에 5/4장을 분류하므로 125 ÷ 5/4 = 100분 일했습니다.\n5단계: 카이의 시작 시각은 11:45보다 100분 이른 10:05이고, 이는 9:00에서 65분 뒤입니다.\n6단계(검산): 100분은 165분보다 짧아 합류 시점이 9:00 이후로 타당합니다. 418 + 125 = 543이므로 조건에 맞습니다. 답은 65입니다."
      },
      "en": {
        "prompt": "Ivy and Jon start sorting cards at exactly 9:00 a.m. Ivy sorts 6 cards every 5 minutes and Jon sorts 4 cards every 3 minutes. Later Kai joins and sorts 5 cards every 4 minutes, and the three of them finish sorting exactly 543 cards together at 11:45 a.m. Everyone works at a constant rate and Kai does not stop until the end. How many minutes after 9:00 a.m. did Kai start?",
        "hint": "Ivy and Jon work for the whole 165 minutes from 9:00 to 11:45. Add their per-minute rates to find how much they sort, then let Kai do the rest.",
        "working": "Step 1: Ivy sorts 6/5 cards per minute and Jon sorts 4/3 per minute, so together they sort 6/5 + 4/3 = 18/15 + 20/15 = 38/15 cards per minute.\nStep 2: From 9:00 to 11:45 is 165 minutes, so Ivy and Jon sort 165 x 38/15 = 11 x 38 = 418 cards.\nStep 3: Kai sorts the remaining 543 - 418 = 125 cards.\nStep 4: Kai's rate is 5/4 cards per minute, so he works 125 / (5/4) = 100 minutes.\nStep 5: Kai starts 100 minutes before 11:45, which is 10:05, i.e. 65 minutes after 9:00.\nStep 6 (check): 100 minutes is shorter than 165 minutes, so Kai really joins after 9:00. Also 418 + 125 = 543, matching the total. The answer is 65."
      },
      "zh-Hans": {
        "prompt": "艾薇和乔恩从上午 9:00 整开始整理卡片。艾薇每 5 分钟整理 6 张，乔恩每 3 分钟整理 4 张。之后凯加入，每 4 分钟整理 5 张，三人在上午 11:45 一起恰好整理完 543 张卡片。每个人的速度恒定，凯加入后一直工作到结束。凯是在上午 9:00 之后多少分钟开始工作的？",
        "hint": "艾薇和乔恩从 9:00 到 11:45 一直在工作，共 165 分钟。先把两人每分钟的工作量相加，算出他们整理的总量，剩下的就是凯的部分。",
        "working": "第 1 步：艾薇每分钟整理 6/5 张，乔恩每分钟整理 4/3 张，两人合计每分钟 6/5 + 4/3 = 18/15 + 20/15 = 38/15 张。\n第 2 步：从 9:00 到 11:45 共 165 分钟，所以艾薇和乔恩共整理 165 × 38/15 = 11 × 38 = 418 张。\n第 3 步：凯整理剩下的 543 − 418 = 125 张。\n第 4 步：凯每分钟整理 5/4 张，所以他工作了 125 ÷ (5/4) = 100 分钟。\n第 5 步：凯的开始时间比 11:45 早 100 分钟，即 10:05，也就是 9:00 之后 65 分钟。\n第 6 步（检验）：100 分钟小于 165 分钟，所以凯确实是在 9:00 之后加入的；并且 418 + 125 = 543，与总数相符。答案是 65。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "combinations",
      "multiplication-principle"
    ],
    "answer": "18",
    "version": {
      "ko": {
        "prompt": "빨간 팀원 4명과 파란 팀원 4명을 두 개의 팀으로 나눕니다. 각 팀에는 빨간 팀원 2명과 파란 팀원 2명이 있어야 합니다. 팀 이름은 없어서 두 팀을 서로 바꾸어도 같은 편성으로 봅니다. 가능한 편성은 몇 가지입니까?",
        "hint": "빨간 팀원끼리 두 쌍을 만드는 방법, 파란 팀원끼리 두 쌍을 만드는 방법, 그리고 두 색의 쌍을 팀으로 짝짓는 방법을 차례로 세세요.",
        "working": "1단계: 빨간 팀원 4명을 두 쌍으로 나눕니다. 특정한 한 명의 파트너는 나머지 3명 중 고르면 되고, 남은 두 명은 자동으로 한 쌍이 되므로 3가지입니다.\n2단계: 같은 방식으로 파란 팀원 4명을 두 쌍으로 나누는 방법도 3가지입니다.\n3단계: 빨간 쌍 두 개와 파란 쌍 두 개를 팀으로 짝짓습니다. 두 빨간 쌍 중 하나에 붙일 파란 쌍을 2가지로 고르면 나머지는 자동으로 정해지므로 2가지입니다.\n4단계: 전체 편성은 3·3·2 = 18가지입니다.\n검산: 각 편성은 빨간 쌍 분할, 파란 쌍 분할, 두 쌍 사이의 대응을 하나씩 정하며, 이 세 선택으로 팀 두 개가 유일하게 정해집니다. 팀 이름을 붙이지 않았으므로 추가로 2로 나누지 않습니다."
      },
      "en": {
        "prompt": "Four red team members and four blue team members are split into two teams. Each team must have two red members and two blue members. The teams are unlabeled, so swapping the teams does not create a new split. How many splits are possible?",
        "hint": "Count the pairings of the red members, the pairings of the blue members, and then the ways to match one red pair with one blue pair to form a team.",
        "working": "Step 1: Split the four red members into two pairs. Choose a partner for one fixed red member in 3 ways; the remaining two form the other pair. There are 3 pairings.\nStep 2: The four blue members can also be split into two pairs in 3 ways.\nStep 3: Match the two red pairs with the two blue pairs to form teams. Choose which blue pair joins one fixed red pair in 2 ways; the other team is then determined.\nStep 4: By the multiplication principle, there are 3·3·2 = 18 splits.\nCheck: Each split is determined uniquely by a red-pair partition, a blue-pair partition, and a matching between the two sets of pairs. Since the teams are unlabeled, we do not divide by 2 again."
      },
      "zh-Hans": {
        "prompt": "4名红队员和4名蓝队员分成两个队。每队必须有2名红队员和2名蓝队员。两队没有编号，交换两队不算新的分法。共有多少种分法？",
        "hint": "依次计算红队员分成两对的方法数、蓝队员分成两对的方法数，以及把一红一蓝两对配成同一队的方法数。",
        "working": "第1步：把4名红队员分成两对。固定一名红队员，从其余3人中选搭档有3种；剩下两人自动成另一对，因此共有3种分法。\n第2步：4名蓝队员也有3种分成两对的方法。\n第3步：把两组红队员搭档与两组蓝队员搭配成两队。固定一组红队搭档，选择与其同队的蓝队搭档有2种，另一队随之确定。\n第4步：由乘法原理，共有 3·3·2 = 18 种分法。\n检验：每种分法唯一对应红队员的配对、蓝队员的配对，以及两类搭档之间的对应。队伍没有编号，所以不再除以2。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "recursion",
      "modular-arithmetic",
      "process-simulation",
      "pattern-recognition"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "칠판에 수 5가 적혀 있습니다. 한 번의 작업은 지금 적힌 수 n을 'n² + 2를 17로 나눈 나머지'로 바꾸어 쓰는 것입니다. 이 작업을 2024번 한 뒤 칠판에 적혀 있는 수를 구하시오.",
        "hint": "처음 몇 번의 결과를 직접 적어 보세요. 다음 수는 바로 앞의 수만으로 정해지므로, 한 번 나온 수가 다시 나오면 그때부터 같은 순서가 반복됩니다. 처음 수 5는 0번째이고 작업 횟수에 포함하지 않습니다.",
        "working": "1단계: 처음 수를 x₀ = 5라 하고 xₖ₊₁을 xₖ² + 2를 17로 나눈 나머지로 둡니다. 계산하면 x₁ = 27 mod 17 = 10, x₂ = 102 mod 17 = 0, x₃ = 2, x₄ = 6, x₅ = 38 mod 17 = 4, x₆ = 18 mod 17 = 1, x₇ = 3, x₈ = 11, x₉ = 123 mod 17 = 4입니다.\n2단계: x₉ = x₅ = 4이고 다음 수는 바로 앞의 수만으로 정해지므로 x₅부터 4, 1, 3, 11이 반복됩니다. 5, 10, 0, 2, 6은 이 순환에 나오지 않으므로 다시 나오지 않습니다.\n3단계: k ≥ 5이면 xₖ는 (k − 5)를 4로 나눈 나머지가 0, 1, 2, 3일 때 각각 4, 1, 3, 11입니다.\n4단계: k = 2024이면 2024 − 5 = 2019 = 4 × 504 + 3이므로 나머지가 3이고 x₂₀₂₄ = 11입니다.\n5단계(검산): 2024 − 8 = 2016은 4의 배수이므로 x₂₀₂₄는 x₈ = 11과 같습니다. 답은 11입니다."
      },
      "en": {
        "prompt": "The number 5 is written on a board. One operation replaces the current number n with the remainder when n² + 2 is divided by 17. What number is on the board after 2024 operations?",
        "hint": "Write out the first several results by hand. Each number depends only on the previous one, so once a value repeats, the same sequence repeats from there. The starting number 5 is position 0 and is not counted as an operation.",
        "working": "Step 1: Let x_0 = 5 and let x_(k+1) be the remainder of x_k^2 + 2 divided by 17. Then x_1 = 27 mod 17 = 10, x_2 = 102 mod 17 = 0, x_3 = 2, x_4 = 6, x_5 = 38 mod 17 = 4, x_6 = 18 mod 17 = 1, x_7 = 3, x_8 = 11, x_9 = 123 mod 17 = 4.\nStep 2: Since x_9 = x_5 = 4 and each term depends only on the one before it, the block 4, 1, 3, 11 repeats from x_5 on. The values 5, 10, 0, 2, 6 are not in this cycle, so they never return.\nStep 3: For k >= 5, x_k is 4, 1, 3, 11 when (k - 5) has remainder 0, 1, 2, 3 on division by 4.\nStep 4: For k = 2024, 2024 - 5 = 2019 = 4 x 504 + 3, so the remainder is 3 and x_2024 = 11.\nStep 5 (check): 2024 - 8 = 2016 is a multiple of 4, so x_2024 equals x_8 = 11. The answer is 11."
      },
      "zh-Hans": {
        "prompt": "黑板上写着数 5。每次操作把当前的数 n 换成 n² + 2 除以 17 的余数。进行 2024 次操作后，黑板上的数是多少？",
        "hint": "先手算前几次的结果。每个数只由前一个数决定，所以一旦出现重复，之后就会按同样的顺序循环。起始数 5 是第 0 项，不算一次操作。",
        "working": "第 1 步：设 x₀ = 5，xₖ₊₁ 为 xₖ² + 2 除以 17 的余数。依次算得 x₁ = 27 mod 17 = 10，x₂ = 102 mod 17 = 0，x₃ = 2，x₄ = 6，x₅ = 38 mod 17 = 4，x₆ = 18 mod 17 = 1，x₇ = 3，x₈ = 11，x₉ = 123 mod 17 = 4。\n第 2 步：因为 x₉ = x₅ = 4，而每一项只由前一项决定，所以从 x₅ 起 4, 1, 3, 11 循环出现。5, 10, 0, 2, 6 不在这个循环中，以后不会再出现。\n第 3 步：当 k ≥ 5 时，(k − 5) 除以 4 的余数为 0, 1, 2, 3，对应 xₖ 分别为 4, 1, 3, 11。\n第 4 步：k = 2024 时，2024 − 5 = 2019 = 4 × 504 + 3，余数为 3，所以 x₂₀₂₄ = 11。\n第 5 步（检验）：2024 − 8 = 2016 是 4 的倍数，所以 x₂₀₂₄ 与 x₈ = 11 相同。答案是 11。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "diophantine-equation",
      "difference-of-squares",
      "radical"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "등식 y = √(x² + 2x − 143)을 만족하는 정수의 순서쌍 (x, y)는 모두 몇 개인가?",
        "hint": "근호 안을 완전제곱식으로 고치면 (x + 1)² − 144가 됩니다. 제곱근의 값 y는 0 이상이어야 하지만 x + 1은 부호가 자유롭다는 점이 개수를 세는 데 어떤 차이를 만드는지 생각해 보세요.",
        "working": "1단계: x² + 2x − 143 = (x + 1)² − 144이다. 제곱근의 값은 0 이상이므로 y ≥ 0이고 양변을 제곱하면 (x + 1)² − y² = 144이다. k = |x + 1|로 두면 k² − y² = 144이고 k ≥ y ≥ 0이다.\n2단계: 좌변을 인수분해하면 (k − y)(k + y) = 144이다. d = k − y, e = k + y로 두면 de = 144이고, k + y > 0이므로 d > 0이며, y ≥ 0이므로 d ≤ e이다.\n3단계: e − d = 2y는 짝수이므로 d와 e의 홀짝이 같고, 곱 144가 짝수이므로 둘 다 짝수이다. d ≤ e인 짝수 인수쌍은 (2, 72), (4, 36), (6, 24), (8, 18), (12, 12)로 5개이다. (d = 1, 3, 9는 짝이 홀수 또는 홀짝이 달라 제외.)\n4단계: k = (d + e) ÷ 2, y = (e − d) ÷ 2이므로 (k, y) = (37, 35), (20, 16), (15, 9), (13, 5), (12, 0)이다.\n5단계: 각 쌍에서 k > 0이므로 x + 1 = k 또는 x + 1 = −k로 x가 2개씩 나온다. y = 0인 경우(√0 = 0)도 허용되며 y 값은 쌍마다 하나로 정해진다. 따라서 5 × 2 = 10개이다.\n검산: x = 11이면 121 + 22 − 143 = 0이므로 y = 0, x = −13도 169 − 26 − 143 = 0이다. x = 36이면 1296 + 72 − 143 = 1225 = 35²이다. 따라서 답은 10이다."
      },
      "en": {
        "prompt": "How many ordered pairs of integers (x, y) satisfy y = √(x² + 2x − 143)?",
        "hint": "Complete the square under the radical to get (x + 1)² − 144. The root y must be nonnegative, but x + 1 can have either sign. Think about how that affects the count.",
        "working": "Step 1: x² + 2x − 143 = (x + 1)² − 144. A square root is nonnegative, so y ≥ 0, and squaring gives (x + 1)² − y² = 144. Let k = |x + 1|; then k² − y² = 144 with k ≥ y ≥ 0.\nStep 2: Factor: (k − y)(k + y) = 144. Let d = k − y and e = k + y. Then de = 144, d > 0 because k + y > 0, and d ≤ e because y ≥ 0.\nStep 3: e − d = 2y is even, so d and e have the same parity; since 144 is even, both are even. The even pairs with d ≤ e are (2, 72), (4, 36), (6, 24), (8, 18), (12, 12): five pairs. (d = 1, 3, 9 are excluded because the partner would be odd or the parities would differ.)\nStep 4: k = (d + e) ÷ 2 and y = (e − d) ÷ 2, so (k, y) = (37, 35), (20, 16), (15, 9), (13, 5), (12, 0).\nStep 5: Every k is positive, so x + 1 = k or x + 1 = −k gives two values of x for each pair. The case y = 0 is allowed (√0 = 0), and each pair fixes one value of y. The total is 5 × 2 = 10.\nCheck: x = 11 gives 121 + 22 − 143 = 0, so y = 0; x = −13 gives 169 − 26 − 143 = 0. x = 36 gives 1296 + 72 − 143 = 1225 = 35². The answer is 10."
      },
      "zh-Hans": {
        "prompt": "有多少个整数有序数对 (x, y) 满足 y = √(x² + 2x − 143)?",
        "hint": "先把根号内配方,得到 (x + 1)² − 144。平方根 y 必须非负,而 x + 1 的符号不受限制,想一想这一点对计数有什么影响。",
        "working": "第1步:x² + 2x − 143 = (x + 1)² − 144。平方根非负,所以 y ≥ 0,两边平方得 (x + 1)² − y² = 144。令 k = |x + 1|,则 k² − y² = 144,且 k ≥ y ≥ 0。\n第2步:因式分解得 (k − y)(k + y) = 144。设 d = k − y,e = k + y,则 de = 144;因为 k + y > 0,所以 d > 0;因为 y ≥ 0,所以 d ≤ e。\n第3步:e − d = 2y 为偶数,所以 d 与 e 奇偶性相同;又因 144 为偶数,故两者都是偶数。满足 d ≤ e 的偶因数对为 (2, 72)、(4, 36)、(6, 24)、(8, 18)、(12, 12),共 5 对。(d = 1, 3, 9 时,另一个因数为奇数或奇偶性不同,舍去。)\n第4步:k = (d + e) ÷ 2,y = (e − d) ÷ 2,所以 (k, y) = (37, 35)、(20, 16)、(15, 9)、(13, 5)、(12, 0)。\n第5步:每个 k 都为正,所以 x + 1 = k 或 x + 1 = −k,每一对给出 2 个 x。y = 0(√0 = 0)是允许的,每一对只确定一个 y。总数为 5 × 2 = 10。\n检验:x = 11 时 121 + 22 − 143 = 0,故 y = 0;x = −13 时 169 − 26 − 143 = 0;x = 36 时 1296 + 72 − 143 = 1225 = 35²。答案是 10。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "data-and-graph-interpretation",
      "mean"
    ],
    "answer": "507",
    "version": {
      "ko": {
        "prompt": "한 저수지의 수위(cm)를 월요일부터 토요일까지 6일 동안 매일 정오에 기록했다. 수요일의 수위는 480이었다. 전날 기록과 비교한 변화량은 화요일 +35, 수요일 −60, 목요일 +20, 금요일 −15, 토요일 +47이다. (음수는 전날보다 낮아졌다는 뜻이다.) 6일 동안 기록한 수위의 평균을 구하시오.",
        "hint": "수요일 값이 기준입니다. 목요일~토요일은 앞으로 변화량을 더해 가지만, 월요일·화요일은 뒤로 거슬러 가야 합니다. 수요일의 −60은 화요일에서 수요일로 갈 때의 변화임에 유의하세요.",
        "working": "1단계: 기준은 수요일 = 480이다. 변화량은 전날 대비이므로, 화요일 → 수요일 변화가 −60이다. 따라서 화요일 = 480 + 60 = 540이다.\n2단계: 화요일의 변화량이 +35이므로 월요일 = 540 − 35 = 505이다.\n3단계: 앞으로 가면 목요일 = 480 + 20 = 500, 금요일 = 500 − 15 = 485, 토요일 = 485 + 47 = 532이다.\n4단계: 6일의 수위는 505, 540, 480, 500, 485, 532이고 합은 3042이다. 평균은 3042 ÷ 6 = 507이다.\n검산: 수요일과의 차이는 +25, +60, 0, +20, +5, +52이고 합은 162이다. 162 ÷ 6 = 27이므로 평균은 480 + 27 = 507로 같다. 따라서 답은 507이다."
      },
      "en": {
        "prompt": "A reservoir's water level (in cm) was recorded at noon on six consecutive days, Monday through Saturday. The Wednesday level was 480. The change from the previous day's reading was: Tuesday +35, Wednesday −60, Thursday +20, Friday −15, Saturday +47. (A negative change means the level fell.) Find the mean of the six recorded levels.",
        "hint": "Wednesday is your anchor. For Thursday to Saturday you add the changes going forward, but for Monday and Tuesday you must work backward. Note that the −60 is the change from Tuesday to Wednesday.",
        "working": "Step 1: The anchor is Wednesday = 480. Each change is relative to the previous day, so the change from Tuesday to Wednesday is −60. Hence Tuesday = 480 + 60 = 540.\nStep 2: Tuesday's change was +35, so Monday = 540 − 35 = 505.\nStep 3: Going forward, Thursday = 480 + 20 = 500, Friday = 500 − 15 = 485, Saturday = 485 + 47 = 532.\nStep 4: The six levels are 505, 540, 480, 500, 485, 532, with sum 3042. The mean is 3042 ÷ 6 = 507.\nCheck: The differences from Wednesday are +25, +60, 0, +20, +5, +52, which sum to 162. 162 ÷ 6 = 27, so the mean is 480 + 27 = 507, matching. The answer is 507."
      },
      "zh-Hans": {
        "prompt": "某水库从周一到周六连续6天每天正午记录水位(单位:cm)。周三的水位为480。与前一天记录相比的变化量为:周二 +35,周三 −60,周四 +20,周五 −15,周六 +47。(负数表示水位下降。)求这6天所记录水位的平均数。",
        "hint": "以周三为基准。周四到周六向后累加变化量,而周一、周二必须向前倒推。注意 −60 是从周二到周三的变化。",
        "working": "第1步:基准为周三 = 480。变化量是相对前一天的,所以周二到周三的变化为 −60,因此周二 = 480 + 60 = 540。\n第2步:周二的变化量为 +35,所以周一 = 540 − 35 = 505。\n第3步:向后推:周四 = 480 + 20 = 500,周五 = 500 − 15 = 485,周六 = 485 + 47 = 532。\n第4步:6天水位为 505、540、480、500、485、532,总和为 3042,平均数为 3042 ÷ 6 = 507。\n检验:各天与周三的差为 +25、+60、0、+20、+5、+52,总和为 162;162 ÷ 6 = 27,所以平均数为 480 + 27 = 507,结果一致。答案是 507。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "transformation",
      "function",
      "casework"
    ],
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "좌표평면의 점 (x, y)를 각각 다음 점으로 옮기는 변환 여섯 개가 있다. A: (x + 2, y), B: (x − 6, y), C: (−x, y), D: (x, −y), E: (−y, x), F: (2x, 2y). 서로 다른 두 변환 P, Q에 대해, 모든 점 (x, y)에서 P를 먼저 하고 Q를 한 결과가 Q를 먼저 하고 P를 한 결과와 같을 때 P와 Q는 교환가능하다고 한다. 여섯 변환 중 서로 다른 두 변환을 고른 순서 없는 쌍 가운데 교환가능한 쌍은 모두 몇 개인가?",
        "hint": "쌍은 모두 15개입니다. 교환가능함을 보이려면 두 순서의 결과를 문자 x, y로 비교하고, 아님을 보이려면 반례가 되는 점 하나만 찾으면 됩니다. 같은 방향의 평행이동끼리는 어떨까요?",
        "working": "1단계: 쌍은 6C2 = 15개이다. 각 쌍에서 두 순서의 결과를 (x, y)로 계산해 모든 점에서 같으면 교환가능, 한 점이라도 다르면 아니다.\n2단계: A 또는 B가 들어간 9쌍. AB: 둘 다 x축 방향 평행이동이라 어느 순서든 (x − 4, y)로 같다(O). AC: A 후 C는 (−x − 2, y), C 후 A는 (−x + 2, y)로 다르다(X). AD: 어느 순서든 (x + 2, −y)(O). AE: (−y, x + 2)와 (−y + 2, x)(X). AF: (2x + 4, 2y)와 (2x + 2, 2y)(X). BC: (−x + 6, y)와 (−x − 6, y)(X). BD: 어느 순서든 (x − 6, −y)(O). BE: (−y, x − 6)와 (−y − 6, x)(X). BF: (2x − 12, 2y)와 (2x − 6, 2y)(X).\n3단계: C, D, E, F끼리의 6쌍. CD: 어느 순서든 (−x, −y)(O). CE: C 후 E는 (−y, −x), E 후 C는 (y, x)(X). CF: 어느 순서든 (−2x, 2y)(O). DE: D 후 E는 (y, x), E 후 D는 (−y, −x)(X). DF: 어느 순서든 (2x, −2y)(O). EF: 어느 순서든 (−2y, 2x)(O).\n4단계: 교환가능한 쌍은 AB, AD, BD, CD, CF, DF, EF로 7개이다.\n검산: 확대변환 F는 원점을 고정하는 C, D, E와 교환된다. E는 C, D와 교환되지 않으며, 위에서 두 순서를 각각 계산해 확인했다. 반례 점 예: AC는 (1, 0)에서 (−3, 0)과 (1, 0)으로 다르다. 따라서 답은 7이다."
      },
      "en": {
        "prompt": "Six transformations of the coordinate plane each send a point (x, y) to the following point. A: (x + 2, y), B: (x − 6, y), C: (−x, y), D: (x, −y), E: (−y, x), F: (2x, 2y). Two different transformations P and Q commute if, for every point (x, y), applying P and then Q gives the same image as applying Q and then P. Among the unordered pairs of different transformations from these six, how many pairs commute?",
        "hint": "There are 15 pairs. To show a pair commutes, compare both orders symbolically in x and y; to show it does not, one counterexample point is enough. What about two translations in the same direction?",
        "working": "Step 1: There are C(6, 2) = 15 pairs. For each pair, compute both orders on (x, y); the pair commutes only if the results agree for every point, and a single disagreement rules it out.\nStep 2: The 9 pairs involving A or B. AB: both are horizontal translations, so either order gives (x − 4, y) (yes). AC: A then C gives (−x − 2, y), C then A gives (−x + 2, y) (no). AD: either order gives (x + 2, −y) (yes). AE: (−y, x + 2) versus (−y + 2, x) (no). AF: (2x + 4, 2y) versus (2x + 2, 2y) (no). BC: (−x + 6, y) versus (−x − 6, y) (no). BD: either order gives (x − 6, −y) (yes). BE: (−y, x − 6) versus (−y − 6, x) (no). BF: (2x − 12, 2y) versus (2x − 6, 2y) (no).\nStep 3: The 6 pairs among C, D, E, F. CD: either order gives (−x, −y) (yes). CE: C then E gives (−y, −x), E then C gives (y, x) (no). CF: either order gives (−2x, 2y) (yes). DE: D then E gives (y, x), E then D gives (−y, −x) (no). DF: either order gives (2x, −2y) (yes). EF: either order gives (−2y, 2x) (yes).\nStep 4: The commuting pairs are AB, AD, BD, CD, CF, DF, EF, which is 7.\nCheck: the dilation F commutes with every map fixing the origin (C, D, E), while E fails with C and D, as computed directly. Example counterexample for AC: at (1, 0) the two orders give (−3, 0) and (1, 0). The answer is 7."
      },
      "zh-Hans": {
        "prompt": "平面直角坐标系中有六个变换,分别把点 (x, y) 变为:A: (x + 2, y),B: (x − 6, y),C: (−x, y),D: (x, −y),E: (−y, x),F: (2x, 2y)。对两个不同的变换 P、Q,若对每一个点 (x, y),先作 P 再作 Q 的结果都与先作 Q 再作 P 的结果相同,则称 P 与 Q 可交换。在这六个变换中任取两个不同的变换(不计顺序)组成一对,可交换的对共有多少对?",
        "hint": "共有 15 对。要说明可交换,需用 x、y 比较两种顺序的结果;要说明不可交换,只需找一个反例点。同方向的两个平移又如何?",
        "working": "第1步:共有 C(6, 2) = 15 对。对每一对,分别按两种顺序计算 (x, y) 的像;只有对所有点结果都相同才可交换,只要有一个点不同就不可交换。\n第2步:含 A 或 B 的 9 对。AB:都是水平平移,任一顺序都得 (x − 4, y)(是)。AC:先 A 后 C 得 (−x − 2, y),先 C 后 A 得 (−x + 2, y)(否)。AD:任一顺序都得 (x + 2, −y)(是)。AE:(−y, x + 2) 与 (−y + 2, x)(否)。AF:(2x + 4, 2y) 与 (2x + 2, 2y)(否)。BC:(−x + 6, y) 与 (−x − 6, y)(否)。BD:任一顺序都得 (x − 6, −y)(是)。BE:(−y, x − 6) 与 (−y − 6, x)(否)。BF:(2x − 12, 2y) 与 (2x − 6, 2y)(否)。\n第3步:C、D、E、F 之间的 6 对。CD:任一顺序都得 (−x, −y)(是)。CE:先 C 后 E 得 (−y, −x),先 E 后 C 得 (y, x)(否)。CF:任一顺序都得 (−2x, 2y)(是)。DE:先 D 后 E 得 (y, x),先 E 后 D 得 (−y, −x)(否)。DF:任一顺序都得 (2x, −2y)(是)。EF:任一顺序都得 (−2y, 2x)(是)。\n第4步:可交换的对为 AB、AD、BD、CD、CF、DF、EF,共 7 对。\n检验:位似变换 F 与固定原点的 C、D、E 都可交换,而 E 与 C、D 不可交换,已直接算出。AC 的反例:在 (1, 0) 处两种顺序分别得 (−3, 0) 与 (1, 0)。答案是 7。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "tangent-line",
      "special-right-triangle",
      "sector",
      "kite"
    ],
    "answer": "48",
    "version": {
      "ko": {
        "prompt": "점 V에서 나온 두 반직선이 60°의 각을 이루고, 반지름이 6인 원이 이 각의 안쪽에서 두 반직선에 접한다. 접점을 각각 T, P라 하자. 선분 VT, 선분 VP, 그리고 원 위의 두 점 T, P 사이의 호 중 V에 가까운 호로 둘러싸인 영역의 넓이가 양의 정수 a, b에 대해 a√3 − bπ로 나타내어질 때, a + b의 값을 구하시오.",
        "hint": "접선은 접점으로 가는 반지름과 수직입니다. 원의 중심 O와 V를 이으면 60°가 이등분되어 30°-60°-90° 삼각형이 두 개 생깁니다. 사각형 VTOP에서 부채꼴 부분을 빼 보세요. 중심각 ∠TOP는 얼마일까요?",
        "working": "1단계: OT ⊥ VT, OP ⊥ VP이다. V에서 원에 그은 두 접선의 길이는 같고, 삼각형 VTO와 VPO는 합동이다. 따라서 VO는 60°를 이등분하여 ∠TVO = 30°이다.\n2단계: 삼각형 VTO는 30°-60°-90° 삼각형이고 30°의 대변 OT = 6이 짧은 변이므로 VT = 6√3이다. 삼각형 하나의 넓이는 (1 ÷ 2) × 6 × 6√3 = 18√3이고, 두 개를 합친 연 모양 VTOP의 넓이는 36√3이다.\n3단계: 사각형 VTOP의 내각의 합은 360°이므로 ∠TOP = 360° − 60° − 90° − 90° = 120°이다.\n4단계: V에 가까운 호 TP의 중심각이 120°이므로 부채꼴 OTP의 넓이는 (120 ÷ 360) × π × 6² = 12π이다.\n5단계: 구하는 영역은 연 모양에서 부채꼴을 뺀 것이므로 넓이는 36√3 − 12π이다. a = 36, b = 12이므로 a + b = 48이다.\n검산: 36√3 ≈ 62.35이고 12π ≈ 37.70이므로 넓이는 양수(약 24.65)로 타당하다. 따라서 답은 48이다."
      },
      "en": {
        "prompt": "Two rays from a point V form a 60° angle. A circle of radius 6 lies inside this angle and is tangent to both rays, at points T and P. The region bounded by segment VT, segment VP, and the arc TP of the circle that lies closer to V has area a√3 − bπ for positive integers a and b. Find a + b.",
        "hint": "A tangent is perpendicular to the radius at the point of tangency. Joining the centre O to V bisects the 60° angle and creates two 30°-60°-90° triangles. Subtract the sector from the kite VTOP. What is the central angle ∠TOP?",
        "working": "Step 1: OT ⊥ VT and OP ⊥ VP. The two tangent segments from V are equal, so triangles VTO and VPO are congruent, and VO bisects the 60° angle: ∠TVO = 30°.\nStep 2: Triangle VTO is 30°-60°-90° with OT = 6 opposite the 30° angle, so VT = 6√3. Each triangle has area (1 ÷ 2) × 6 × 6√3 = 18√3, so the kite VTOP has area 36√3.\nStep 3: The angles of quadrilateral VTOP sum to 360°, so ∠TOP = 360° − 60° − 90° − 90° = 120°.\nStep 4: The arc TP nearer V has central angle 120°, so sector OTP has area (120 ÷ 360) × π × 6² = 12π.\nStep 5: The required region is the kite minus the sector, with area 36√3 − 12π. So a = 36, b = 12, and a + b = 48.\nCheck: 36√3 ≈ 62.35 and 12π ≈ 37.70, so the area is positive (about 24.65), which is sensible. The answer is 48."
      },
      "zh-Hans": {
        "prompt": "从点 V 引出的两条射线夹角为 60°,一个半径为 6 的圆位于这个角的内部,并与两条射线相切,切点分别为 T、P。由线段 VT、线段 VP 以及圆上较靠近 V 的弧 TP 所围成的区域,其面积可以表示为 a√3 − bπ(a、b 为正整数)。求 a + b。",
        "hint": "切线垂直于过切点的半径。连接圆心 O 与 V,会平分 60° 角,得到两个 30°-60°-90° 三角形。从筝形 VTOP 中减去扇形。圆心角 ∠TOP 是多少?",
        "working": "第1步:OT ⊥ VT,OP ⊥ VP。从 V 引出的两条切线段相等,所以三角形 VTO 与 VPO 全等,VO 平分 60° 角,即 ∠TVO = 30°。\n第2步:三角形 VTO 是 30°-60°-90° 三角形,30° 角所对的边 OT = 6 是短直角边,所以 VT = 6√3。每个三角形面积为 (1 ÷ 2) × 6 × 6√3 = 18√3,两个合起来,筝形 VTOP 的面积为 36√3。\n第3步:四边形 VTOP 的内角和为 360°,所以 ∠TOP = 360° − 60° − 90° − 90° = 120°。\n第4步:靠近 V 的弧 TP 所对的圆心角为 120°,所以扇形 OTP 的面积为 (120 ÷ 360) × π × 6² = 12π。\n第5步:所求区域是筝形减去扇形,面积为 36√3 − 12π。所以 a = 36,b = 12,a + b = 48。\n检验:36√3 ≈ 62.35,12π ≈ 37.70,面积约为 24.65,为正,合理。答案是 48。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "perfect-square",
      "difference-of-squares",
      "parity",
      "optimization"
    ],
    "answer": "931",
    "version": {
      "ko": {
        "prompt": "m − 10과 m + 350이 모두 (0을 포함한 정수의) 완전제곱수가 되는 정수 m 중 가장 큰 값을 구하고, 그 값을 1000으로 나눈 나머지를 구하시오.",
        "hint": "m − 10 = j², m + 350 = k²로 두고 두 식을 빼면 인수분해가 됩니다. 두 인수의 홀짝이 어떻게 되는지 확인한 뒤, 곱이 일정할 때 합이 가장 큰 경우를 찾으세요. 왜 두 인수의 홀짝이 같을까요?",
        "working": "1단계: m − 10 = j², m + 350 = k² (j, k ≥ 0인 정수)로 두면 k² − j² = 360이고 (k − j)(k + j) = 360이다. 360 > 0이고 k + j > 0이므로 k − j도 양수이다.\n2단계: (k + j) − (k − j) = 2j는 짝수이므로 두 인수의 홀짝이 같다. 곱 360이 짝수이므로 둘 다 짝수이다. k − j = 2a, k + j = 2b (a ≤ b)로 두면 ab = 90이고 k = a + b이다.\n3단계: m이 가장 크려면 k가 가장 커야 한다. (a − 1)(b − 1) ≥ 0에서 ab − a − b + 1 ≥ 0이므로 a + b ≤ 90 + 1 = 91이다. 등호는 a = 1, b = 90일 때 성립하며 그때 k = 91, j = b − a = 89이다.\n4단계: m = k² − 350 = 8281 − 350 = 7931이다. 1000으로 나눈 나머지는 931이다.\n검산: m − 10 = 7921 = 89²이고 m + 350 = 8281 = 91²이다. 다른 인수쌍 (a, b) = (2, 45), (3, 30), (5, 18), (6, 15), (9, 10)은 k = 47, 33, 23, 21, 19로 모두 더 작다. 따라서 답은 931이다."
      },
      "en": {
        "prompt": "Let m be the largest integer such that both m − 10 and m + 350 are perfect squares (of integers, 0 allowed). Find the remainder when m is divided by 1000.",
        "hint": "Set m − 10 = j² and m + 350 = k²; subtracting gives something that factors. Check the parity of the two factors, then find the case that makes their sum largest for a fixed product. Why must the two factors have the same parity?",
        "working": "Step 1: Let m − 10 = j² and m + 350 = k² with integers j, k ≥ 0. Then k² − j² = 360, so (k − j)(k + j) = 360. Since 360 > 0 and k + j > 0, k − j is positive too.\nStep 2: (k + j) − (k − j) = 2j is even, so the two factors have the same parity. Their product 360 is even, so both are even. Write k − j = 2a and k + j = 2b with a ≤ b. Then ab = 90 and k = a + b.\nStep 3: To make m largest we need k largest. From (a − 1)(b − 1) ≥ 0 we get ab − a − b + 1 ≥ 0, so a + b ≤ 90 + 1 = 91. Equality holds at a = 1, b = 90, giving k = 91 and j = b − a = 89.\nStep 4: m = k² − 350 = 8281 − 350 = 7931. The remainder on division by 1000 is 931.\nCheck: m − 10 = 7921 = 89² and m + 350 = 8281 = 91². The other pairs (a, b) = (2, 45), (3, 30), (5, 18), (6, 15), (9, 10) give k = 47, 33, 23, 21, 19, all smaller. The answer is 931."
      },
      "zh-Hans": {
        "prompt": "设 m 是使 m − 10 与 m + 350 都是完全平方数(整数的平方,可以为 0)的最大整数。求 m 除以 1000 的余数。",
        "hint": "设 m − 10 = j²,m + 350 = k²,两式相减后可以因式分解。先判断两个因数的奇偶性,再在乘积固定时找出使和最大的情形。为什么这两个因数的奇偶性必相同?",
        "working": "第1步:设 m − 10 = j²,m + 350 = k²(整数 j, k ≥ 0)。则 k² − j² = 360,即 (k − j)(k + j) = 360。因为 360 > 0 且 k + j > 0,所以 k − j 也为正。\n第2步:(k + j) − (k − j) = 2j 为偶数,所以两个因数奇偶性相同。乘积 360 为偶数,故两者都是偶数。写作 k − j = 2a,k + j = 2b(a ≤ b),则 ab = 90,且 k = a + b。\n第3步:要使 m 最大,就要使 k 最大。由 (a − 1)(b − 1) ≥ 0 得 ab − a − b + 1 ≥ 0,所以 a + b ≤ 90 + 1 = 91。等号在 a = 1,b = 90 时成立,此时 k = 91,j = b − a = 89。\n第4步:m = k² − 350 = 8281 − 350 = 7931。除以 1000 的余数为 931。\n检验:m − 10 = 7921 = 89²,m + 350 = 8281 = 91²。其余因数对 (a, b) = (2, 45)、(3, 30)、(5, 18)、(6, 15)、(9, 10) 给出 k = 47、33、23、21、19,都更小。答案是 931。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "similarity",
      "area-ratio",
      "rectangle"
    ],
    "answer": "30",
    "version": {
      "ko": {
        "prompt": "직사각형 PQRS의 변 PQ는 수평이고 아래쪽에 있다. 직사각형 K는 PQRS와 닮았고 대응하는 변끼리 평행하며(방향이 같다), 넓이는 PQRS의 1/4이다. 직사각형 L도 PQRS와 닮았지만 90° 돌려 놓았다. 즉 L의 수평 변은 QR에 대응하고, L의 넓이는 PQRS의 1/9이다. K와 L은 모두 PQRS 안에 있으며 아랫변이 PQ 위에 놓인다. K는 꼭짓점 P에, L은 꼭짓점 Q에 붙어 있고, 두 아랫변은 틈이나 겹침 없이 PQ 전체를 정확히 덮는다. PQRS에서 K와 L이 덮지 않은 부분의 넓이가 138일 때, PQ + QR의 값을 구하시오.",
        "hint": "닮음비는 넓이비의 양의 제곱근이다. 돌려 놓은 L의 수평 변은 PQ가 아니라 QR의 길이에 닮음비를 곱한 값이다.",
        "working": "1단계: PQRS의 넓이를 A라 하면, K와 L은 겹치지 않으므로 덮지 않은 부분의 넓이는 A(1 − 1/4 − 1/9) = (23/36)A이다. 이것이 138이므로 A = 138 × 36/23 = 216이다.\n2단계: PQ = w, QR = h라 하자. K의 닮음비는 √(1/4) = 1/2이므로 K의 수평 변은 w/2이다.\n3단계: L의 닮음비는 √(1/9) = 1/3이다. L은 90° 돌려 놓았으므로 수평 변은 QR에 대응하여 h/3이고, 수직 변은 w/3이다.\n4단계: 두 아랫변이 PQ를 정확히 덮으므로 w/2 + h/3 = w이다. 따라서 h/3 = w/2, 곧 h = 3w/2이다.\n5단계: wh = 216에 대입하면 (3/2)w² = 216, w² = 144, w = 12(길이는 양수)이고 h = 18이다.\n6단계: 검산. K는 6 × 9로 넓이 54 = 216/4이고, L은 수평 6, 수직 4로 넓이 24 = 216/9이다. 6 + 6 = 12 = PQ이다. 높이 9와 4는 모두 18 이하이므로 PQRS 안에 들어가고, K와 L은 가로로 이웃하므로 겹치지 않는다. 덮이지 않은 넓이는 216 − 54 − 24 = 138이다. 따라서 PQ + QR = 12 + 18 = 30이다."
      },
      "en": {
        "prompt": "In rectangle PQRS, side PQ is horizontal and at the bottom. Rectangle K is similar to PQRS with the same orientation (corresponding sides parallel) and has 1/4 of the area of PQRS. Rectangle L is also similar to PQRS but turned through 90°: its horizontal sides correspond to side QR, and its area is 1/9 of the area of PQRS. Both K and L lie inside PQRS with their bottom sides on PQ. K touches vertex P and L touches vertex Q, and their bottom sides together cover PQ exactly, with no gap and no overlap. The part of PQRS not covered by K or L has area 138. Find PQ + QR.",
        "hint": "The scale factor of similar figures is the positive square root of the area ratio. The horizontal side of the turned rectangle L comes from QR, not from PQ.",
        "working": "Step 1: Let the area of PQRS be A. K and L do not overlap, so the uncovered area is A(1 − 1/4 − 1/9) = (23/36)A. This equals 138, so A = 138 × 36/23 = 216.\nStep 2: Let PQ = w and QR = h. K has scale factor √(1/4) = 1/2, so its horizontal side is w/2.\nStep 3: L has scale factor √(1/9) = 1/3. Since L is turned through 90°, its horizontal side corresponds to QR and equals h/3, and its vertical side is w/3.\nStep 4: The two bottom sides cover PQ exactly, so w/2 + h/3 = w. Hence h/3 = w/2, that is, h = 3w/2.\nStep 5: Substituting into wh = 216 gives (3/2)w² = 216, so w² = 144 and w = 12 (a length is positive). Then h = 18.\nStep 6: Check. K is 6 by 9 with area 54 = 216/4. L has horizontal side 6 and vertical side 4, with area 24 = 216/9. Also 6 + 6 = 12 = PQ. Heights 9 and 4 are at most 18, so both fit inside PQRS, and they sit side by side so they do not overlap. The uncovered area is 216 − 54 − 24 = 138. Therefore PQ + QR = 12 + 18 = 30."
      },
      "zh-Hans": {
        "prompt": "矩形PQRS的边PQ水平且在下方。矩形K与PQRS相似且方向相同(对应边平行),面积为PQRS面积的1/4。矩形L也与PQRS相似,但旋转了90°,即L的水平边对应QR,其面积为PQRS面积的1/9。K与L都在PQRS内部,下边落在PQ上。K贴着顶点P,L贴着顶点Q,两条下边恰好无缝隙、无重叠地盖住整条PQ。PQRS中未被K和L覆盖的部分面积为138。求PQ + QR的值。",
        "hint": "相似图形的相似比等于面积比的正平方根。旋转后的矩形L,其水平边来自QR,而不是PQ。",
        "working": "第1步:设PQRS的面积为A。K与L不重叠,所以未覆盖部分面积为A(1 − 1/4 − 1/9) = (23/36)A。它等于138,故A = 138 × 36/23 = 216。\n第2步:设PQ = w,QR = h。K的相似比为√(1/4) = 1/2,所以K的水平边为w/2。\n第3步:L的相似比为√(1/9) = 1/3。L旋转了90°,其水平边对应QR,长为h/3,竖直边为w/3。\n第4步:两条下边恰好盖住PQ,所以w/2 + h/3 = w,于是h/3 = w/2,即h = 3w/2。\n第5步:代入wh = 216,得(3/2)w² = 216,w² = 144,长度为正,故w = 12,h = 18。\n第6步:检验。K为6 × 9,面积54 = 216/4;L水平边6、竖直边4,面积24 = 216/9;6 + 6 = 12 = PQ。高度9和4都不超过18,所以都在PQRS内部,且两者左右相邻,不重叠。未覆盖面积为216 − 54 − 24 = 138。因此PQ + QR = 12 + 18 = 30。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "independent-events",
      "quadratic",
      "casework"
    ],
    "answer": "42",
    "version": {
      "ko": {
        "prompt": "한 선수가 최대 세 번까지 슛을 시도하며, 성공을 두 번 채우면 즉시 멈춘다. 첫 번째 시도의 성공 확률은 1/5이고, 두 번째와 세 번째 시도의 성공 확률은 모두 같은 미지의 값 p(0 < p < 1)이다. 모든 시도는 서로 독립이다. 이 선수가 성공을 두 번 채울 확률이 정확히 1/2일 때, p = (√a − b)/c로 쓸 수 있다. 여기서 a는 제곱인수가 없는 양의 정수이고 b, c는 양의 정수이다. a + b + c의 값을 구하시오.",
        "hint": "멈춤 규칙은 확률을 바꾸지 않는다. 세 번을 모두 시도한다고 가정하고 성공이 두 번 이상일 확률을 첫 시도의 결과로 나누어 계산하라.",
        "working": "1단계: 멈추더라도 세 번을 모두 시도한다고 가정해도 '성공이 2번 이상'이라는 사건은 같다. 이미 2번 성공해서 멈춘 경우는 남은 시도 결과와 무관하게 성립하기 때문이다.\n2단계: 첫 시도가 성공(확률 1/5)이면 나머지 두 번 중 적어도 한 번 성공해야 하므로 확률은 1 − (1 − p)² = 2p − p²이다.\n3단계: 첫 시도가 실패(확률 4/5)이면 나머지 두 번 모두 성공해야 하므로 확률은 p²이다.\n4단계: 전체 확률은 (1/5)(2p − p²) + (4/5)p² = (2p + 3p²)/5이다. 이것이 1/2이므로 6p² + 4p − 5 = 0이다.\n5단계: 근의 공식에서 p = (−4 ± √136)/12 = (−2 ± √34)/6이다. 음수인 근은 버리고 p = (√34 − 2)/6 ≈ 0.638로 0 < p < 1을 만족한다.\n6단계: √a의 계수가 1이고 a는 제곱인수가 없어야 하므로 a = 34, b = 2, c = 6으로 유일하게 정해진다(34 = 2 × 17은 제곱인수가 없다). 따라서 a + b + c = 42이다.\n7단계: 검산. 2p + 3p² ≈ 1.277 + 1.223 = 2.500이므로 (2p + 3p²)/5 = 0.5이다."
      },
      "en": {
        "prompt": "A player takes up to three shots and stops as soon as two shots have been made. The first shot is made with probability 1/5, and the second and third shots are each made with the same unknown probability p, where 0 < p < 1. All shots are independent. The probability that the player makes two shots is exactly 1/2. Then p can be written as (√a − b)/c, where a is a squarefree positive integer and b and c are positive integers. Find a + b + c.",
        "hint": "The stopping rule does not change the probability. Imagine all three shots are taken, and split the probability of at least two makes according to the first shot.",
        "working": "Step 1: Even if the player stops early, the event 'at least two shots made' is the same as if all three shots were taken, because if two makes have already happened, the remaining shots do not matter.\nStep 2: If the first shot is made (probability 1/5), at least one of the other two must be made, with probability 1 − (1 − p)² = 2p − p².\nStep 3: If the first shot is missed (probability 4/5), both of the other two must be made, with probability p².\nStep 4: The total probability is (1/5)(2p − p²) + (4/5)p² = (2p + 3p²)/5. Setting this equal to 1/2 gives 6p² + 4p − 5 = 0.\nStep 5: By the quadratic formula, p = (−4 ± √136)/12 = (−2 ± √34)/6. The negative root is rejected, so p = (√34 − 2)/6 ≈ 0.638, which satisfies 0 < p < 1.\nStep 6: With the coefficient of √a equal to 1 and a squarefree, the form is unique: a = 34 (34 = 2 × 17 is squarefree), b = 2, c = 6. So a + b + c = 42.\nStep 7: Check. 2p + 3p² ≈ 1.277 + 1.223 = 2.500, so (2p + 3p²)/5 = 0.5."
      },
      "zh-Hans": {
        "prompt": "一名球员最多投三次篮,一旦投中两球就立即停止。第一次投篮命中的概率为1/5,第二次和第三次投篮命中的概率相同,均为未知数p(0 < p < 1)。所有投篮相互独立。已知该球员投中两球的概率恰好为1/2,则p可以写成(√a − b)/c,其中a是无平方因子的正整数,b、c为正整数。求a + b + c的值。",
        "hint": "停止规则不会改变概率。设想三次投篮全部进行,再按第一次的结果分情况计算“至少投中两球”的概率。",
        "working": "第1步:即使提前停止,“至少投中两球”这个事件与三次全部投完时相同,因为已经投中两球后,剩余的投篮结果不再影响该事件。\n第2步:若第一次投中(概率1/5),则其余两次中至少要投中一次,概率为1 − (1 − p)² = 2p − p²。\n第3步:若第一次未投中(概率4/5),则其余两次必须都投中,概率为p²。\n第4步:总概率为(1/5)(2p − p²) + (4/5)p² = (2p + 3p²)/5。令其等于1/2,得6p² + 4p − 5 = 0。\n第5步:由求根公式,p = (−4 ± √136)/12 = (−2 ± √34)/6。负根舍去,所以p = (√34 − 2)/6 ≈ 0.638,满足0 < p < 1。\n第6步:√a的系数为1且a无平方因子时,表示唯一:a = 34(34 = 2 × 17无平方因子),b = 2,c = 6。故a + b + c = 42。\n第7步:检验。2p + 3p² ≈ 1.277 + 1.223 = 2.500,所以(2p + 3p²)/5 = 0.5。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "number-base",
      "modular-arithmetic",
      "counting-integers-in-a-range"
    ],
    "answer": "760",
    "version": {
      "ko": {
        "prompt": "b진법에서 숫자 1144가 나타내는 수가 8의 배수가 되는 정수 b의 개수를 구하시오. 단, 이 숫자의 모든 자릿수가 b진법에서 허용되도록 5 ≤ b ≤ 2030으로 한다.",
        "hint": "수의 값은 b³ + b² + 4b + 4이고 (b + 1)(b² + 4)로 인수분해된다. b가 홀수일 때와 짝수일 때로 나누어 2의 거듭제곱 약수를 세어 보라. 짝수일 때 b² + 4의 2의 지수가 b에 따라 달라진다.",
        "working": "1단계: 1144의 값은 b³ + b² + 4b + 4 = b²(b + 1) + 4(b + 1) = (b + 1)(b² + 4)이다. 이 수가 8의 배수일 조건을 찾는다.\n2단계: b가 홀수이면 b + 1은 짝수이고 b² + 4는 홀수이다. 따라서 2의 지수는 b + 1의 것과 같고, 8의 배수가 되려면 b + 1이 8의 배수여야 하므로 b ≡ 7 (mod 8)이다.\n3단계: b = 2k(짝수)이면 곱은 (2k + 1) × 4(k² + 1)이고 2k + 1은 홀수이다. k가 짝수이면 k² + 1은 홀수여서 2의 지수가 2뿐이라 실패한다. k가 홀수이면 k² + 1 ≡ 2 (mod 4)이므로 k² + 1에서 2가 정확히 한 번 나와 전체 2의 지수가 3이 되어 성공한다.\n4단계: k가 홀수인 것은 b ≡ 2 (mod 4), 즉 b ≡ 2 또는 6 (mod 8)이다. 합치면 조건은 b ≡ 2, 6, 7 (mod 8)이다.\n5단계: 1부터 2024까지는 8개씩 묶음이 253개이고 묶음마다 3개이므로 759개이다. 2025~2030은 나머지 1~6에 해당하며 그중 2와 6이 조건을 만족하므로 2개 더해 761개이다.\n6단계: 5 미만인 b = 1, 2, 3, 4 중 조건을 만족하는 것은 b = 2뿐이므로 1개를 뺀다. 761 − 1 = 760이다.\n7단계: 검산. 컴퓨터 없이도 b = 7 (7 mod 8 = 7): 8 × 53 = 424로 8의 배수, b = 6: 7 × 40 = 280 = 8 × 35로 8의 배수, b = 8: 9 × 68 = 612는 8의 배수가 아니다. 모두 위 판정과 일치한다."
      },
      "en": {
        "prompt": "Find the number of integers b for which the base-b numeral 1144 represents a multiple of 8. Take 5 ≤ b ≤ 2030, so that every digit of the numeral is allowed in base b.",
        "hint": "The value is b³ + b² + 4b + 4, which factors as (b + 1)(b² + 4). Split into b odd and b even and count powers of 2. For even b, the power of 2 in b² + 4 depends on b.",
        "working": "Step 1: The value of 1144 in base b is b³ + b² + 4b + 4 = b²(b + 1) + 4(b + 1) = (b + 1)(b² + 4). We find when this is divisible by 8.\nStep 2: If b is odd, b + 1 is even and b² + 4 is odd. So the power of 2 comes from b + 1 alone, and we need 8 | b + 1, i.e. b ≡ 7 (mod 8).\nStep 3: If b = 2k is even, the product is (2k + 1) × 4(k² + 1), and 2k + 1 is odd. If k is even, k² + 1 is odd, so only 2² divides the product, which fails. If k is odd, then k² + 1 ≡ 2 (mod 4), so k² + 1 contributes exactly one factor of 2 and the total power is 2³, which works.\nStep 4: k odd means b ≡ 2 (mod 4), i.e. b ≡ 2 or 6 (mod 8). Altogether the condition is b ≡ 2, 6, 7 (mod 8).\nStep 5: From 1 to 2024 there are 253 blocks of 8, each with 3 good values, giving 759. The numbers 2025 to 2030 have residues 1 to 6, of which 2 and 6 are good, adding 2 for 761.\nStep 6: Among b = 1, 2, 3, 4 (below the allowed range), only b = 2 satisfies the residue condition, so subtract 1: 761 − 1 = 760.\nStep 7: Check. b = 7: 8 × 53 = 424 is a multiple of 8. b = 6: 7 × 40 = 280 = 8 × 35 is a multiple of 8. b = 8: 9 × 68 = 612 is not a multiple of 8. All agree with the rule."
      },
      "zh-Hans": {
        "prompt": "求使b进制数1144所表示的数是8的倍数的整数b的个数。取5 ≤ b ≤ 2030,以保证该数的每个数字在b进制中都合法。",
        "hint": "该数的值为b³ + b² + 4b + 4,可分解为(b + 1)(b² + 4)。分b为奇数和偶数两种情况,数一数因数2的个数。b为偶数时,b² + 4中2的指数随b而变。",
        "working": "第1步:b进制数1144的值为b³ + b² + 4b + 4 = b²(b + 1) + 4(b + 1) = (b + 1)(b² + 4)。我们求它何时被8整除。\n第2步:若b为奇数,则b + 1为偶数而b² + 4为奇数,2的幂只来自b + 1,需要8 | b + 1,即b ≡ 7 (mod 8)。\n第3步:若b = 2k为偶数,乘积为(2k + 1) × 4(k² + 1),其中2k + 1为奇数。k为偶数时,k² + 1为奇数,乘积只含2²,不满足。k为奇数时,k² + 1 ≡ 2 (mod 4),k² + 1恰含一个因数2,总共含2³,满足。\n第4步:k为奇数即b ≡ 2 (mod 4),也就是b ≡ 2或6 (mod 8)。合起来条件为b ≡ 2, 6, 7 (mod 8)。\n第5步:1到2024共有253组每组8个数,每组3个满足,共759个。2025到2030的余数为1到6,其中2和6满足,再加2个,共761个。\n第6步:b = 1, 2, 3, 4(不在范围内)中只有b = 2满足余数条件,应减去1:761 − 1 = 760。\n第7步:检验。b = 7:8 × 53 = 424是8的倍数;b = 6:7 × 40 = 280 = 8 × 35是8的倍数;b = 8:9 × 68 = 612不是8的倍数。均与判别规则一致。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "geometric-sequence",
      "divisibility",
      "optimization"
    ],
    "answer": "567",
    "version": {
      "ko": {
        "prompt": "양의 정수 a, c가 a < 504 < c를 만족하고 a, 504, c가 이 순서로 등비수열을 이룬다. 이때 c의 최솟값을 구하시오.",
        "hint": "공비를 기약분수 m/n (m > n, 서로소)으로 쓰면 504m/n과 504n/m이 모두 정수이다. 따라서 m과 n은 모두 504의 약수이고, 서로소이므로 곱 mn도 504의 약수이다.",
        "working": "1단계: 공비를 r = c/504 > 1이라 하자. a와 c가 정수이므로 r은 유리수이고, 기약분수 m/n (m > n ≥ 1, gcd(m, n) = 1)로 쓸 수 있다. c = 504m/n이므로 c를 최소로 하려면 r을 최소로 해야 한다.\n2단계: c = 504m/n이 정수이고 gcd(m, n) = 1이므로 n | 504이다. a = 504n/m이 정수이므로 m | 504이다. m, n이 서로소인 두 약수이므로 곱 mn도 504의 약수이고, 특히 mn ≤ 504이다.\n3단계: 504 = 2³ × 3² × 7이므로 약수는 1, 2, 3, 4, 6, 7, 8, 9, 12, 14, 18, 21, 24, 28, 36, 42, 56, 63, 72, 84, 126, 168, 252, 504이다. m = n + 1인 서로소 약수 쌍 중 비가 가장 작은 것은 n이 가장 큰 쌍인데, 연속한 두 약수는 (8, 9)가 가장 크다(그다음 연속한 쌍이 없다). 이때 r = 9/8이다.\n4단계: r < 9/8이라고 하자. n < m이고 mn ≤ 504이므로 n² < 504, 곧 n ≤ 22이다. m − n = 1이면 연속한 약수 쌍이어야 하므로 (8, 9)보다 비가 작을 수 없다. m − n ≥ 2이면 m/n ≥ 1 + 2/n ≥ 1 + 2/22 이지만 r < 9/8이려면 n > 16이어야 하고, 17 ≤ n ≤ 22인 약수는 18과 21뿐이다. n = 18이면 m은 19 또는 20이어야 하나 둘 다 504의 약수가 아니고, n = 21이면 m은 22 또는 23이어야 하나 역시 아니다. 따라서 r의 최솟값은 9/8이다.\n5단계: c = 504 × 9/8 = 567이고 a = 504 × 8/9 = 448이다.\n6단계: 검산. 448 × 567 = 254016 = 504²이므로 a, 504, c가 등비수열이고 448 < 504 < 567이다. 공비 9/8보다 작은 다른 기약분수 공비는 위에서 불가능함을 보였으므로 최솟값은 567이다."
      },
      "en": {
        "prompt": "Positive integers a and c satisfy a < 504 < c, and a, 504, c form a geometric sequence in that order. Find the smallest possible value of c.",
        "hint": "Write the common ratio in lowest terms as m/n with m > n. Then 504m/n and 504n/m are both integers, so m and n both divide 504; because they are coprime, their product mn also divides 504.",
        "working": "Step 1: Let the ratio be r = c/504 > 1. Since a and c are integers, r is rational, so r = m/n in lowest terms with m > n ≥ 1. Since c = 504m/n, minimizing c means minimizing r.\nStep 2: c = 504m/n is an integer and gcd(m, n) = 1, so n | 504. a = 504n/m is an integer, so m | 504. As m and n are coprime divisors, mn also divides 504, so mn ≤ 504.\nStep 3: 504 = 2³ × 3² × 7, whose divisors are 1, 2, 3, 4, 6, 7, 8, 9, 12, 14, 18, 21, 24, 28, 36, 42, 56, 63, 72, 84, 126, 168, 252, 504. The pair m = n + 1 with the smallest ratio has the largest n; the largest consecutive pair of divisors is (8, 9), giving r = 9/8.\nStep 4: Suppose r < 9/8. Then n < m and mn ≤ 504 give n² < 504, so n ≤ 22. If m − n = 1, we need consecutive divisors, and none give a ratio below that of (8, 9). If m − n ≥ 2, then r < 9/8 forces n > 16, and the only divisors with 17 ≤ n ≤ 22 are 18 and 21. For n = 18, m would be 19 or 20, neither dividing 504; for n = 21, m would be 22 or 23, also not divisors. So the minimum ratio is 9/8.\nStep 5: Then c = 504 × 9/8 = 567 and a = 504 × 8/9 = 448.\nStep 6: Check. 448 × 567 = 254016 = 504², so a, 504, c is geometric, and 448 < 504 < 567. No smaller ratio is possible by Step 4, so the minimum of c is 567."
      },
      "zh-Hans": {
        "prompt": "正整数a、c满足a < 504 < c,且a、504、c依次成等比数列。求c的最小可能值。",
        "hint": "把公比写成最简分数m/n(m > n),则504m/n与504n/m都是整数,所以m和n都整除504;又因二者互素,它们的乘积mn也整除504。",
        "working": "第1步:设公比r = c/504 > 1。a、c为整数,所以r为有理数,可写成最简分数m/n(m > n ≥ 1)。因c = 504m/n,要使c最小就要使r最小。\n第2步:c = 504m/n为整数且gcd(m, n) = 1,故n | 504;a = 504n/m为整数,故m | 504。m、n是互素的两个约数,所以mn也整除504,特别地mn ≤ 504。\n第3步:504 = 2³ × 3² × 7,其约数为1, 2, 3, 4, 6, 7, 8, 9, 12, 14, 18, 21, 24, 28, 36, 42, 56, 63, 72, 84, 126, 168, 252, 504。满足m = n + 1且比值最小的数对对应最大的n;相邻约数对中最大的是(8, 9),此时r = 9/8。\n第4步:假设r < 9/8。由n < m与mn ≤ 504得n² < 504,所以n ≤ 22。若m − n = 1,则需要相邻的两个约数,其比值不会小于(8, 9)的比值。若m − n ≥ 2,则r < 9/8要求n > 16,而满足17 ≤ n ≤ 22的约数只有18和21。n = 18时m只能是19或20,都不是504的约数;n = 21时m只能是22或23,同样不是约数。所以最小公比为9/8。\n第5步:于是c = 504 × 9/8 = 567,a = 504 × 8/9 = 448。\n第6步:检验。448 × 567 = 254016 = 504²,所以a、504、c成等比数列,且448 < 504 < 567。由第4步知不存在更小的公比,故c的最小值为567。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "arrangements-with-restrictions",
      "extremal-argument",
      "optimization"
    ],
    "answer": "286",
    "version": {
      "ko": {
        "prompt": "집합 {1, 2, 3, …, 1000}에서 몇 개의 수를 골라, 고른 수 중 어떤 두 수의 차도 1, 2, 6이 아니도록 한다. 고를 수 있는 수의 개수의 최댓값을 구하시오.",
        "hint": "고른 수를 작은 것부터 x₁ < x₂ < … 로 놓고 이웃한 수의 간격을 보라. 간격은 3 이상이며 6이 아니고, 연속한 두 간격이 모두 3일 수는 없다. 그러면 한 칸 건너뛴 두 수의 차는 얼마 이상인가?",
        "working": "1단계: 고른 수를 x₁ < x₂ < … < x_k라 하자. 이웃한 수의 차(간격)는 1, 2가 아니므로 3 이상이고, 6도 아니다.\n2단계: 연속한 두 간격의 합 x_{i+2} − x_i는 3 + 3 = 6 이상이다. 합이 6이려면 두 간격이 모두 3이어야 하는데, 이때 x_i와 x_{i+2}의 차가 6이 되어 금지된다. 따라서 x_{i+2} − x_i ≥ 7이다.\n3단계: 상계. k = 287이면 x₂₈₇ ≥ x₁ + 143 × 7 ≥ 1 + 1001 = 1002 > 1000이므로 불가능하다. 따라서 k ≤ 286이다.\n4단계: 구성. 간격을 3, 4, 3, 4, …로 하여 1, 4, 8, 11, 15, 18, …을 고른다. 일반항은 x_{2j+1} = 7j + 1, x_{2j} = 7j − 3이다. x₂₈₆ = 7 × 143 − 3 = 998 ≤ 1000이므로 286개를 고를 수 있다.\n5단계: 구성이 조건을 만족함을 확인한다. 이웃한 수의 차는 3 또는 4이다. 한 칸 건너뛴 두 수의 차는 항상 7이고, 더 멀리 떨어진 두 수의 차는 7 이상이며 이웃하지 않는다. 따라서 어떤 두 수의 차도 1, 2, 6이 아니다.\n6단계: 검산. 이 수열은 1, 4, 8, 11, 15이므로 차는 3, 7, 10, 14, 4, 7, 11, 3, 7, 4 등이고 1, 2, 6은 없다. 최댓값은 286이다."
      },
      "en": {
        "prompt": "From the set {1, 2, 3, …, 1000}, some numbers are chosen so that no two chosen numbers differ by 1, 2, or 6. Find the maximum possible number of chosen numbers.",
        "hint": "List the chosen numbers in increasing order x₁ < x₂ < … and look at consecutive gaps. Each gap is at least 3 and not 6, and two consecutive gaps cannot both equal 3. How far apart must numbers two places apart be?",
        "working": "Step 1: Let the chosen numbers be x₁ < x₂ < … < x_k. Consecutive gaps are not 1 or 2, so each is at least 3, and no gap equals 6.\nStep 2: Two consecutive gaps sum to x_{i+2} − x_i ≥ 3 + 3 = 6. A sum of 6 would require both gaps to be 3, but then x_i and x_{i+2} differ by 6, which is forbidden. Hence x_{i+2} − x_i ≥ 7.\nStep 3: Upper bound. If k = 287, then x₂₈₇ ≥ x₁ + 143 × 7 ≥ 1 + 1001 = 1002 > 1000, which is impossible. So k ≤ 286.\nStep 4: Construction. Use gaps 3, 4, 3, 4, …, choosing 1, 4, 8, 11, 15, 18, …. The general terms are x_{2j+1} = 7j + 1 and x_{2j} = 7j − 3. Since x₂₈₆ = 7 × 143 − 3 = 998 ≤ 1000, we can choose 286 numbers.\nStep 5: The construction is valid. Consecutive differences are 3 or 4. Numbers two places apart always differ by exactly 7, and numbers farther apart differ by more than 7. So no two numbers differ by 1, 2, or 6.\nStep 6: Check. The sequence 1, 4, 8, 11, 15 has differences 3, 7, 10, 14, 4, 7, 11, 3, 7, 4, and so on, with none equal to 1, 2, or 6. The maximum is 286."
      },
      "zh-Hans": {
        "prompt": "从集合{1, 2, 3, …, 1000}中选取若干个数,使得所选的任意两个数之差都不是1、2或6。求所选数的个数的最大可能值。",
        "hint": "把所选的数从小到大排成x₁ < x₂ < …,观察相邻间隔。每个间隔至少为3且不等于6,并且相邻两个间隔不能都等于3。隔一个位置的两数至少相差多少?",
        "working": "第1步:设所选的数为x₁ < x₂ < … < x_k。相邻两数之差不是1或2,所以至少为3,且不等于6。\n第2步:相邻两个间隔之和x_{i+2} − x_i ≥ 3 + 3 = 6。若和为6,则两个间隔都是3,此时x_i与x_{i+2}之差为6,被禁止。因此x_{i+2} − x_i ≥ 7。\n第3步:上界。若k = 287,则x₂₈₇ ≥ x₁ + 143 × 7 ≥ 1 + 1001 = 1002 > 1000,不可能。所以k ≤ 286。\n第4步:构造。取间隔为3, 4, 3, 4, …,即选1, 4, 8, 11, 15, 18, …。通项为x_{2j+1} = 7j + 1,x_{2j} = 7j − 3。由于x₂₈₆ = 7 × 143 − 3 = 998 ≤ 1000,可以选出286个数。\n第5步:验证构造合法。相邻两数之差为3或4;隔一个位置的两数之差恒为7,更远的两数之差大于7。所以任意两数之差都不是1、2或6。\n第6步:检验。数列1, 4, 8, 11, 15中的差为3, 7, 10, 14, 4, 7, 11, 3, 7, 4等,没有1、2或6。最大值为286。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "arithmetic-sequence",
      "system-of-equations"
    ],
    "answer": "19",
    "version": {
      "ko": {
        "prompt": "5×5 배열의 각 행을 왼쪽에서 오른쪽으로, 각 열을 위에서 아래로 읽을 때 모두 등차수열이 되도록 수를 채웁니다. a(1,1)=1, a(1,5)=13, a(5,1)=9, a(2,2)=7일 때 a(4,3)의 값을 구하시오.",
        "hint": "a(5,5)=x로 두세요. 다섯째 행에서 a(5,2)를 구한 뒤, 둘째 열의 등차 성질과 a(2,2)=7을 이용해 x를 정하세요.",
        "working": "1단계: 첫 행은 1에서 13까지 4칸 간격이므로 공차가 3이고 a(1,2)=4, a(1,3)=7입니다. 첫 열은 1에서 9까지 4칸 간격이므로 공차가 2이고 a(2,1)=3입니다.\n2단계: a(5,5)=x라 둡니다. 다섯째 행은 9에서 x까지 4칸에 걸친 등차수열이므로 a(5,2)=9+(x−9)/4입니다. 둘째 열도 등차수열이고 a(1,2)=4, a(5,2)=9+(x−9)/4이므로 a(2,2)=4+((9+(x−9)/4)−4)/4입니다.\n3단계: a(2,2)=7을 대입하면 7=4+(x+11)/16이므로 x=37입니다. 이 식은 배열이 주어진 네 조건을 만족하려면 반드시 성립해야 하므로 오른쪽 아래 값이 유일하게 정해집니다.\n4단계: 셋째 열은 a(1,3)=7에서 a(5,3)=9+2(37−9)/4=23까지 4칸에 걸친 등차수열입니다. 따라서 a(4,3)=7+3·(23−7)/4=19입니다.\n검산: 배열은 [1,4,7,10,13], [3,7,11,15,19], [5,10,15,20,25], [7,13,19,25,31], [9,16,23,30,37]로 완성됩니다. 모든 행과 열이 등차수열이며 주어진 값과 a(4,3)=19가 맞습니다."
      },
      "en": {
        "prompt": "Fill a 5×5 array so that every row, read left to right, and every column, read top to bottom, is an arithmetic sequence. Given a(1,1)=1, a(1,5)=13, a(5,1)=9, and a(2,2)=7, find a(4,3).",
        "hint": "Let a(5,5)=x. Use the bottom row to find a(5,2), then use the arithmetic sequence in column 2 and a(2,2)=7 to determine x.",
        "working": "Step 1: The first row goes from 1 to 13 across four equal intervals, so its common difference is 3 and a(1,2)=4, a(1,3)=7. The first column goes from 1 to 9 across four intervals, so its common difference is 2 and a(2,1)=3.\nStep 2: Let a(5,5)=x. Row 5 is arithmetic from 9 to x across four intervals, so a(5,2)=9+(x−9)/4. Column 2 is also arithmetic, with a(1,2)=4 and bottom entry a(5,2). Hence a(2,2)=4+((9+(x−9)/4)−4)/4.\nStep 3: Since a(2,2)=7, we get 7=4+(x+11)/16, so x=37. This equation is necessary for the array to satisfy the four given conditions, so the bottom-right entry is uniquely determined.\nStep 4: Column 3 is arithmetic from a(1,3)=7 to a(5,3)=9+2(37−9)/4=23 across four intervals. Therefore a(4,3)=7+3·(23−7)/4=19.\nCheck: The completed array is [1,4,7,10,13], [3,7,11,15,19], [5,10,15,20,25], [7,13,19,25,31], [9,16,23,30,37]. Every row and column is arithmetic, and the given entries and a(4,3)=19 all match."
      },
      "zh-Hans": {
        "prompt": "在一个 5×5 数表中，每一行从左到右、每一列从上到下都是等差数列。已知 a(1,1)=1、a(1,5)=13、a(5,1)=9、a(2,2)=7，求 a(4,3)。",
        "hint": "设 a(5,5)=x。先利用第五行求出 a(5,2)，再根据第二列是等差数列以及 a(2,2)=7 求出 x。",
        "working": "第1步：第一行从1到13跨越4个相等间隔，所以公差为3，a(1,2)=4、a(1,3)=7。第一列从1到9跨越4个间隔，所以公差为2，a(2,1)=3。\n第2步：设 a(5,5)=x。第五行是从9到x跨越4个间隔的等差数列，因此 a(5,2)=9+(x−9)/4。第二列也为等差数列，首项 a(1,2)=4、末项为 a(5,2)，所以 a(2,2)=4+((9+(x−9)/4)−4)/4。\n第3步：由 a(2,2)=7 得 7=4+(x+11)/16，因此 x=37。该等式是数表满足四个已知条件的必要条件，所以右下角的值唯一确定。\n第4步：第三列从 a(1,3)=7 到 a(5,3)=9+2(37−9)/4=23，共有4个间隔且为等差数列。因此 a(4,3)=7+3·(23−7)/4=19。\n检验：完整数表为 [1,4,7,10,13]、[3,7,11,15,19]、[5,10,15,20,25]、[7,13,19,25,31]、[9,16,23,30,37]。每行、每列都是等差数列，已知项和 a(4,3)=19 均符合。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "kite",
      "special-right-triangle",
      "coordinate-geometry",
      "triangle-area"
    ],
    "answer": "24",
    "version": {
      "ko": {
        "prompt": "사각형 PQRS는 연이(kite)로, PQ=PS=4, RQ=RS=4√3이고 ∠PQR=90°입니다. 좌표평면에서 P=(0,0), Q=(4,0)이고 점 R는 x축 위쪽에 있습니다. 직선 SR가 x축과 만나는 점을 T라 할 때, 삼각형 TQR의 넓이는 k√3입니다. k를 구하시오.",
        "hint": "삼각형 PQR의 세 변의 비를 보고 ∠QPR의 크기를 구하세요. 연이는 대각선 PR에 대해 대칭이므로 S의 좌표를 구할 수 있습니다. 그다음 직선 SR가 x축과 이루는 각을 보세요.",
        "working": "1단계: ∠PQR=90°이고 PQ=4, QR=4√3이므로 PR=√(16+48)=8입니다. 세 변의 비가 4 : 4√3 : 8 = 1 : √3 : 2이므로 삼각형 PQR은 30°-60°-90° 삼각형이고, QR 맞은편인 ∠QPR=60°입니다.\n2단계: 연이는 대각선 PR에 대해 대칭이므로 ∠SPR=60°, 즉 ∠QPS=120°입니다. R는 P에서 60° 방향으로 8만큼 떨어져 있어 R=(4, 4√3)이고, 이는 Q 바로 위(QR=4√3)와 일치합니다. S는 P에서 120° 방향으로 4만큼이므로 S=(−2, 2√3)입니다.\n3단계: 검산하면 RS=√(6²+(2√3)²)=√48=4√3이므로 조건에 맞습니다. 직선 SR의 기울기는 2√3/6=√3/3로 x축과 30°를 이룹니다.\n4단계: R의 높이가 4√3이므로 직선 SR를 따라 x축까지 내려가는 수평 거리는 4√3÷(√3/3)=12입니다. 왼쪽으로 가므로 T=(−8,0)입니다. (S는 T와 R 사이에 있고 T에서 S까지 가로 6, 세로 2√3로 기울기가 같습니다.)\n5단계: 삼각형 TQR는 Q에서 직각이고 TQ=12, QR=4√3입니다. 넓이는 ½×12×4√3=24√3이므로 k=24입니다.\n검산: tan∠T=4√3/12=√3/3이므로 ∠T=30°, ∠R=60°로 3단계의 30° 기울기와 일치합니다."
      },
      "en": {
        "prompt": "Quadrilateral PQRS is a kite with PQ=PS=4, RQ=RS=4√3, and ∠PQR=90°. In the coordinate plane, P=(0,0), Q=(4,0), and R lies above the x-axis. Line SR meets the x-axis at T. The area of triangle TQR is k√3. Find k.",
        "hint": "Use the side ratio of triangle PQR to find ∠QPR. A kite is symmetric about diagonal PR, which gives the coordinates of S. Then look at the angle line SR makes with the x-axis.",
        "working": "Step 1: ∠PQR=90°, PQ=4, QR=4√3, so PR=√(16+48)=8. The sides are in ratio 4 : 4√3 : 8 = 1 : √3 : 2, so triangle PQR is a 30°-60°-90° triangle and ∠QPR=60° (opposite QR).\nStep 2: The kite is symmetric about PR, so ∠SPR=60° and ∠QPS=120°. R is 8 units from P in the 60° direction, so R=(4, 4√3), directly above Q at distance QR=4√3, as required. S is 4 units from P in the 120° direction, so S=(−2, 2√3).\nStep 3: Check: RS=√(6²+(2√3)²)=√48=4√3, as required. Line SR has slope 2√3/6=√3/3, so it makes a 30° angle with the x-axis.\nStep 4: R is 4√3 above the x-axis, so the horizontal run from R down line SR to the axis is 4√3÷(√3/3)=12 to the left. Thus T=(−8,0). (S lies between T and R, and from T to S the run is 6 and the rise is 2√3, the same slope.)\nStep 5: Triangle TQR has a right angle at Q with TQ=12 and QR=4√3, so its area is ½×12×4√3=24√3 and k=24.\nCheck: tan∠T=4√3/12=√3/3, so ∠T=30° and ∠R=60°, consistent with the 30° slope in Step 3."
      },
      "zh-Hans": {
        "prompt": "四边形 PQRS 是筝形，PQ=PS=4，RQ=RS=4√3，且 ∠PQR=90°。在坐标平面中，P=(0,0)，Q=(4,0)，点 R 在 x 轴上方。直线 SR 与 x 轴交于点 T。三角形 TQR 的面积为 k√3。求 k。",
        "hint": "由三角形 PQR 的三边之比求出 ∠QPR。筝形关于对角线 PR 对称，由此得到 S 的坐标。然后看直线 SR 与 x 轴所成的角。",
        "working": "第 1 步：∠PQR=90°，PQ=4，QR=4√3，所以 PR=√(16+48)=8。三边之比为 4 : 4√3 : 8 = 1 : √3 : 2，所以三角形 PQR 是 30°-60°-90° 三角形，∠QPR=60°（QR 的对角）。\n第 2 步：筝形关于 PR 对称，所以 ∠SPR=60°，∠QPS=120°。R 在 P 的 60° 方向上，距离 8，故 R=(4, 4√3)，正好在 Q 的正上方，QR=4√3，符合条件。S 在 P 的 120° 方向上，距离 4，故 S=(−2, 2√3)。\n第 3 步：验证：RS=√(6²+(2√3)²)=√48=4√3，符合条件。直线 SR 的斜率为 2√3/6=√3/3，与 x 轴成 30° 角。\n第 4 步：R 在 x 轴上方 4√3 处，沿直线 SR 向左下到 x 轴的水平距离为 4√3÷(√3/3)=12，所以 T=(−8,0)。（S 在 T 与 R 之间，从 T 到 S 水平 6、竖直 2√3，斜率相同。）\n第 5 步：三角形 TQR 在 Q 处为直角，TQ=12，QR=4√3，面积为 ½×12×4√3=24√3，所以 k=24。\n检验：tan∠T=4√3/12=√3/3，所以 ∠T=30°，∠R=60°，与第 3 步的 30° 倾角一致。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "system-of-equations",
      "factoring",
      "diophantine-equation"
    ],
    "answer": "270",
    "version": {
      "ko": {
        "prompt": "정수 a, b, c가 ab+2c=64, ac+2b=57, a+b+c=20을 모두 만족합니다. abc의 값을 구하시오.",
        "hint": "처음 두 식을 빼면 곱의 꼴로 인수분해됩니다. 그 곱이 소수가 되는 점을 이용해 가능한 a의 값을 모두 나열하고, 각 경우를 나머지 식으로 확인하세요.",
        "working": "1단계: 첫째 식에서 둘째 식을 빼면 ab+2c−ac−2b=0+7이므로 a(b−c)−2(b−c)=(a−2)(b−c)=7입니다.\n2단계: 7은 소수이고 a−2, b−c는 정수이므로 (a−2, b−c)=(1,7), (7,1), (−1,−7), (−7,−1)입니다. 즉 a=3, 9, 1, −5의 네 경우뿐입니다.\n3단계: 각 경우에서 b−c와 b+c=20−a를 연립해 b, c를 구합니다.\n a=3: b−c=7, b+c=17 → b=12, c=5. ab+2c=46≠64이므로 탈락.\n a=9: b−c=1, b+c=11 → b=6, c=5. ab+2c=54+10=64, ac+2b=45+12=57이므로 성립.\n a=1: b−c=−7, b+c=19 → b=6, c=13. ab+2c=32≠64이므로 탈락.\n a=−5: b−c=−1, b+c=25 → b=12, c=13. ab+2c=−34≠64이므로 탈락.\n4단계: 조건을 만족하는 정수해는 (a,b,c)=(9,6,5) 하나뿐이므로 abc=9×6×5=270입니다.\n검산: 9×6+2×5=64, 9×5+2×6=57, 9+6+5=20으로 세 식을 모두 만족합니다."
      },
      "en": {
        "prompt": "Integers a, b, c satisfy ab+2c=64, ac+2b=57, and a+b+c=20 simultaneously. Find the value of abc.",
        "hint": "Subtract the first two equations; the difference factors into a product. Since that product is a prime, list every possible value of a, then test each case against the remaining equation.",
        "working": "Step 1: Subtracting the second equation from the first gives ab+2c−ac−2b=64−57=7, so a(b−c)−2(b−c)=(a−2)(b−c)=7.\nStep 2: Since 7 is prime and a−2, b−c are integers, (a−2, b−c)=(1,7), (7,1), (−1,−7), (−7,−1). So a=3, 9, 1, or −5.\nStep 3: For each case, solve b−c together with b+c=20−a.\n a=3: b−c=7, b+c=17 gives b=12, c=5. But ab+2c=46≠64, rejected.\n a=9: b−c=1, b+c=11 gives b=6, c=5. Then ab+2c=54+10=64 and ac+2b=45+12=57, so it works.\n a=1: b−c=−7, b+c=19 gives b=6, c=13. But ab+2c=32≠64, rejected.\n a=−5: b−c=−1, b+c=25 gives b=12, c=13. But ab+2c=−34≠64, rejected.\nStep 4: The only integer solution is (a,b,c)=(9,6,5), so abc=9×6×5=270.\nCheck: 9×6+2×5=64, 9×5+2×6=57, 9+6+5=20, all three equations hold."
      },
      "zh-Hans": {
        "prompt": "整数 a, b, c 同时满足 ab+2c=64，ac+2b=57，a+b+c=20。求 abc 的值。",
        "hint": "把前两个方程相减，差可以分解成乘积。由于这个乘积是质数，列出 a 的所有可能取值，再用其余方程逐一检验。",
        "working": "第 1 步：第一个方程减去第二个方程，得 ab+2c−ac−2b=64−57=7，即 a(b−c)−2(b−c)=(a−2)(b−c)=7。\n第 2 步：7 是质数，a−2 与 b−c 都是整数，所以 (a−2, b−c)=(1,7)，(7,1)，(−1,−7)，(−7,−1)。于是 a=3，9，1，−5，只有这四种情形。\n第 3 步：每种情形下，把 b−c 与 b+c=20−a 联立求 b, c。\n a=3：b−c=7，b+c=17，得 b=12，c=5。但 ab+2c=46≠64，舍去。\n a=9：b−c=1，b+c=11，得 b=6，c=5。此时 ab+2c=54+10=64，ac+2b=45+12=57，成立。\n a=1：b−c=−7，b+c=19，得 b=6，c=13。但 ab+2c=32≠64，舍去。\n a=−5：b−c=−1，b+c=25，得 b=12，c=13。但 ab+2c=−34≠64，舍去。\n第 4 步：唯一的整数解是 (a,b,c)=(9,6,5)，所以 abc=9×6×5=270。\n检验：9×6+2×5=64，9×5+2×6=57，9+6+5=20，三个方程都成立。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "basic-probability",
      "cube-geometry",
      "casework"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "정육면체의 한 꼭짓점에서 시작해 모서리를 따라 다섯 번 이동합니다. 첫 이동 뒤에는 바로 직전에 지나온 모서리로 되돌아갈 수 없습니다. 매번 가능한 두 모서리 중 하나를 같은 확률로 고릅니다. 다섯 번 뒤 시작점에서 가장 먼 꼭짓점에 도착할 확률은 기약분수 m/n입니다. m+n을 구하시오.",
        "hint": "각 꼭짓점의 세 좌표를 0 또는 1로 표시하세요. 한 축 방향으로 이동할 때마다 그 좌표 하나가 바뀝니다. 반대 꼭짓점에 도착하려면 각 축을 몇 번 사용해야 할까요?",
        "working": "1단계: 첫 이동은 3가지 모서리 중에서 고릅니다. 그다음부터는 바로 되돌아가는 한 모서리를 제외한 2가지가 가능하므로 전체 다섯 이동 경로는 3·2⁴=48가지이며 모두 같은 확률입니다.\n2단계: 세 축을 x, y, z라 하면 반대 꼭짓점에 도착하려면 각 축을 홀수 번 사용해야 합니다. 다섯 이동에서 사용 횟수는 3,1,1이어야 합니다.\n3단계: 세 번 사용되는 축은 3가지로 고릅니다. 같은 축을 연속해서 쓰면 바로 되돌아가므로 그 축은 1,3,5번째 자리를 차지해야 합니다. 남은 두 자리에 다른 두 축을 놓는 방법은 2가지입니다.\n4단계: 유리한 경로는 3·2=6가지입니다. 따라서 확률은 6/48=1/8이고, m+n=1+8=9입니다.\n검산: x축이 세 번 반복되는 경로는 x,y,x,z,x와 x,z,x,y,x 두 가지입니다. y축 또는 z축이 세 번 반복되는 경우도 각각 두 가지이므로 모두 6가지입니다."
      },
      "en": {
        "prompt": "Starting at a vertex of a cube, a beetle makes five moves along edges. After the first move, it may not immediately traverse the same edge backward. At each move it chooses uniformly from the two allowed edges. The probability that it reaches the vertex farthest from its start after five moves is m/n in lowest terms. Find m+n.",
        "hint": "Label the three coordinates of each vertex 0 or 1. A move along one axis flips that coordinate. How many times must each axis be used to reach the opposite vertex?",
        "working": "Step 1: There are 3 choices for the first edge and 2 choices after each move, since immediate backtracking is forbidden. Thus there are 3·2⁴=48 equally likely five-move walks.\nStep 2: Reaching the opposite vertex requires using each of the three axes an odd number of times. In five moves the counts must be 3,1,1.\nStep 3: Choose the axis used three times in 3 ways. It cannot occur in consecutive positions, or the beetle would immediately retrace an edge; therefore it must occupy positions 1, 3, and 5. The other two axes can fill positions 2 and 4 in 2 orders.\nStep 4: There are 3·2=6 favorable walks. The probability is 6/48=1/8, so m+n=1+8=9.\nCheck: If x is the repeated axis, the walks are x,y,x,z,x and x,z,x,y,x. The same two patterns occur for repeated y and repeated z, for 6 walks total."
      },
      "zh-Hans": {
        "prompt": "一只甲虫从正方体的一个顶点出发，沿棱移动5次。第一次移动后，不允许立刻沿刚走过的棱原路返回。每次都在当前允许的两条棱中等概率选择一条。5次后到达与起点距离最远顶点的概率为最简分数 m/n，求 m+n。",
        "hint": "给每个顶点的三个坐标标为0或1。沿某个轴移动一次，就会翻转该坐标。到达对顶点时，每个轴必须使用多少次？",
        "working": "第1步：第一次有3条棱可选。之后每次排除刚走过的棱，剩下2条可选。因此5步路径共有 3·2⁴=48 条，且等可能。\n第2步：到达对顶点要求三个轴的使用次数都为奇数。5步的次数分配只能是 3、1、1。\n第3步：三次使用的轴有3种选择。它不能出现在相邻位置，否则会立刻沿同一条棱返回，所以只能占第1、3、5步。其余两个轴放在第2、4步有2种顺序。\n第4步：有利路径共 3·2=6 条，概率为 6/48=1/8，因此 m+n=1+8=9。\n检验：若重复的是 x 轴，两条路径为 x,y,x,z,x 和 x,z,x,y,x。重复 y 轴或 z 轴时也各有两条，共6条。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "bijection",
      "casework",
      "systematic-listing"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "격자점이 이루는 4열×3행의 단위 정사각형 격자가 있습니다. 네 개의 가운데 행 정사각형을 왼쪽부터 1,2,3,4번으로 표시합니다. 격자선 위를 따라 하나의 단순 폐곡선을 그려 각 표시된 정사각형의 네 변 중 정확히 한 변만 폐곡선에 포함시키려 합니다. 격자 밖으로 나갈 수 없고, 회전·반사한 배치는 서로 다른 것으로 셉니다. 가능한 폐곡선은 몇 개인가요?",
        "hint": "각 표시 칸에서 폐곡선이 사용하는 변을 위 T, 오른쪽 R, 아래 B, 왼쪽 L로 표시하세요. 격자 꼭짓점마다 선분이 0개 또는 2개만 만날 수 있고, 전체 선은 하나의 연결된 폐곡선이어야 합니다.",
        "working": "1단계: 가운데 표시 행을 가로질러 세로선이 하나도 지나지 않는 경우, 폐곡선은 표시 행의 한쪽에만 놓입니다. 네 칸에 각각 한 변씩 제공하려면 표시 행의 위쪽 변 네 개를 모두 쓰거나 아래쪽 변 네 개를 모두 써야 하므로 2가지입니다.\n2단계: 세로선이 표시 행을 가로지르면, 가장 왼쪽 교차선은 왼쪽 끝 두 격자선 중 하나이고 가장 오른쪽 교차선은 오른쪽 끝 두 격자선 중 하나여야 합니다. 교차선 양끝에서 꺾으면 해당 표시 칸에 변이 하나 더 생기므로, 선은 격자 위아래 경계까지 곧게 이어집니다.\n3단계: 교차선 위치를 (왼쪽, 오른쪽)으로 쓰면 (0,4)는 아직 변이 정해지지 않은 표시 칸 2개가 남아 각각 위·아래 중 고르므로 2²가지입니다. (0,3)과 (1,4)는 각각 1칸이 남아 2가지씩입니다. (1,3)은 남은 칸이 없어 1가지입니다. 이 선택들이 위쪽·아래쪽 경로를 정하고 하나의 폐곡선을 만듭니다.\n4단계: 교차가 없는 경우와 있는 경우를 합하면 2+2²+2+2+1=11개입니다.\n검산: 각 배치에서 네 표시 칸은 폐곡선의 변을 정확히 하나씩 갖습니다. 교차 위치를 더 안쪽으로 옮기면 끝 칸이 조건을 만족하지 못하고, 한쪽에 교차선이 둘 이상이면 연결된 단순 폐곡선 조건을 깨므로 빠진 경우가 없습니다."
      },
      "en": {
        "prompt": "A grid has 4 columns and 3 rows of unit squares. Label the four squares in the middle row 1 through 4 from left to right. Draw one simple closed loop along grid lines so that exactly one side of each labeled square belongs to the loop. The loop must stay inside the grid. Rotations and reflections count as different. How many loops are possible?",
        "hint": "Record the side used for each labeled square as T (top), R (right), B (bottom), or L (left). At every grid vertex, the loop must use either 0 or 2 incident edges, and all selected edges must form one connected loop.",
        "working": "Step 1: If no vertical segment crosses the marked row, the loop stays on one side of it. To give each of the four marked squares one side, the loop must use all four top sides or all four bottom sides. This gives 2 loops.\nStep 2: If vertical segments cross the marked row, the leftmost crossing must be on one of the two leftmost grid lines, and the rightmost crossing on one of the two rightmost grid lines. A turn at an endpoint would give a marked square an extra loop side, so each crossing continues straight to the top and bottom boundaries.\nStep 3: Write the crossing positions as (left, right). For (0,4), two marked squares still need a side; each independently uses its top or bottom side, giving 2² choices. For (0,3) and (1,4), one square remains, giving 2 choices each. For (1,3), none remains, giving 1 choice. These choices determine the upper and lower paths and form one simple loop.\nStep 4: Adding the cases with and without crossings gives 2+2²+2+2+1=11 loops.\nCheck: In every case each marked square has exactly one loop side. Moving a crossing farther inward would leave an end square without the required side, while adding another crossing on the same side would violate the single simple-loop condition, so the cases are exhaustive."
      },
      "zh-Hans": {
        "prompt": "一个网格由4列、3行单位正方形组成。把中间一行的4个正方形从左到右标为1、2、3、4。沿网格线画一条简单闭合回路，使每个标记正方形恰有一条边属于该回路。回路不能超出网格。旋转或翻转后的图形算作不同。共有多少条回路？",
        "hint": "把每个标记正方形所用的边记为 T（上）、R（右）、B（下）或 L（左），按从左到右写成四个字母。每个网格顶点必须连接0条或2条回路线段，而且所有线段必须构成同一个连通回路。",
        "working": "第1步：若没有竖线穿过中间标记行，回路只能位于该行的一侧。为了让四个标记格各有一条边属于回路，必须使用该行的四条上边，或四条下边，共2条回路。\n第2步：若有竖线穿过标记行，最左侧交叉线必须位于最左边两条网格线上之一，最右侧交叉线必须位于最右边两条网格线上之一。若交叉线端点处转弯，会让相应标记格多出一条回路边，所以交叉线必须直通网格的上下边界。\n第3步：把左右交叉线位置记为（左，右）。位置（0,4）之间有2个标记格尚未确定边，每格可选上边或下边，共 2² 种。（0,3）和（1,4）各剩1格，各有2种。（1,3）没有剩余格，只有1种。这些选择确定上、下两条路径并组成一条简单回路。\n第4步：合并有无交叉两类，共有 2+2²+2+2+1=11 条回路。\n检验：每种情况下每个标记格恰有一条边属于回路。交叉线再向内移会使端部标记格缺少所需边；同一侧增加交叉线则会违反单一简单回路条件，因此没有遗漏。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2024 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
