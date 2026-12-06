// GFIELD-authored item-specific practice linked to 2024 AMC 12B questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "counting-integers-in-a-range",
      "basic-counting"
    ],
    "answer": "211",
    "version": {
      "ko": {
        "prompt": "GFIELD 자료집의 페이지에는 145부터 시작하는 연속된 정수 번호가 하나씩 붙어 있다. 부록은 268번 페이지에서 시작하고, 그 페이지 뒤에는 정확히 87페이지가 더 있다. 자료집은 모두 몇 페이지인가?",
        "hint": "페이지 번호와 실제 페이지 수를 구별하자. 부록이 시작하는 페이지의 앞부분과 뒷부분을 따로 세어 보자.",
        "working": "1단계: 첫 페이지의 번호는 145이므로, 268번 페이지 앞에 있는 페이지는 145번부터 267번까지이다.\n2단계: 이 앞부분의 페이지 수는 267 − 145 + 1 = 123이다.\n3단계: 268번 페이지 자체를 한 번 세고, 그 뒤의 87페이지를 더한다.\n4단계: 전체 페이지 수는 123 + 1 + 87 = 211이다."
      },
      "en": {
        "prompt": "A GFIELD workbook has one consecutive integer page label on each page, starting with 145. An appendix begins on the page labelled 268, and exactly 87 pages follow that page. How many pages does the workbook contain?",
        "hint": "Distinguish page labels from the number of pages. Count the pages before and after the page where the appendix begins.",
        "working": "Step 1: Since the first page is labelled 145, the pages before page 268 are labelled 145 through 267.\nStep 2: There are 267 − 145 + 1 = 123 pages in this first part.\nStep 3: Count page 268 itself once, then include the 87 pages after it.\nStep 4: The workbook contains 123 + 1 + 87 = 211 pages."
      },
      "zh-Hans": {
        "prompt": "一本GFIELD练习册的每一页都标有一个页码，页码从145开始，按连续整数排列。附录从页码为268的那一页开始，而这一页之后恰好还有87页。这本练习册共有多少页？",
        "hint": "注意区分页码和实际页数。把附录起始页之前和之后的页数分开计算。",
        "working": "第1步：第一页的页码为145，所以页码268之前的各页，页码为145至267。\n第2步：这部分共有267 − 145 + 1 = 123页。\n第3步：把页码268的那一页计入一次，再加上它之后的87页。\n第4步：练习册共有123 + 1 + 87 = 211页。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "factorial"
    ],
    "answer": "48",
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대하여 n! = 1 × 2 × ⋯ × n이다. (9! + 7! × 4!) ÷ (8! − 7! × 3!)의 값을 구하여라.",
        "hint": "큰 계승을 직접 계산하기보다, 분자와 분모에서 각각 같은 계승을 공통인수로 묶어 보자.",
        "working": "1단계: 9! = 7! × 8 × 9이고 8! = 7! × 8이다.\n2단계: 따라서 주어진 식은 [7! × (8 × 9 + 4!)] ÷ [7! × (8 − 3!)]이다.\n3단계: 4! = 24, 3! = 6이므로 분모는 7! × 2로, 0이 아니다. 공통인수 7!을 약분하면 (72 + 24) ÷ (8 − 6)이 된다.\n4단계: 96 ÷ 2 = 48이므로 구하는 값은 48이다."
      },
      "en": {
        "prompt": "For a positive integer n, define n! = 1 × 2 × ⋯ × n. Evaluate (9! + 7! × 4!) ÷ (8! − 7! × 3!).",
        "hint": "Instead of calculating the large factorials, factor out the same factorial from both the numerator and the denominator.",
        "working": "Step 1: Write 9! = 7! × 8 × 9 and 8! = 7! × 8.\nStep 2: The expression becomes [7! × (8 × 9 + 4!)] ÷ [7! × (8 − 3!)].\nStep 3: Since 4! = 24 and 3! = 6, the denominator is 7! × 2, which is nonzero. Cancelling the common factor 7! gives (72 + 24) ÷ (8 − 6).\nStep 4: This is 96 ÷ 2 = 48."
      },
      "zh-Hans": {
        "prompt": "对于正整数n，定义n! = 1 × 2 × ⋯ × n。求(9! + 7! × 4!) ÷ (8! − 7! × 3!)的值。",
        "hint": "不必直接算出较大的阶乘。试着在分子和分母中分别提取相同的阶乘作为公因数。",
        "working": "第1步：把9!写成7! × 8 × 9，把8!写成7! × 8。\n第2步：原式变为[7! × (8 × 9 + 4!)] ÷ [7! × (8 − 3!)]。\n第3步：因为4! = 24，3! = 6，分母为7! × 2，不等于0。约去公因数7!后，得到(72 + 24) ÷ (8 − 6)。\n第4步：96 ÷ 2 = 48，所以所求的值为48。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "absolute-value",
      "counting-integers-in-a-range",
      "estimation"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "수직선 위에 모든 정수 n에 대하여 좌표가 6n − 9인 점을 하나씩 표시한다. 원점에서의 거리가 10π보다 작은 점은 모두 몇 개인가? 3.14 < π < 3.142를 이용해도 된다.",
        "hint": "점의 좌표가 가질 수 있는 값의 형태를 살펴보자. 거리의 경계 근처에 있는 가능한 값들을 π의 근삿값과 비교해 보자.",
        "working": "1단계: 좌표가 6n − 9인 점과 원점 사이의 거리는 |6n − 9|이므로, 조건은 |6n − 9| < 10π이다.\n2단계: 주어진 범위에서 31.4 < 10π < 31.42이다. 또한 6n − 9 = 3(2n − 3)이므로 거리는 양의 홀수에 3을 곱한 값이다.\n3단계: 이러한 거리 중 27 다음으로 큰 값은 33이다. 27 < 10π < 33이므로 조건은 |6n − 9| ≤ 27과 동치이다.\n4단계: −27 ≤ 6n − 9 ≤ 27을 풀면 −18 ≤ 6n ≤ 36, 즉 −3 ≤ n ≤ 6이다.\n5단계: 서로 다른 정수 n은 서로 다른 점을 나타낸다. 따라서 점의 수는 6 − (−3) + 1 = 10이다."
      },
      "en": {
        "prompt": "For every integer n, a point with coordinate 6n − 9 is marked on a number line. How many of these points are at a distance less than 10π from the origin? You may use 3.14 < π < 3.142.",
        "hint": "Examine the form of the possible coordinates. Compare the possible distances near the boundary with an estimate of 10π.",
        "working": "Step 1: The distance from coordinate 6n − 9 to the origin is |6n − 9|, so the condition is |6n − 9| < 10π.\nStep 2: The given bounds imply 31.4 < 10π < 31.42. Also, 6n − 9 = 3(2n − 3), so each distance is three times a positive odd integer.\nStep 3: Among these possible distances, the next value after 27 is 33. Since 27 < 10π < 33, the condition is equivalent to |6n − 9| ≤ 27.\nStep 4: Solving −27 ≤ 6n − 9 ≤ 27 gives −18 ≤ 6n ≤ 36, or −3 ≤ n ≤ 6.\nStep 5: Different integer values of n give different points. The number of points is therefore 6 − (−3) + 1 = 10."
      },
      "zh-Hans": {
        "prompt": "对于每一个整数n，在数轴上标出坐标为6n − 9的点。这些点中，与原点的距离小于10π的共有多少个？你可以使用3.14 < π < 3.142。",
        "hint": "先观察这些点的坐标具有怎样的形式，再把接近边界的可能距离与10π的估计值作比较。",
        "working": "第1步：坐标为6n − 9的点与原点的距离是|6n − 9|，所以条件为|6n − 9| < 10π。\n第2步：由给定范围可得31.4 < 10π < 31.42。另外，6n − 9 = 3(2n − 3)，所以每个距离都是某个正奇数的3倍。\n第3步：这些可能的距离中，27之后的下一个值是33。因为27 < 10π < 33，原条件等价于|6n − 9| ≤ 27。\n第4步：解−27 ≤ 6n − 9 ≤ 27，得−18 ≤ 6n ≤ 36，即−3 ≤ n ≤ 6。\n第5步：不同的整数n对应不同的点。因此共有6 − (−3) + 1 = 10个点。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "triangular-number",
      "modular-arithmetic"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "GFIELD 오디오북 제작에 번호가 1부터 6까지인 낭독자 여섯 명이 참여한다. 첫날부터 낭독자 1, 2, 3, 4, 5, 6이 차례로 하루씩 맡고, 이 순서가 반복된다. n일째에는 아직 녹음하지 않은 다음 n페이지를 페이지 번호 순서대로 녹음한다. 첫날에는 1페이지부터 시작한다. 1800페이지와 1900페이지를 녹음한 낭독자의 번호를 각각 구한 뒤, 두 번호의 곱을 구하여라. 책은 1900페이지보다 길다.",
        "hint": "각 날짜까지 녹음한 누적 페이지 수를 먼저 구하자. 해당 페이지가 녹음된 날짜를 찾은 다음, 낭독자의 반복 주기를 이용하자.",
        "working": "1단계: n일째까지 녹음한 페이지 수는 1 + 2 + ⋯ + n = n(n + 1)/2이다.\n2단계: 59일째까지는 59 × 60/2 = 1770페이지, 60일째까지는 60 × 61/2 = 1830페이지를 녹음한다. 따라서 1800페이지는 60일째에 녹음한다.\n3단계: 61일째까지는 61 × 62/2 = 1891페이지, 62일째까지는 62 × 63/2 = 1953페이지를 녹음한다. 따라서 1900페이지는 62일째에 녹음한다.\n4단계: 낭독자는 6일마다 반복된다. 60은 6의 배수이므로 60일째는 낭독자 6이 맡고, 62를 6으로 나눈 나머지는 2이므로 62일째는 낭독자 2가 맡는다.\n5단계: 두 번호의 곱은 6 × 2 = 12이다."
      },
      "en": {
        "prompt": "Six narrators, numbered 1 through 6, are recording a GFIELD audiobook. Starting on day 1, narrators 1, 2, 3, 4, 5, and 6 each take one day in that order, and the order repeats. On day n, the assigned narrator records the next n unrecorded pages in page order. Recording begins with page 1 on day 1. Find the product of the narrator numbers for the narrators who record pages 1800 and 1900. The book has more than 1900 pages.",
        "hint": "First find the cumulative number of pages recorded by each day. Once you identify the relevant days, use the narrators' repeating cycle.",
        "working": "Step 1: By the end of day n, the number of recorded pages is 1 + 2 + ⋯ + n = n(n + 1)/2.\nStep 2: The totals after days 59 and 60 are 59 × 60/2 = 1770 and 60 × 61/2 = 1830. Thus page 1800 is recorded on day 60.\nStep 3: The totals after days 61 and 62 are 61 × 62/2 = 1891 and 62 × 63/2 = 1953. Thus page 1900 is recorded on day 62.\nStep 4: The narrator cycle has length 6. Since 60 is divisible by 6, narrator 6 works on day 60. Since 62 leaves remainder 2 when divided by 6, narrator 2 works on day 62.\nStep 5: The required product is 6 × 2 = 12."
      },
      "zh-Hans": {
        "prompt": "六位编号为1至6的朗读员正在录制一本GFIELD有声书。从第1天开始，朗读员1、2、3、4、5、6依次各负责一天，然后按这个顺序循环。第n天，当天的朗读员按页码顺序录制接下来尚未录制的n页。第1天从第1页开始。分别找出录制第1800页和第1900页的朗读员编号，并求这两个编号的乘积。这本书超过1900页。",
        "hint": "先求每天结束时累计录制的页数。确定相关页面在哪一天录制后，再利用朗读员轮值的周期。",
        "working": "第1步：第n天结束时，累计录制的页数为1 + 2 + ⋯ + n = n(n + 1)/2。\n第2步：第59天和第60天结束时，分别累计录制59 × 60/2 = 1770页和60 × 61/2 = 1830页。因此第1800页在第60天录制。\n第3步：第61天和第62天结束时，分别累计录制61 × 62/2 = 1891页和62 × 63/2 = 1953页。因此第1900页在第62天录制。\n第4步：朗读员每6天轮值一遍。60是6的倍数，所以第60天由朗读员6负责；62除以6余2，所以第62天由朗读员2负责。\n第5步：所求的乘积为6 × 2 = 12。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "arithmetic-sequence",
      "optimization"
    ],
    "answer": "13",
    "version": {
      "ko": {
        "prompt": "GFIELD 점수판에는 5, 9, 13, …, 121의 30개 수가 적혀 있고, 처음에는 모두 양수이다. 한 번의 조작으로 원하는 수 하나를 양수에서 음수로 바꿀 수 있으며, 같은 수는 두 번 바꾸지 않는다. 전체 합을 −500 이하로 만들려면 최소 몇 번 조작해야 하는가?",
        "hint": "같은 횟수만큼 부호를 바꿀 때 어떤 항을 고르는 것이 합을 가장 많이 줄일까? 바꾸지 않고 남긴 작은 항들의 합으로 전체 합을 나타내 보자.",
        "working": "1단계: 처음 전체 합은 30 × (5 + 121)/2 = 1890이다. 값이 a인 항의 부호를 바꾸면 합이 2a만큼 줄어든다.\n2단계: 따라서 같은 개수의 항을 바꿀 때는 가장 큰 항들부터 바꾸어야 합이 최소가 된다. 선택한 항보다 큰 항을 선택하지 않았다면, 두 항의 선택을 맞바꾸어 합을 더 줄일 수 있기 때문이다.\n3단계: 가장 작은 k개의 항만 양수로 남기면, 그 합은 k[2 × 5 + (k − 1) × 4]/2 = k(2k + 3)이다. 부호를 바꾼 뒤의 전체 합은 2k(2k + 3) − 1890이다.\n4단계: 이 합이 −500 이하이려면 k(2k + 3) ≤ 695여야 한다. k = 17이면 17 × 37 = 629이고, k = 18이면 18 × 39 = 702이다. 이 합은 k가 증가할수록 커지므로 가능한 가장 큰 k는 17이다.\n5단계: 따라서 최소 조작 횟수는 30 − 17 = 13이다. 13번 조작하면 합은 2 × 629 − 1890 = −632이지만, 12번으로 가능한 최소 합은 2 × 702 − 1890 = −486이므로 조건을 만족하지 못한다."
      },
      "en": {
        "prompt": "A GFIELD scoreboard contains the 30 numbers 5, 9, 13, …, 121, all initially positive. In one move, you may change one chosen number from positive to negative, and no number may be changed twice. What is the minimum number of moves needed to make the total at most −500?",
        "hint": "For a fixed number of sign changes, which terms reduce the total the most? Try expressing the new total using the sum of the smaller terms left positive.",
        "working": "Step 1: The initial total is 30 × (5 + 121)/2 = 1890. Changing a term of value a from positive to negative reduces the total by 2a.\nStep 2: For any fixed number of moves, changing the largest terms gives the smallest total. Indeed, if a changed term is smaller than an unchanged term, swapping their roles reduces the total further.\nStep 3: If only the smallest k terms remain positive, their sum is k[2 × 5 + (k − 1) × 4]/2 = k(2k + 3). The resulting total is therefore 2k(2k + 3) − 1890.\nStep 4: To make this at most −500, we need k(2k + 3) ≤ 695. For k = 17, the left side is 17 × 37 = 629; for k = 18, it is 18 × 39 = 702. Since this sum increases with k, the largest possible k is 17.\nStep 5: The minimum number of moves is 30 − 17 = 13. These moves give 2 × 629 − 1890 = −632, whereas the smallest total achievable in 12 moves is 2 × 702 − 1890 = −486, which does not meet the requirement."
      },
      "zh-Hans": {
        "prompt": "一个GFIELD计分板上有5、9、13、……、121这30个数，起初全为正数。每次操作可以选一个数，将它由正数改为负数，同一个数不能改两次。要使所有数的总和不大于−500，最少需要操作多少次？",
        "hint": "如果改变符号的次数固定，选择哪些项能使总和减少最多？试着用保留为正数的较小各项之和来表示新的总和。",
        "working": "第1步：最初的总和为30 × (5 + 121)/2 = 1890。把数值为a的正项改为负项，会使总和减少2a。\n第2步：因此，操作次数固定时，优先改变最大的各项能使总和最小。如果已改变的一项小于某个未改变的项，将两项的选择对调，就能使总和进一步减小。\n第3步：若只保留最小的k项为正数，它们的和为k[2 × 5 + (k − 1) × 4]/2 = k(2k + 3)。改变符号后的总和为2k(2k + 3) − 1890。\n第4步：要使总和不大于−500，必须有k(2k + 3) ≤ 695。k = 17时，左边为17 × 37 = 629；k = 18时，左边为18 × 39 = 702。由于这个和随k增大而增大，符合条件的最大k为17。\n第5步：最少需要操作30 − 17 = 13次。操作13次可使总和变为2 × 629 − 1890 = −632；而操作12次所能得到的最小总和为2 × 702 − 1890 = −486，不能满足要求。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "logarithm",
      "number-base"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "GFIELD의 실험 장치는 3⁴ × 12⁸개의 기록에 0부터 차례로 서로 다른 번호를 붙인다. 모든 번호는 6진법으로 표시하며, 앞에 0을 붙여 길이를 똑같이 맞춘다. 모든 기록의 번호를 표시하려면 번호 하나당 최소 몇 자리가 필요한가?",
        "hint": "6진법 k자리로 만들 수 있는 서로 다른 번호는 몇 개인지 생각해 보자. 기록의 개수를 6의 거듭제곱과 나머지 인수의 곱으로 나타내면 비교하기 쉽다.",
        "working": "1. 기록의 개수를 N이라 하자. 앞자리의 0을 허용하면 6진법 k자리로 0부터 6ᵏ − 1까지, 총 6ᵏ개의 번호를 표시할 수 있다. 따라서 6ᵏ ≥ N을 만족하는 최소 정수 k를 구하면 된다.\n2. 12 = 6 × 2이므로 N = 3⁴ × 12⁸ = 6⁸ × (3⁴ × 2⁸) = 6⁸ × 20736이다.\n3. 6⁵ = 7776, 6⁶ = 46656이므로 6⁵ < 20736 < 6⁶이다. 각 항에 6⁸을 곱하면 6¹³ < N < 6¹⁴이다.\n4. 13자리로는 번호가 부족하지만 14자리로는 모든 번호를 표시할 수 있다. 따라서 최소 자릿수는 14이다."
      },
      "en": {
        "prompt": "A GFIELD laboratory device assigns distinct consecutive identification numbers, starting at 0, to 3⁴ × 12⁸ records. Every number is written in base 6, with leading zeros added so that all numbers have the same length. What is the minimum number of digits needed for each identification number?",
        "hint": "How many distinct identification numbers can k base-6 digits represent? Factor the number of records into a power of 6 times another factor.",
        "working": "1. Let N be the number of records. Allowing leading zeros, k base-6 digits represent the numbers from 0 to 6ᵏ − 1, giving 6ᵏ distinct numbers. We therefore need the smallest integer k with 6ᵏ ≥ N.\n2. Since 12 = 6 × 2, we have N = 3⁴ × 12⁸ = 6⁸ × (3⁴ × 2⁸) = 6⁸ × 20736.\n3. Because 6⁵ = 7776 and 6⁶ = 46656, we have 6⁵ < 20736 < 6⁶. Multiplying by 6⁸ gives 6¹³ < N < 6¹⁴.\n4. Thirteen digits cannot provide enough identification numbers, whereas fourteen digits can. The minimum number of digits is 14."
      },
      "zh-Hans": {
        "prompt": "GFIELD的一台实验设备要为3⁴ × 12⁸条记录编上互不相同的连续编号，从0开始。所有编号都用六进制表示，并在前面补0，使每个编号的位数相同。每个编号最少需要多少位？",
        "hint": "允许在前面补0时，k位六进制数能表示多少个不同的编号？把记录总数写成6的幂与另一个因数的乘积。",
        "working": "1. 设记录总数为N。允许在前面补0时，k位六进制数能表示从0到6ᵏ − 1的编号，共6ᵏ个。因此，要找满足6ᵏ ≥ N的最小整数k。\n2. 因为12 = 6 × 2，所以N = 3⁴ × 12⁸ = 6⁸ × (3⁴ × 2⁸) = 6⁸ × 20736。\n3. 由于6⁵ = 7776，6⁶ = 46656，因此6⁵ < 20736 < 6⁶。各项乘以6⁸，得到6¹³ < N < 6¹⁴。\n4. 13位所能提供的编号不够，14位则足够。因此，每个编号最少需要14位。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "coordinate-geometry",
      "triangle-area"
    ],
    "answer": "123",
    "version": {
      "ko": {
        "prompt": "GFIELD의 직사각형 판의 꼭짓점은 P(0, 0), Q(27, 0), R(27, 9), S(0, 9)이다. 점 U는 변 QR 위에 있고 끝점과 겹치지 않으며, 점 V는 변 RS 위에 있고 끝점과 겹치지 않는다. 삼각형 PQU와 PSV의 넓이는 같고, ∠PVU = 90°이다. 판에서 삼각형 PUV 부분을 잘라 냈을 때 남은 부분의 넓이는 얼마인가?",
        "hint": "QU = a, SV = b로 놓고 넓이가 같다는 조건에서 b = 3a를 구하자. 꼭짓점 V가 직각이므로 PV² + UV² = PU²를 이용하고, 끝점에 해당하는 해는 제외하자.",
        "working": "1. QU = a, SV = b로 놓으면 U = (27, a), V = (b, 9)이고 0 < a < 9, 0 < b < 27이다. 두 삼각형의 넓이가 같으므로 27a/2 = 9b/2, 즉 b = 3a이다.\n2. ∠PVU = 90°이므로 피타고라스 정리에 따라 PV² + UV² = PU²이다. 따라서 b² + 9² + (27 − b)² + (9 − a)² = 27² + a²이다. 전개하여 정리하면 b² − 27b − 9a + 81 = 0이다.\n3. b = 3a를 대입하면 9a² − 90a + 81 = 9(a − 1)(a − 9) = 0이므로 a = 1 또는 a = 9이다. a = 9이면 b = 27이 되어 U와 V가 모두 제외된 끝점 R과 겹친다. 따라서 a = 1, b = 3이다.\n4. 좌표를 이용하면 삼각형 PUV의 넓이는 |27·9 − ab|/2 = (243 − 3)/2 = 120이다. 직사각형의 넓이는 27·9 = 243이므로 남은 넓이는 243 − 120 = 123이다."
      },
      "en": {
        "prompt": "A GFIELD rectangular panel has vertices P(0, 0), Q(27, 0), R(27, 9), and S(0, 9). Point U lies on side QR, excluding its endpoints, and point V lies on side RS, excluding its endpoints. Triangles PQU and PSV have equal areas, and ∠PVU = 90°. What area remains after triangle PUV is cut out of the panel?",
        "hint": "Set QU = a and SV = b. Use the equal areas to obtain b = 3a. Since the right angle is at V, apply PV² + UV² = PU² and reject any solution at an endpoint.",
        "working": "1. Set QU = a and SV = b. Then U = (27, a) and V = (b, 9), with 0 < a < 9 and 0 < b < 27. The equal areas give 27a/2 = 9b/2, so b = 3a.\n2. Since ∠PVU = 90°, Pythagoras’ theorem gives PV² + UV² = PU². Thus b² + 9² + (27 − b)² + (9 − a)² = 27² + a². Expanding and simplifying gives b² − 27b − 9a + 81 = 0.\n3. Substituting b = 3a gives 9a² − 90a + 81 = 9(a − 1)(a − 9) = 0, so a = 1 or a = 9. If a = 9, then b = 27 and both U and V coincide with the excluded endpoint R. Hence a = 1 and b = 3.\n4. Using the coordinates, the area of triangle PUV is |27·9 − ab|/2 = (243 − 3)/2 = 120 square units. The rectangle has area 27·9 = 243 square units, so the remaining area is 243 − 120 = 123 square units."
      },
      "zh-Hans": {
        "prompt": "GFIELD的一块长方形板的顶点为P(0, 0)、Q(27, 0)、R(27, 9)和S(0, 9)。点U在边QR上且不与端点重合，点V在边RS上且不与端点重合。三角形PQU与PSV的面积相等，并且∠PVU = 90°。从板上切去三角形PUV后，剩余部分的面积是多少？",
        "hint": "设QU = a、SV = b，利用面积相等的条件求出b = 3a。直角在顶点V，因此可用勾股定理PV² + UV² = PU²，并舍去对应端点的解。",
        "working": "1. 设QU = a、SV = b，则U = (27, a)、V = (b, 9)，且0 < a < 9、0 < b < 27。由两个三角形的面积相等，得27a/2 = 9b/2，所以b = 3a。\n2. 因为∠PVU = 90°，根据勾股定理，PV² + UV² = PU²。因此b² + 9² + (27 − b)² + (9 − a)² = 27² + a²。展开并化简，得b² − 27b − 9a + 81 = 0。\n3. 代入b = 3a，得9a² − 90a + 81 = 9(a − 1)(a − 9) = 0，所以a = 1或a = 9。当a = 9时，b = 27，U和V都与不允许取的端点R重合。因此a = 1、b = 3。\n4. 利用坐标，三角形PUV的面积为|27·9 − ab|/2 = (243 − 3)/2 = 120平方单位。长方形的面积为27·9 = 243平方单位，所以剩余部分的面积为243 − 120 = 123平方单位。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "logarithm"
    ],
    "answer": "1000",
    "version": {
      "ko": {
        "prompt": "GFIELD의 한 수학 모형에서 양수 x에 대한 두 점수를 A = log₂ x, B = log₅ x로 정한다. 두 점수의 조화평균은 H = 2AB/(A + B)로 정의한다. H = 6이 되는 x의 값을 구하여라.",
        "hint": "조화평균 식의 역수를 취하면 두 로그의 역수의 합이 나타난다. 밑 변환 공식으로 두 로그의 밑을 같게 만들어 보자.",
        "working": "1. 로그가 정의되려면 x > 0이어야 한다. 또한 A + B = ln x(1/ln 2 + 1/ln 5)이므로 분모가 0이 아니려면 x ≠ 1이어야 한다. 이 조건에서는 A와 B도 0이 아니다.\n2. 2AB/(A + B) = 6에서 양변의 역수를 취하면 (A + B)/(2AB) = 1/6이다. 따라서 1/A + 1/B = 1/3이다.\n3. 밑 변환 공식에 따라 1/log₂ x = logₓ 2, 1/log₅ x = logₓ 5이다. 그러므로 logₓ 2 + logₓ 5 = logₓ 10 = 1/3이다.\n4. 로그의 정의에 따라 x^(1/3) = 10이므로 x = 1000이다.\n5. x = 1000은 x > 0, x ≠ 1을 만족한다. 또한 1/A + 1/B = 1/3이므로 원래 조화평균은 2/(1/3) = 6이다. 따라서 정답은 1000이다."
      },
      "en": {
        "prompt": "In a GFIELD mathematical model, two scores associated with a positive number x are A = log₂ x and B = log₅ x. Their harmonic mean is defined as H = 2AB/(A + B). Find x if H = 6.",
        "hint": "Taking the reciprocal of the harmonic-mean equation produces a sum of reciprocal logarithms. Use change of base to give those logarithms a common base.",
        "working": "1. The logarithms require x > 0. Also, A + B = ln x(1/ln 2 + 1/ln 5), so the denominator is nonzero exactly when x ≠ 1. Under these conditions, A and B are also nonzero.\n2. Taking reciprocals in 2AB/(A + B) = 6 gives (A + B)/(2AB) = 1/6. Hence 1/A + 1/B = 1/3.\n3. By change of base, 1/log₂ x = logₓ 2 and 1/log₅ x = logₓ 5. Therefore logₓ 2 + logₓ 5 = logₓ 10 = 1/3.\n4. By the definition of a logarithm, x^(1/3) = 10, so x = 1000.\n5. This value satisfies x > 0 and x ≠ 1. Moreover, 1/A + 1/B = 1/3 makes the original harmonic mean 2/(1/3) = 6. The answer is 1000."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的一个数学模型中，正数x对应的两个分数为A = log₂ x和B = log₅ x。它们的调和平均数定义为H = 2AB/(A + B)。若H = 6，求x的值。",
        "hint": "将调和平均数的等式两边取倒数，就会出现两个对数的倒数之和。利用换底公式，把它们写成同底对数。",
        "working": "1. 对数有定义要求x > 0。此外，A + B = ln x(1/ln 2 + 1/ln 5)，所以分母不为0要求x ≠ 1。在这些条件下，A和B也都不为0。\n2. 将2AB/(A + B) = 6两边取倒数，得(A + B)/(2AB) = 1/6，因此1/A + 1/B = 1/3。\n3. 根据换底公式，1/log₂ x = logₓ 2，1/log₅ x = logₓ 5。因此logₓ 2 + logₓ 5 = logₓ 10 = 1/3。\n4. 根据对数的定义，x^(1/3) = 10，所以x = 1000。\n5. 这个值满足x > 0且x ≠ 1。又因为1/A + 1/B = 1/3，原来的调和平均数为2/(1/3) = 6。因此答案是1000。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "geometric-probability",
      "annulus"
    ],
    "answer": "59",
    "version": {
      "ko": {
        "prompt": "GFIELD의 위치 감지 실험에서 점 (x, y)를 영역 |x − 2| + |y + 3| ≤ 10 안에서 넓이에 대해 균일하게 선택한다. 감지기는 |(x − 2)² + (y + 3)² − 32| ≤ 18일 때 켜진다. 감지기가 켜질 확률을 서로소인 양의 정수 p, q에 대해 pπ/q로 나타낼 때 p + q를 구하여라.",
        "hint": "중심을 (2, −3)으로 생각하면 두 조건이 단순해진다. 감지 영역의 넓이를 구하기 전에 그 영역 전체가 선택 영역 안에 들어가는지 확인하자.",
        "working": "1. u = x − 2, v = y + 3으로 놓으면 선택 영역은 |u| + |v| ≤ 10이다. 이는 두 대각선의 길이가 각각 20인 정사각형이므로 넓이는 20 × 20/2 = 200이다.\n2. 감지 조건은 |u² + v² − 32| ≤ 18, 즉 14 ≤ u² + v² ≤ 50이다. 따라서 감지 영역은 반지름이 √14와 √50인 두 동심원 사이의 원환이다.\n3. 원점에서 정사각형의 각 변까지의 거리는 10/√2 = √50이다. 따라서 바깥 원은 정사각형에 내접하고, 원환 전체가 선택 영역 안에 있다.\n4. 원환의 넓이는 π(50 − 14) = 36π이다. 균일하게 선택하므로 확률은 36π/200 = 9π/50이다.\n5. 9와 50은 서로소이므로 p = 9, q = 50이다. 따라서 p + q = 59이다."
      },
      "en": {
        "prompt": "In a GFIELD position-sensing experiment, a point (x, y) is selected uniformly with respect to area from the region |x − 2| + |y + 3| ≤ 10. A sensor activates when |(x − 2)² + (y + 3)² − 32| ≤ 18. If the probability of activation is pπ/q, where p and q are relatively prime positive integers, find p + q.",
        "hint": "Treat (2, −3) as the centre to simplify both conditions. Before calculating the sensing area, check whether all of it lies inside the selection region.",
        "working": "1. Set u = x − 2 and v = y + 3. The selection region becomes |u| + |v| ≤ 10, a square whose diagonals both have length 20. Its area is 20 × 20/2 = 200.\n2. The activation condition is |u² + v² − 32| ≤ 18, or 14 ≤ u² + v² ≤ 50. Thus the sensing region is an annulus with inner radius √14 and outer radius √50.\n3. The distance from the origin to each side of the square is 10/√2 = √50. The outer circle is therefore inscribed in the square, so the entire annulus lies within the selection region.\n4. The annulus has area π(50 − 14) = 36π. Uniform selection gives probability 36π/200 = 9π/50.\n5. Since 9 and 50 are relatively prime, p = 9 and q = 50. Hence p + q = 59."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的一项位置感应实验中，从区域|x − 2| + |y + 3| ≤ 10内按面积均匀随机选取一点(x, y)。当|(x − 2)² + (y + 3)² − 32| ≤ 18时，感应器会启动。若启动的概率为pπ/q，其中p、q为互质的正整数，求p + q。",
        "hint": "以(2, −3)为中心来理解这两个条件。计算感应区域的面积前，先确认整个感应区域是否都在选点区域内。",
        "working": "1. 令u = x − 2、v = y + 3，选点区域变成|u| + |v| ≤ 10。这是一个两条对角线均长20的正方形，面积为20 × 20/2 = 200。\n2. 启动条件为|u² + v² − 32| ≤ 18，即14 ≤ u² + v² ≤ 50。因此感应区域是内半径为√14、外半径为√50的圆环。\n3. 原点到正方形每条边的距离为10/√2 = √50。因此外圆是正方形的内切圆，整个圆环都在选点区域内。\n4. 圆环面积为π(50 − 14) = 36π。由于按面积均匀选点，所求概率为36π/200 = 9π/50。\n5. 9与50互质，所以p = 9、q = 50。因此p + q = 59。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "mean",
      "median-data",
      "range",
      "casework"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "GFIELD의 보정 기록에는 아홉 개의 실수 측정값이 있다. 그중 여섯 값은 0, 1.5, 2.5, 4.5, 5.5, 6이고, 나머지 세 값은 x ≤ y ≤ z이다. 아홉 값의 산술평균과 중앙값이 모두 정수이고, 범위, 즉 최댓값과 최솟값의 차가 8이다. 가능한 순서삼중쌍 (x, y, z)는 모두 몇 개인가? 같은 값이 여러 번 나타나도 된다.",
        "hint": "다섯 번째로 작은 값이 어디에 올 수 있는지 먼저 생각하자. 그다음 정수 평균이 전체 합에 주는 조건을 이용하고, 가능한 중앙값별로 최솟값과 최댓값을 확인하자.",
        "working": "1. 고정된 여섯 값 때문에 중앙값은 1.5 이상 5.5 이하이다. 따라서 정수 중앙값은 2, 3, 4, 5 중 하나이며, 모두 고정된 값이 아니므로 x, y, z 중 하나이다. 고정된 값 0과 6이 있고 범위가 8이므로 −2 ≤ x ≤ y ≤ z ≤ 8이다.\n2. 고정된 값의 합은 20이다. 추가된 값 중 하나는 2 이상 5 이하인 중앙값이므로 전체 합은 20 − 2 − 2 + 2 = 18 이상, 20 + 8 + 8 + 5 = 41 이하이다. 정수 평균을 가지려면 전체 합이 9의 배수여야 하므로 18, 27, 36 중 하나이고, x + y + z는 −2, 7, 16 중 하나이다.\n3. 중앙값이 2라면 고정된 값 중 정확히 두 개가 2보다 작으므로 z = 2이다. 세 값의 합은 최대 6이므로 −2만 가능하다. 최댓값은 6이어서 범위 조건에 의해 x = −2이고, 합 조건으로 y = −2이다. 따라서 (−2, −2, 2)를 얻는다.\n4. 중앙값이 3이라면 y = 3이고, 세 값의 합은 4 이상 14 이하이므로 7이다. 따라서 x + z = 4이다. z > 6이면 범위 조건으로 x = z − 8이어서 x + z = 2z − 8 > 4가 되므로 불가능하다. 따라서 z ≤ 6이고 x = −2, z = 6이므로 (−2, 3, 6)을 얻는다.\n5. 중앙값이 4라면 y = 4이고, 세 값의 합은 6 이상 16 이하이므로 7 또는 16이다. 합이 7이면 x + z = 3이다. z > 6은 앞과 같은 범위 계산으로 불가능하므로 x = −2, z = 5이다. 합이 16이면 x + z = 12이고 z ≤ 8이므로 x ≥ 4이다. x ≤ y = 4이므로 x = 4, z = 8이다. 따라서 (−2, 4, 5)와 (4, 4, 8)을 얻는다.\n6. 중앙값이 5라면 x = 5이고, 세 값의 합은 적어도 15이므로 16이어야 한다. 그러나 최솟값이 0이므로 z = 8이고 y ≥ 5여서 합은 적어도 18이 되어 모순이다. 앞에서 얻은 네 순서삼중쌍은 모두 조건을 만족하므로 정답은 4이다."
      },
      "en": {
        "prompt": "A GFIELD calibration log contains nine real-valued measurements. Six are 0, 1.5, 2.5, 4.5, 5.5, and 6; the other three are x ≤ y ≤ z. The arithmetic mean and median of all nine measurements are integers, and their range, defined as the maximum minus the minimum, is 8. How many ordered triples (x, y, z) are possible? Repeated values are allowed.",
        "hint": "First locate the possible fifth-smallest values. Then use the integer mean to restrict the total sum, and examine the minimum and maximum for each possible median.",
        "working": "1. The six fixed entries force the median to lie between 1.5 and 5.5. Its possible integer values are therefore 2, 3, 4, and 5. None is a fixed entry, so the median must be one of x, y, z. Since 0 and 6 occur and the range is 8, we have −2 ≤ x ≤ y ≤ z ≤ 8.\n2. The fixed entries sum to 20. One added entry is the median, between 2 and 5, so the full sum is at least 20 − 2 − 2 + 2 = 18 and at most 20 + 8 + 8 + 5 = 41. An integer mean requires a multiple of 9, namely 18, 27, or 36. Thus x + y + z is −2, 7, or 16.\n3. If the median is 2, exactly two fixed entries are below it, so z = 2. The added entries sum to at most 6, leaving only −2. The maximum is 6, so the range forces x = −2; the sum then gives y = −2. This yields (−2, −2, 2).\n4. If the median is 3, then y = 3. The added sum lies between 4 and 14, so it is 7, giving x + z = 4. If z > 6, the range forces x = z − 8, giving x + z = 2z − 8 > 4, a contradiction. Thus z ≤ 6, so x = −2 and z = 6. This yields (−2, 3, 6).\n5. If the median is 4, then y = 4. The added sum lies between 6 and 16, so it is 7 or 16. For sum 7, x + z = 3; the same range calculation rules out z > 6, so x = −2 and z = 5. For sum 16, x + z = 12 and z ≤ 8 imply x ≥ 4. Since x ≤ y = 4, we get x = 4 and z = 8. These give (−2, 4, 5) and (4, 4, 8).\n6. If the median is 5, then x = 5. The added sum is at least 15, so it must be 16. However, the minimum is 0, forcing z = 8, and y ≥ 5 makes the added sum at least 18, a contradiction. The four triples already found satisfy all conditions, so the answer is 4."
      },
      "zh-Hans": {
        "prompt": "GFIELD的一份校准记录包含九个实数测量值。其中六个是0、1.5、2.5、4.5、5.5和6，另外三个是x ≤ y ≤ z。这九个数的算术平均数和中位数都是整数，极差，即最大值减最小值，为8。共有多少组有序三元组(x, y, z)符合条件？允许数值重复。",
        "hint": "先确定第五小的数可能取哪些值，再利用平均数为整数来限制总和。按中位数分类，并检查每种情况下的最小值与最大值。",
        "working": "1. 六个固定数使中位数介于1.5与5.5之间，所以整数中位数只能是2、3、4或5。这些都不是固定数，因此中位数必为x、y、z中的一个。因为已有0和6，且极差为8，所以−2 ≤ x ≤ y ≤ z ≤ 8。\n2. 固定数的和为20。新增的数中有一个是介于2与5之间的中位数，因此九个数的总和至少为20 − 2 − 2 + 2 = 18，至多为20 + 8 + 8 + 5 = 41。平均数为整数要求总和是9的倍数，所以总和只能是18、27或36，即x + y + z为−2、7或16。\n3. 若中位数为2，恰有两个固定数小于它，所以z = 2。新增三数的和至多为6，只能取−2。最大值为6，极差条件要求x = −2，再由和得到y = −2。因此得到(−2, −2, 2)。\n4. 若中位数为3，则y = 3。新增三数的和介于4与14之间，只能是7，所以x + z = 4。若z > 6，极差条件要求x = z − 8，于是x + z = 2z − 8 > 4，矛盾。因此z ≤ 6，进而x = −2、z = 6，得到(−2, 3, 6)。\n5. 若中位数为4，则y = 4。新增三数的和介于6与16之间，只能是7或16。和为7时，x + z = 3；用上一种情况的极差计算可排除z > 6，因此x = −2、z = 5。和为16时，x + z = 12且z ≤ 8，所以x ≥ 4。又因x ≤ y = 4，得x = 4、z = 8。因此得到(−2, 4, 5)和(4, 4, 8)。\n6. 若中位数为5，则x = 5。新增三数的和至少为15，只能取16。但此时最小值为0，极差条件要求z = 8，而y ≥ 5使新增三数的和至少为18，矛盾。前面找到的四组三元组都符合条件，所以答案是4。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "trigonometric-identity",
      "mean",
      "symmetry"
    ],
    "answer": "19",
    "version": {
      "ko": {
        "prompt": "GFIELD의 삼각함수 실험에서 각도 8°, 17°, 30°, 38°, 52°, 60°, 73°, 82°에 대해 각각 sin² 값을 기록했다. 이후 30°에 해당하는 기록 하나만 sin² 90°로 바꾸고, 나머지 일곱 기록은 그대로 두었다. 변경 후 여덟 기록의 산술평균을 M이라 할 때, 32M의 값을 구하여라.",
        "hint": "변경 전 기록을 먼저 살펴보자. 합이 90°인 각끼리 짝지으면 각 쌍의 기록 합은 얼마인가?",
        "working": "1. 변경 전 각을 (8°, 82°), (17°, 73°), (30°, 60°), (38°, 52°)로 짝짓는다. 각 쌍의 각도 합은 90°이다.\n2. sin² θ + sin²(90° − θ) = sin² θ + cos² θ = 1이므로, 변경 전 여덟 기록의 합은 4이다.\n3. sin² 30° = 1/4을 sin² 90° = 1로 바꾸면 합이 3/4만큼 증가한다. 따라서 변경 후 합은 4 + 3/4 = 19/4이다.\n4. 기록 수는 여전히 8개이므로 M = (19/4)/8 = 19/32이다. 따라서 32M = 19이다."
      },
      "en": {
        "prompt": "In a GFIELD trigonometry experiment, one reading of sin² of the angle is recorded for each of 8°, 17°, 30°, 38°, 52°, 60°, 73° and 82°. Only the reading for 30° is then replaced by sin² 90°; the other seven readings are unchanged. If M is the arithmetic mean of the eight readings after this replacement, find 32M.",
        "hint": "Look at the readings before the replacement. What happens when you pair angles that add to 90°?",
        "working": "1. Before the replacement, pair the angles as (8°, 82°), (17°, 73°), (30°, 60°) and (38°, 52°). The angles in each pair add to 90°.\n2. Since sin² θ + sin²(90° − θ) = sin² θ + cos² θ = 1, the original eight readings have sum 4.\n3. Replacing sin² 30° = 1/4 by sin² 90° = 1 increases the sum by 3/4. The new sum is therefore 4 + 3/4 = 19/4.\n4. There are still eight readings, so M = (19/4)/8 = 19/32. Thus 32M = 19."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的一项三角函数实验中，分别记录角度为 8°、17°、30°、38°、52°、60°、73° 和 82° 时的 sin² 值。之后，只把 30° 对应的记录改为 sin² 90°，其余七项保持不变。设更改后八项记录的算术平均数为 M，求 32M 的值。",
        "hint": "先观察更改前的记录。把和为 90° 的两个角配成一对，每对对应的记录之和是多少？",
        "working": "1. 将更改前的角配成 (8°, 82°)、(17°, 73°)、(30°, 60°) 和 (38°, 52°) 四对。每对角的和都是 90°。\n2. 因为 sin² θ + sin²(90° − θ) = sin² θ + cos² θ = 1，所以原来八项记录的总和为 4。\n3. 把 sin² 30° = 1/4 换成 sin² 90° = 1，总和增加了 3/4。因此，更改后的总和为 4 + 3/4 = 19/4。\n4. 记录仍有八项，所以 M = (19/4)/8 = 19/32。因此 32M = 19。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "complex-number",
      "shoelace-formula"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "GFIELD의 복소평면 설계에서 복소수 w는 Im(w) = 2와 Re(w) > 2를 만족한다. 원점 O와 w, w², w³에 해당하는 점을 이 순서로 연결한 사각형의 넓이가 90이다. |w²|의 값을 구하여라.",
        "hint": "w = r(cos θ + i sin θ)로 놓고, O와 w²를 잇는 대각선으로 넓이를 나누어 보자. 주어진 허수부분을 이용하면 sin θ를 r로 나타낼 수 있다.",
        "working": "1. r = |w|, θ = arg(w)로 놓는다. Re(w) > 2이고 Im(w) = 2이므로 0° < θ < 45°이며, r sin θ = 2이다. w, w², w³의 원점으로부터의 거리는 각각 r, r², r³이고 방향각은 θ, 2θ, 3θ이다.\n2. O와 w²를 잇는 대각선의 양쪽에 w와 w³가 놓인다. 따라서 사각형은 내부가 겹치지 않는 두 삼각형으로 나뉘며, 각 삼각형에서 O의 끼인각은 θ이다.\n3. 행렬식 넓이 공식에 따라 두 삼각형의 넓이는 각각 r³ sin θ/2와 r⁵ sin θ/2이다. 따라서 90 = (r³ + r⁵)sin θ/2 = r² + r⁴이다.\n4. t = r² > 0으로 놓으면 t² + t − 90 = (t − 9)(t + 10) = 0이다. 양의 근만 가능하므로 t = 9이다.\n5. 따라서 |w²| = |w|² = r² = 9이다. 이때 Re(w) = √(9 − 4) = √5 > 2이므로 주어진 조건과도 일치한다."
      },
      "en": {
        "prompt": "In a GFIELD complex-plane design, a complex number w satisfies Im(w) = 2 and Re(w) > 2. The quadrilateral formed by joining the origin O and the points representing w, w² and w³, in that order, has area 90. Find |w²|.",
        "hint": "Write w = r(cos θ + i sin θ), and split the quadrilateral along the diagonal from O to w². Use the given imaginary part to express sin θ in terms of r.",
        "working": "1. Let r = |w| and θ = arg(w). Since Re(w) > 2 and Im(w) = 2, we have 0° < θ < 45° and r sin θ = 2. The points w, w² and w³ have distances r, r² and r³ from O and arguments θ, 2θ and 3θ.\n2. The points w and w³ lie on opposite sides of the diagonal from O to w². This diagonal splits the quadrilateral into two triangles with disjoint interiors, each having included angle θ at O.\n3. By the determinant area formula, the triangle areas are r³ sin θ/2 and r⁵ sin θ/2. Thus 90 = (r³ + r⁵)sin θ/2 = r² + r⁴.\n4. Set t = r² > 0. Then t² + t − 90 = (t − 9)(t + 10) = 0. Only the positive root is possible, so t = 9.\n5. Therefore |w²| = |w|² = r² = 9. Also, Re(w) = √(9 − 4) = √5 > 2, so this value is consistent with the conditions."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的一项复平面设计中，复数 w 满足 Im(w) = 2 且 Re(w) > 2。依次连接原点 O 以及表示 w、w²、w³ 的点，所得四边形的面积为 90。求 |w²| 的值。",
        "hint": "设 w = r(cos θ + i sin θ)，沿着 O 到 w² 的对角线把四边形分开。利用已知的虚部，将 sin θ 用 r 表示。",
        "working": "1. 设 r = |w|，θ = arg(w)。由于 Re(w) > 2 且 Im(w) = 2，因此 0° < θ < 45°，且 r sin θ = 2。点 w、w²、w³ 到 O 的距离分别为 r、r²、r³，辐角分别为 θ、2θ、3θ。\n2. 点 w 和 w³ 位于从 O 到 w² 的对角线两侧。这条对角线把四边形分成两个内部不重叠的三角形，它们在 O 点的夹角都是 θ。\n3. 根据行列式面积公式，两个三角形的面积分别为 r³ sin θ/2 和 r⁵ sin θ/2。因此 90 = (r³ + r⁵)sin θ/2 = r² + r⁴。\n4. 令 t = r² > 0，则 t² + t − 90 = (t − 9)(t + 10) = 0。只能取正根，所以 t = 9。\n5. 因此 |w²| = |w|² = r² = 9。此外，Re(w) = √(9 − 4) = √5 > 2，与题目条件相符。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "completing-the-square",
      "optimization"
    ],
    "answer": "32",
    "version": {
      "ko": {
        "prompt": "GFIELD는 좌표평면 위의 세 지점 A = (−1, 0), B = (3, 4), C = (1, −2)를 지원할 중계기 P를 설치하려 한다. P는 평면 위 어디에나 놓을 수 있다. 비용 지수는 PA² + PB² + 2PC²로 정의되며, PA, PB, PC는 각각 두 점 사이의 거리이다. 비용 지수의 최솟값을 구하여라.",
        "hint": "P = (x, y)로 놓고 거리의 제곱을 좌표로 나타내자. 항들을 모은 뒤 x와 y에 대해 각각 완전제곱식을 만들어 보자.",
        "working": "1. P = (x, y)로 놓으면 비용 지수 F는 (x + 1)² + y² + (x − 3)² + (y − 4)² + 2(x − 1)² + 2(y + 2)²이다.\n2. 전개하여 동류항을 모으면 F = 4x² − 8x + 4y² + 36이다. y의 일차항은 서로 상쇄된다.\n3. x에 대해 완전제곱식을 만들면 F = 4(x − 1)² + 4y² + 32이다. 제곱항은 모두 0 이상이므로 F ≥ 32이다.\n4. P = (1, 0)일 때 두 제곱항이 동시에 0이 된다. 이때 PA² = 4, PB² = 20, PC² = 4이므로 F = 4 + 20 + 2·4 = 32이다. 따라서 최솟값은 32이다."
      },
      "en": {
        "prompt": "GFIELD is choosing a location P for a relay serving three sites in the coordinate plane: A = (−1, 0), B = (3, 4) and C = (1, −2). The point P may be anywhere in the plane. Its cost index is defined as PA² + PB² + 2PC², where PA, PB and PC are the corresponding distances. Find the minimum possible cost index.",
        "hint": "Let P = (x, y) and express the squared distances using coordinates. Collect terms, then complete the squares in x and y.",
        "working": "1. Let P = (x, y). The cost index is F = (x + 1)² + y² + (x − 3)² + (y − 4)² + 2(x − 1)² + 2(y + 2)².\n2. Expanding and collecting like terms gives F = 4x² − 8x + 4y² + 36. The linear terms in y cancel.\n3. Completing the square in x gives F = 4(x − 1)² + 4y² + 32. Since both squared terms are non-negative, F ≥ 32.\n4. At P = (1, 0), both squared terms are zero. Here PA² = 4, PB² = 20 and PC² = 4, giving F = 4 + 20 + 2·4 = 32. Thus the minimum is 32."
      },
      "zh-Hans": {
        "prompt": "GFIELD 要在坐标平面内选择一点 P，安装一个为三个地点提供服务的中继器。三个地点为 A = (−1, 0)、B = (3, 4) 和 C = (1, −2)。P 可以位于平面内的任何位置。成本指数定义为 PA² + PB² + 2PC²，其中 PA、PB、PC 分别表示对应两点之间的距离。求成本指数的最小值。",
        "hint": "设 P = (x, y)，用坐标表示各距离的平方。合并同类项后，分别对 x 和 y 配方。",
        "working": "1. 设 P = (x, y)，则成本指数为 F = (x + 1)² + y² + (x − 3)² + (y − 4)² + 2(x − 1)² + 2(y + 2)²。\n2. 展开并合并同类项，得 F = 4x² − 8x + 4y² + 36，其中 y 的一次项互相抵消。\n3. 对 x 配方，得 F = 4(x − 1)² + 4y² + 32。两个平方项均非负，所以 F ≥ 32。\n4. 当 P = (1, 0) 时，两个平方项同时为 0。此时 PA² = 4、PB² = 20、PC² = 4，因此 F = 4 + 20 + 2·4 = 32。所以最小值为 32。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "eulers-totient-function",
      "modular-exponentiation"
    ],
    "answer": "29",
    "version": {
      "ko": {
        "prompt": "GFIELD의 수론 프로그램은 음이 아닌 정수 n을 입력받아 n¹⁸ + 4n⁹을 27로 나눈 나머지를 출력한다. 가능한 서로 다른 출력값을 각각 한 번씩 더한 합을 구하여라.",
        "hint": "n을 3의 배수인 경우와 n = 3k ± 1인 경우로 나누어 보자. 후자의 경우 (3k ± 1)⁹의 이항전개에서 어떤 항들이 27의 배수인지 확인하자.",
        "working": "1. 3이 n을 나누면 n⁹과 n¹⁸은 모두 27의 배수이다. 따라서 출력값은 0이다.\n2. 3이 n을 나누지 않으면 n = 3k + ε로 쓸 수 있으며, ε는 1 또는 −1이다. (3k + ε)⁹을 전개하면 상수항은 ε⁹ = ε이다.\n3. 3k를 한 번 포함하는 항의 계수에는 9·3 = 27이, 두 번 포함하는 항의 계수에는 36·9 = 324가 인수로 들어 있다. 세 번 이상 포함하는 항은 모두 3³을 인수로 갖는다. 따라서 n⁹ ≡ ε (mod 27)이고 n¹⁸ ≡ 1 (mod 27)이다.\n4. 따라서 3의 배수가 아닌 경우 출력값은 1 + 4ε의 나머지이다. ε = 1이면 5이고, ε = −1이면 −3 ≡ 24 (mod 27)이다. n = 0, 1, 2에서 각각 0, 5, 24가 나오므로 세 값이 모두 가능하다.\n5. 가능한 서로 다른 출력값의 합은 0 + 5 + 24 = 29이다."
      },
      "en": {
        "prompt": "A GFIELD number-theory program takes a non-negative integer n and outputs the remainder when n¹⁸ + 4n⁹ is divided by 27. Find the sum of all distinct possible outputs, counting each output once.",
        "hint": "Separate multiples of 3 from numbers of the form n = 3k ± 1. In the latter case, examine which terms in the binomial expansion of (3k ± 1)⁹ are divisible by 27.",
        "working": "1. If 3 divides n, both n⁹ and n¹⁸ are divisible by 27. The output is therefore 0.\n2. If 3 does not divide n, write n = 3k + ε, where ε is either 1 or −1. The constant term in the expansion of (3k + ε)⁹ is ε⁹ = ε.\n3. The terms containing one and two factors of 3k have numerical factors 9·3 = 27 and 36·9 = 324, respectively. Every term containing at least three factors of 3k has a factor of 3³. Hence n⁹ ≡ ε (mod 27), and n¹⁸ ≡ 1 (mod 27).\n4. For these inputs, the output is the remainder of 1 + 4ε. This is 5 when ε = 1, and −3 ≡ 24 (mod 27) when ε = −1. The inputs n = 0, 1 and 2 produce 0, 5 and 24, respectively, so all three outputs occur.\n5. The sum of the distinct possible outputs is 0 + 5 + 24 = 29."
      },
      "zh-Hans": {
        "prompt": "GFIELD 的一个数论程序输入非负整数 n，并输出 n¹⁸ + 4n⁹ 除以 27 的余数。将所有可能出现的不同输出值各取一次，求它们的总和。",
        "hint": "先区分 n 是 3 的倍数还是可以写成 n = 3k ± 1。对于后一种情况，检查 (3k ± 1)⁹ 的二项式展开中哪些项能被 27 整除。",
        "working": "1. 若 n 是 3 的倍数，则 n⁹ 和 n¹⁸ 都能被 27 整除，所以输出值为 0。\n2. 若 n 不是 3 的倍数，可写成 n = 3k + ε，其中 ε 为 1 或 −1。展开 (3k + ε)⁹，不含 3k 的项为 ε⁹ = ε。\n3. 含一个及两个 3k 的项分别有数值因数 9·3 = 27 和 36·9 = 324。含至少三个 3k 的项都有因数 3³。因此 n⁹ ≡ ε (mod 27)，进而 n¹⁸ ≡ 1 (mod 27)。\n4. 对于这些输入，输出值就是 1 + 4ε 除以 27 的余数。ε = 1 时为 5；ε = −1 时，−3 ≡ 24 (mod 27)。输入 n = 0、1、2 时，分别得到 0、5、24，所以这三个输出值都能出现。\n5. 所有不同输出值的总和为 0 + 5 + 24 = 29。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "shoelace-formula",
      "logarithm",
      "triangle-area"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "GFIELD의 좌표기하 도안에 세 점 A = (log₅ 2, −1), B = (log₅ 6, 1), C = (log₅ 54, 4)가 표시되어 있다. 삼각형 ABC의 넓이를 T라 할 때, 5^(2T)의 값을 구하여라.",
        "hint": "A가 원점이 되도록 세 점을 평행이동하면 로그의 차를 정리하기 쉽다. 넓이를 계산할 때 행렬식의 절댓값을 빠뜨리지 말자.",
        "working": "1. A가 원점이 되도록 평행이동하면 B와 C의 좌표는 각각 (log₅ 6 − log₅ 2, 2) = (log₅ 3, 2), (log₅ 54 − log₅ 2, 5) = (log₅ 27, 5)가 된다. 평행이동은 넓이를 바꾸지 않는다.\n2. L = log₅ 3으로 놓으면 log₅ 27 = 3L이다. 따라서 원점에서 두 꼭짓점으로 향하는 벡터는 (L, 2)와 (3L, 5)이다.\n3. 이 벡터들의 행렬식은 5L − 2·3L = −L이다. L > 0이므로 삼각형의 넓이는 T = |−L|/2 = L/2이다.\n4. 따라서 5^(2T) = 5^L = 5^(log₅ 3) = 3이다."
      },
      "en": {
        "prompt": "A GFIELD coordinate-geometry design marks the points A = (log₅ 2, −1), B = (log₅ 6, 1) and C = (log₅ 54, 4). If T is the area of triangle ABC, find 5^(2T).",
        "hint": "Translate all three points so that A is at the origin, then simplify the differences of logarithms. Remember the absolute value when using the determinant to calculate area.",
        "working": "1. Translating A to the origin moves B and C to (log₅ 6 − log₅ 2, 2) = (log₅ 3, 2) and (log₅ 54 − log₅ 2, 5) = (log₅ 27, 5). Translation preserves area.\n2. Let L = log₅ 3. Since log₅ 27 = 3L, the vectors from the origin to the other two vertices are (L, 2) and (3L, 5).\n3. Their determinant is 5L − 2·3L = −L. Since L > 0, the triangle has area T = |−L|/2 = L/2.\n4. Therefore 5^(2T) = 5^L = 5^(log₅ 3) = 3."
      },
      "zh-Hans": {
        "prompt": "GFIELD 的一张坐标几何设计图上标有三点 A = (log₅ 2, −1)、B = (log₅ 6, 1) 和 C = (log₅ 54, 4)。设三角形 ABC 的面积为 T，求 5^(2T) 的值。",
        "hint": "将三个点一起平移，使 A 位于原点，再化简对数之差。利用行列式计算面积时，别忘了取绝对值。",
        "working": "1. 将 A 平移至原点后，B、C 分别变为 (log₅ 6 − log₅ 2, 2) = (log₅ 3, 2) 和 (log₅ 54 − log₅ 2, 5) = (log₅ 27, 5)。平移不改变面积。\n2. 设 L = log₅ 3，则 log₅ 27 = 3L。因此，从原点指向另外两个顶点的向量为 (L, 2) 和 (3L, 5)。\n3. 两向量的行列式为 5L − 2·3L = −L。由于 L > 0，三角形的面积为 T = |−L|/2 = L/2。\n4. 因此 5^(2T) = 5^L = 5^(log₅ 3) = 3。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "multiplication-principle",
      "legendres-formula"
    ],
    "answer": "6",
    "version": {
      "ko": {
        "prompt": "GFIELD의 드론 실습에서 서로 다른 드론 20대를 6대씩인 팀 두 개와 4대씩인 팀 두 개로 나눈다. 팀에는 이름이나 번호가 없으며, 각 팀에서는 서로 다른 드론 한 대씩을 항법 담당과 통신 담당으로 지정한다. 각 드론이 속한 팀과 맡은 역할이 모두 같으면 같은 배정으로 본다. 가능한 배정의 수를 N이라 할 때, 3^r이 N을 나누는 가장 큰 음이 아닌 정수 r을 구하여라.",
        "hint": "먼저 역할을 무시하고 팀을 나누는 방법을 세어 보자. 같은 크기의 두 팀을 맞바꾸는 것은 새로운 배정이 아니다.",
        "working": "1. 드론 20대를 일렬로 나열한 뒤 차례로 6대, 6대, 4대, 4대씩 나눈다. 각 팀 내부의 순서를 없애고, 같은 크기의 두 팀을 맞바꾼 중복도 없애면 팀을 나누는 방법은 20!/((6!)²(4!)²(2!)²)가지이다.\n2. 6대인 팀마다 항법 담당과 통신 담당을 고르는 방법은 6×5=30가지이고, 4대인 팀마다 4×3=12가지이다. 곱의 법칙에 따라 N=20!×30²×12²/((6!)²(4!)²(2!)²)이다.\n3. v₃(n)을 n의 소인수분해에서 3의 지수라 하자. 르장드르 공식으로 v₃(20!)=⌊20/3⌋+⌊20/9⌋=6+2=8이다. 또한 v₃(6!)=2, v₃(4!)=1, v₃(2!)=0이다.\n4. 따라서 v₃(N)=8+2+2−2×2−2×1−2×0=6이다. 구하는 r은 6이다."
      },
      "en": {
        "prompt": "In a GFIELD drone workshop, 20 distinct drones are divided into two teams of six and two teams of four. The teams have no names or numbers. Within every team, one drone is designated as navigator and a different drone as communications lead. Two assignments are identical if every drone has the same teammates and the same role. Let N be the number of possible assignments. Find the greatest nonnegative integer r such that 3^r divides N.",
        "hint": "Count the team divisions before assigning roles. Interchanging the two teams of the same size does not create a new assignment.",
        "working": "1. Arrange the 20 drones in a list and split it into blocks of sizes 6, 6, 4 and 4. Remove the orders within teams and the duplication from interchanging teams of equal size. The number of team divisions is 20!/((6!)²(4!)²(2!)²).\n2. Each team of six has 6×5=30 choices for its navigator and communications lead; each team of four has 4×3=12 choices. By the multiplication principle, N=20!×30²×12²/((6!)²(4!)²(2!)²).\n3. Let v₃(n) denote the exponent of 3 in the prime factorisation of n. Legendre’s formula gives v₃(20!)=⌊20/3⌋+⌊20/9⌋=6+2=8. Also, v₃(6!)=2, v₃(4!)=1 and v₃(2!)=0.\n4. Hence v₃(N)=8+2+2−2×2−2×1−2×0=6. The required value of r is 6."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的无人机活动中，20架互不相同的无人机被分成两个六机小组和两个四机小组。各小组没有名称或编号。每组指定一架无人机负责导航，再指定另一架负责通信。若每架无人机的组员和职责都相同，就视为同一种分配。设共有 N 种分配，求使 3^r 整除 N 的最大非负整数 r。",
        "hint": "先不考虑职责，计算分组方法数。交换两个大小相同的小组，不会产生新的分配。",
        "working": "1. 将20架无人机排成一列，再依次分成大小为6、6、4、4的四组。除去组内次序，以及交换两个同样大小的小组造成的重复，分组方法数为 20!/((6!)²(4!)²(2!)²)。\n2. 每个六机小组有6×5=30种导航与通信职责的分配方法；每个四机小组有4×3=12种。根据乘法原理，N=20!×30²×12²/((6!)²(4!)²(2!)²)。\n3. 设 v₃(n) 表示 n 的质因数分解中3的指数。根据勒让德公式，v₃(20!)=⌊20/3⌋+⌊20/9⌋=6+2=8。另外，v₃(6!)=2，v₃(4!)=1，v₃(2!)=0。\n4. 因此 v₃(N)=8+2+2−2×2−2×1−2×0=6。所求的 r 为6。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "vietas-formulas",
      "basic-probability",
      "casework"
    ],
    "answer": "69",
    "version": {
      "ko": {
        "prompt": "GFIELD의 다항식 실험에서 −8부터 8까지의 정수가 하나씩 적힌 카드 17장을 사용한다. 카드를 무작위로 한 장 뽑아 그 수를 a로 정하고, 되돌려 놓지 않은 채 한 장을 더 뽑아 그 수를 b로 정한다. 다항식 x³+ax²+bx+12가 서로 다른 세 정수근을 가질 확률을 기약분수 p/q로 나타낼 때, p+q를 구하여라.",
        "hint": "근과 계수의 관계로 세 근의 곱을 먼저 구하자. 근의 절댓값을 작은 순서로 나열하면 조사할 경우를 빠짐없이 정리할 수 있다.",
        "working": "1. 모든 순서쌍 (a,b)는 같은 확률로 나오며, 그 수는 17×16=272개이다. 세 정수근을 u,v,w라 하면 근과 계수의 관계에서 uvw=−12, a=−(u+v+w), b=uv+vw+wu이다.\n2. 세 근의 절댓값을 작은 순서로 나열하면 (1,1,12), (1,2,6), (1,3,4), (2,2,3) 중 하나이다. 곱이 음수이므로 음의 근은 한 개 또는 세 개이다.\n3. (1,1,12)에서는 서로 다른 근이어야 하므로 근은 {−1,1,12}이고 (a,b)=(−12,−1)이다. (2,2,3)에서는 근이 {−2,2,3}이므로 (a,b)=(−3,−4)이다.\n4. (1,2,6)에서 각각 절댓값 1, 2, 6인 근만 음수인 경우와 모두 음수인 경우를 조사하면 (a,b)는 차례로 (−7,4), (−5,−8), (3,−16), (9,20)이다. (1,3,4)에서 같은 방식으로 조사하면 (−6,5), (−2,−11), (0,−13), (8,19)이다.\n5. 두 계수가 모두 −8 이상 8 이하이고 서로 다른 경우는 (−3,−4), (−7,4), (−5,−8), (−6,5)의 네 개뿐이다. 따라서 확률은 4/272=1/68이고, p+q=69이다."
      },
      "en": {
        "prompt": "A GFIELD polynomial experiment uses 17 cards, one for each integer from −8 to 8. One card is drawn uniformly at random and its number is called a. Without replacing it, a second card is drawn and its number is called b. The probability that x³+ax²+bx+12 has three distinct integer roots is p/q in lowest terms. Find p+q.",
        "hint": "Use Viète’s formulas to determine the product of the roots first. Listing their absolute values in increasing order will organise an exhaustive case analysis.",
        "working": "1. The 17×16=272 ordered pairs (a,b) are equally likely. If the integer roots are u,v,w, Viète’s formulas give uvw=−12, a=−(u+v+w) and b=uv+vw+wu.\n2. In increasing order, the absolute values of the roots must be (1,1,12), (1,2,6), (1,3,4) or (2,2,3). Since the product is negative, either one root or all three roots are negative.\n3. For (1,1,12), distinctness forces the root set {−1,1,12}, giving (a,b)=(−12,−1). For (2,2,3), the roots must be {−2,2,3}, giving (a,b)=(−3,−4).\n4. For (1,2,6), make only the root of absolute value 1, 2 or 6 negative, and then make all roots negative. The resulting pairs are respectively (−7,4), (−5,−8), (3,−16) and (9,20). The corresponding cases for (1,3,4) give (−6,5), (−2,−11), (0,−13) and (8,19).\n5. Exactly four pairs have distinct entries both between −8 and 8: (−3,−4), (−7,4), (−5,−8) and (−6,5). Thus the probability is 4/272=1/68, so p+q=69."
      },
      "zh-Hans": {
        "prompt": "GFIELD 的一项多项式实验使用17张卡片，分别写着从−8到8的各个整数。先等可能地随机抽出一张，将其数字记为 a；不放回，再抽出一张，将其数字记为 b。多项式 x³+ax²+bx+12 有三个互不相同的整数根的概率，写成最简分数为 p/q。求 p+q。",
        "hint": "先用韦达定理确定三个根的乘积。将根的绝对值从小到大排列，有助于完整地分类讨论。",
        "working": "1. 共有17×16=272个等可能的有序数对 (a,b)。设三个整数根为 u、v、w，韦达定理给出 uvw=−12，a=−(u+v+w)，b=uv+vw+wu。\n2. 三个根的绝对值按从小到大排列，只可能为 (1,1,12)、(1,2,6)、(1,3,4) 或 (2,2,3)。因为乘积为负数，所以负根的个数为一个或三个。\n3. 对于 (1,1,12)，由于根互不相同，根的集合只能是 {−1,1,12}，得到 (a,b)=(−12,−1)。对于 (2,2,3)，根只能是 {−2,2,3}，得到 (a,b)=(−3,−4)。\n4. 对于 (1,2,6)，依次令绝对值为1、2、6的根单独为负，再考虑三个根全为负，得到的数对依次为 (−7,4)、(−5,−8)、(3,−16)、(9,20)。对 (1,3,4) 作相同讨论，得到 (−6,5)、(−2,−11)、(0,−13)、(8,19)。\n5. 两个数都在−8到8之间且互不相同的数对恰有四个：(−3,−4)、(−7,4)、(−5,−8)、(−6,5)。所以概率为4/272=1/68，p+q=69。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "fibonacci",
      "summation"
    ],
    "answer": "200",
    "version": {
      "ko": {
        "prompt": "GFIELD의 수열 활동에서 F₁=F₂=1이고, n≥1일 때 Fₙ₊₂=Fₙ₊₁+Fₙ으로 정의한다. 1번부터 12번까지 번호가 붙은 카드가 있으며, k번 카드의 값은 F₂ₖ/Fₖ이다. 홀수 번호 카드 여섯 장의 값의 합을 A, 짝수 번호 카드 여섯 장의 값의 합을 B라 할 때, B−A를 구하여라.",
        "hint": "점화식으로 필요한 피보나치 수를 차례로 구한 뒤 각 카드의 값을 계산하자. 분자와 분모의 첨자를 혼동하지 않도록 표로 정리하면 좋다.",
        "working": "1. 점화식을 반복하여 구한 F₂,F₄,…,F₂₄는 차례로 1,3,8,21,55,144,377,987,2584,6765,17711,46368이다.\n2. 분모 F₁,F₂,…,F₁₂는 차례로 1,1,2,3,5,8,13,21,34,55,89,144이다. 따라서 1번부터 12번 카드의 값은 1,3,4,7,11,18,29,47,76,123,199,322이다.\n3. 홀수 번호 카드의 합은 A=1+4+11+29+76+199=320이다.\n4. 짝수 번호 카드의 합은 B=3+7+18+47+123+322=520이다. 따라서 B−A=520−320=200이다."
      },
      "en": {
        "prompt": "In a GFIELD sequence activity, define F₁=F₂=1 and Fₙ₊₂=Fₙ₊₁+Fₙ for n≥1. There are twelve cards numbered 1 through 12, and card k has value F₂ₖ/Fₖ. Let A be the sum of the values on the six odd-numbered cards and B the sum on the six even-numbered cards. Find B−A.",
        "hint": "Generate the required Fibonacci numbers using the recurrence, then calculate each card’s value. A table can help keep the numerator and denominator indices separate.",
        "working": "1. Repeated use of the recurrence gives F₂,F₄,…,F₂₄ as 1,3,8,21,55,144,377,987,2584,6765,17711,46368, respectively.\n2. The denominators F₁,F₂,…,F₁₂ are 1,1,2,3,5,8,13,21,34,55,89,144. Thus the values on cards 1 through 12 are 1,3,4,7,11,18,29,47,76,123,199,322.\n3. The odd-numbered cards give A=1+4+11+29+76+199=320.\n4. The even-numbered cards give B=3+7+18+47+123+322=520. Therefore B−A=520−320=200."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的数列活动中，定义 F₁=F₂=1，且当 n≥1 时，Fₙ₊₂=Fₙ₊₁+Fₙ。有12张卡片，编号为1至12，第 k 张卡片的数值为 F₂ₖ/Fₖ。设六张奇数编号卡片的数值之和为 A，六张偶数编号卡片的数值之和为 B。求 B−A。",
        "hint": "利用递推关系依次求出所需的斐波那契数，再计算每张卡片的数值。列表时注意区分分子与分母的下标。",
        "working": "1. 反复利用递推关系，得到 F₂,F₄,…,F₂₄ 依次为1,3,8,21,55,144,377,987,2584,6765,17711,46368。\n2. 分母 F₁,F₂,…,F₁₂ 依次为1,1,2,3,5,8,13,21,34,55,89,144。因此，第1至第12张卡片的数值依次为1,3,4,7,11,18,29,47,76,123,199,322。\n3. 奇数编号卡片的数值之和为 A=1+4+11+29+76+199=320。\n4. 偶数编号卡片的数值之和为 B=3+7+18+47+123+322=520。因此 B−A=520−320=200。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "trigonometric-identity",
      "area",
      "transformation"
    ],
    "answer": "376",
    "version": {
      "ko": {
        "prompt": "GFIELD의 회전 도형 활동에서 한 변의 길이가 28인 정삼각형 T₀의 중심을 O라 한다. T₀를 O 둘레로 반시계 방향으로 θ만큼 회전하여 T₁을 만들고, T₁을 같은 방향으로 θ만큼 더 회전하여 T₂를 만든다. 단, 0°<θ<60°이다. 두 삼각형의 꼭짓점 여섯 개의 볼록껍질이란 그 점들을 모두 포함하는 가장 작은 볼록다각형을 뜻한다. T₀와 T₁의 꼭짓점 여섯 개의 볼록껍질의 넓이는 308√3이다. T₀와 T₂의 꼭짓점 여섯 개의 볼록껍질의 넓이가 m√3일 때, m을 구하여라.",
        "hint": "공통 중심과 여섯 꼭짓점을 이어 넓이를 구하자. 두 번째 도형에서 회전각은 θ가 아니라 2θ이다.",
        "working": "1. 각 꼭짓점에서 O까지의 거리를 R이라 하면 R=28/√3이고 R²=784/3이다. 회전각이 φ이고 0°<φ<120°일 때, 볼록껍질의 이웃한 꼭짓점 사이 중심각은 φ와 120°−φ가 번갈아 세 번씩 나타난다.\n2. 따라서 그 넓이를 H(φ)라 하면 H(φ)=(3R²/2)[sinφ+sin(120°−φ)]=392√3 cos(60°−φ)이다. 여기서 사인의 합 공식으로 sinφ+sin(120°−φ)=√3 cos(60°−φ)를 사용했다.\n3. H(θ)=308√3이므로 β=60°−θ로 놓으면 cosβ=308/392=11/14이다. 0°<β<60°이므로 sinβ=√(1−121/196)=5√3/14이다.\n4. 차각 공식을 적용하면 sinθ=sin(60°−β)=3√3/14이고 cosθ=cos(60°−β)=13/14이다.\n5. 배각 공식으로 cos2θ=cos²θ−sin²θ=71/98이고 sin2θ=2sinθcosθ=39√3/98이다. 따라서 cos(60°−2θ)=(1/2)(71/98)+(√3/2)(39√3/98)=47/49이다.\n6. 0°<2θ<120°이므로 2단계의 넓이 공식을 적용할 수 있다. H(2θ)=392√3×47/49=376√3이므로 m=376이다."
      },
      "en": {
        "prompt": "In a GFIELD rotation activity, T₀ is an equilateral triangle of side length 28 with centre O. Rotating T₀ anticlockwise about O through θ produces T₁. Rotating T₁ through another θ in the same direction produces T₂, where 0°<θ<60°. The convex hull of six vertices means the smallest convex polygon containing all six points. The convex hull of the vertices of T₀ and T₁ has area 308√3. If the convex hull of the vertices of T₀ and T₂ has area m√3, find m.",
        "hint": "Join the common centre to the six vertices to calculate the area. For the second hull, the rotation angle is 2θ, not θ.",
        "working": "1. Let R be the distance from O to each vertex. Then R=28/√3 and R²=784/3. For a rotation angle φ with 0°<φ<120°, the central angles between successive hull vertices alternate between φ and 120°−φ, with three of each.\n2. Writing the hull area as H(φ), we obtain H(φ)=(3R²/2)[sinφ+sin(120°−φ)]=392√3 cos(60°−φ). Here the sum-to-product identity gives sinφ+sin(120°−φ)=√3 cos(60°−φ).\n3. Since H(θ)=308√3, put β=60°−θ to get cosβ=308/392=11/14. As 0°<β<60°, sinβ=√(1−121/196)=5√3/14.\n4. The angle-difference formulas give sinθ=sin(60°−β)=3√3/14 and cosθ=cos(60°−β)=13/14.\n5. The double-angle formulas give cos2θ=cos²θ−sin²θ=71/98 and sin2θ=2sinθcosθ=39√3/98. Hence cos(60°−2θ)=(1/2)(71/98)+(√3/2)(39√3/98)=47/49.\n6. Since 0°<2θ<120°, the area formula from step 2 applies. Thus H(2θ)=392√3×47/49=376√3, so m=376."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的旋转图形活动中，T₀ 是边长为28、中心为 O 的正三角形。将 T₀ 绕 O 逆时针旋转 θ，得到 T₁；再将 T₁ 沿同一方向旋转 θ，得到 T₂，其中0°<θ<60°。六个顶点的凸包，是指包含这六个点的最小凸多边形。已知 T₀ 与 T₁ 的六个顶点的凸包面积为308√3。若 T₀ 与 T₂ 的六个顶点的凸包面积为 m√3，求 m。",
        "hint": "连接共同中心与六个顶点来计算面积。计算第二个凸包时，旋转角是2θ，而不是θ。",
        "working": "1. 设 O 到每个顶点的距离为 R，则 R=28/√3，R²=784/3。当旋转角 φ 满足0°<φ<120°时，凸包相邻顶点之间的圆心角交替为 φ 和120°−φ，各有三个。\n2. 设凸包面积为 H(φ)，则 H(φ)=(3R²/2)[sinφ+sin(120°−φ)]=392√3 cos(60°−φ)。这里使用了和差化积公式 sinφ+sin(120°−φ)=√3 cos(60°−φ)。\n3. 由 H(θ)=308√3，令 β=60°−θ，得到 cosβ=308/392=11/14。由于0°<β<60°，所以 sinβ=√(1−121/196)=5√3/14。\n4. 使用差角公式，得到 sinθ=sin(60°−β)=3√3/14，cosθ=cos(60°−β)=13/14。\n5. 使用倍角公式，得到 cos2θ=cos²θ−sin²θ=71/98，sin2θ=2sinθcosθ=39√3/98。因此 cos(60°−2θ)=(1/2)(71/98)+(√3/2)(39√3/98)=47/49。\n6. 因为0°<2θ<120°，所以可以使用第2步的面积公式。于是 H(2θ)=392√3×47/49=376√3，故 m=376。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "median-geometry",
      "triangle-inequality",
      "optimization"
    ],
    "answer": "360",
    "version": {
      "ko": {
        "prompt": "GFIELD의 삼각형 설계 활동에서 비퇴화 삼각형 ABC는 AB=30, AC=40을 만족한다. M은 BC의 중점이고, 중선 AM의 길이를 x라 한다. 가능한 모든 삼각형 중 넓이의 최댓값을 K라 하자. 넓이가 4K/5 이상인 삼각형을 만들 수 있는 모든 정수 x의 합을 구하여라.",
        "hint": "∠BAC를 θ라 두고, 중선 길이의 제곱과 넓이를 각각 cosθ와 sinθ로 나타내 보자. 먼저 K를 구하면 넓이 조건을 각에 대한 조건으로 바꿀 수 있다.",
        "working": "1. θ=∠BAC라 두면 0°<θ<180°이다. 벡터 AM은 벡터 AB와 AC의 합의 절반이므로 4x²=30²+40²+2×30×40cosθ=2500+2400cosθ이다. 이에 따라 가능한 중선 길이의 범위는 5<x<35이다.\n2. 삼각형의 넓이는 (30×40/2)sinθ=600sinθ이다. sinθ의 최댓값은1이고 θ=90°에서 그 값에 도달하므로 K=600이다.\n3. 넓이가 4K/5 이상이라는 조건은 sinθ≥4/5이다. 0°<θ<180°에서 이는 cos²θ≤9/25, 즉 −3/5≤cosθ≤3/5와 동치이다.\n4. 이를 중선 공식에 대입하면 2500−1440≤4x²≤2500+1440이므로 265≤x²≤985이다. 반대로 이 범위의 모든 양수 x는 cosθ=(4x²−2500)/2400으로 적절한 θ를 정할 수 있으므로 실제로 가능하다.\n5. 16²<265<17²이고 31²<985<32²이므로 가능한 정수 x는 17부터 31까지의15개이다. 그 합은 (17+31)×15/2=360이다."
      },
      "en": {
        "prompt": "In a GFIELD triangle-design activity, a nondegenerate triangle ABC satisfies AB=30 and AC=40. Let M be the midpoint of BC, and let x be the length of the median AM. Let K be the greatest possible area among all such triangles. Find the sum of all integer values of x for which a triangle with area at least 4K/5 can be constructed.",
        "hint": "Let θ=∠BAC and express the squared median length and the area using cosθ and sinθ, respectively. Finding K first turns the area requirement into a condition on the angle.",
        "working": "1. Put θ=∠BAC, so 0°<θ<180°. Since vector AM is half the sum of vectors AB and AC, 4x²=30²+40²+2×30×40cosθ=2500+2400cosθ. Thus the full range of possible median lengths is 5<x<35.\n2. The triangle’s area is (30×40/2)sinθ=600sinθ. The maximum value of sinθ is 1, attained at θ=90°, so K=600.\n3. The area requirement is sinθ≥4/5. On 0°<θ<180°, this is equivalent to cos²θ≤9/25, or −3/5≤cosθ≤3/5.\n4. Substituting into the median formula gives 2500−1440≤4x²≤2500+1440, hence 265≤x²≤985. Conversely, every positive x in this range is attainable by choosing θ with cosθ=(4x²−2500)/2400.\n5. Since 16²<265<17² and 31²<985<32², the allowable integers are 17 through 31, a total of 15 values. Their sum is (17+31)×15/2=360."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的三角形设计活动中，非退化三角形 ABC 满足 AB=30、AC=40。M 是 BC 的中点，中线 AM 的长度为 x。设所有这类三角形的最大面积为 K。求所有符合以下条件的整数 x 之和：能够作出面积不小于4K/5的三角形。",
        "hint": "设 θ=∠BAC，分别用 cosθ 和 sinθ 表示中线长度的平方与三角形面积。先求出 K，再把面积要求转化为角度的条件。",
        "working": "1. 设 θ=∠BAC，则0°<θ<180°。因为向量 AM 是向量 AB 与 AC 之和的一半，所以 4x²=30²+40²+2×30×40cosθ=2500+2400cosθ。因此，中线长度的完整取值范围是5<x<35。\n2. 三角形面积为 (30×40/2)sinθ=600sinθ。sinθ 的最大值是1，在 θ=90°时取得，所以 K=600。\n3. 面积要求等价于 sinθ≥4/5。在0°<θ<180°内，这又等价于 cos²θ≤9/25，即−3/5≤cosθ≤3/5。\n4. 代入中线公式，得到2500−1440≤4x²≤2500+1440，因此265≤x²≤985。反过来，此范围内的每个正数 x 都可通过选取满足 cosθ=(4x²−2500)/2400 的角 θ 来实现。\n5. 因为16²<265<17²，且31²<985<32²，所以符合条件的整数为17至31，共15个。它们的和为 (17+31)×15/2=360。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "trigonometric-identity",
      "pythagorean-triple"
    ],
    "answer": "425",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 동쪽은 양의 x축, 북쪽은 양의 y축 방향이다. 원점에 있는 측량사가 북쪽을 바라보다가 시계 방향으로 α만큼, 이어서 같은 방향으로 β만큼 회전한다. α와 β는 예각이고 tan α = 8/15, tan β = 7/24이다. 최종 방향으로 뻗은 반직선 위에서 원점이 아닌 정수 좌표의 점 중 원점에 가장 가까운 점을 P라 하자. 선분 OP의 길이를 구하여라.",
        "hint": "두 회전각의 합에 대한 탄젠트를 구한 뒤, 최종 방향이 양의 x축과 이루는 각과 연결해 보자. 정수 좌표 조건에서는 두 좌표의 최대공약수가 중요하다.",
        "working": "1. θ = α + β라 하자. tan α tan β = 7/45 < 1이고 cos α, cos β가 양수이므로 cos θ = cos α cos β(1 − tan α tan β) > 0이다. 따라서 0° < θ < 90°이다.\n2. 탄젠트 덧셈 공식으로 tan θ = (8/15 + 7/24)/(1 − (8/15)(7/24)) = (99/120)/(304/360) = 297/304이다.\n3. 북쪽에서 시계 방향으로 θ만큼 돌았으므로 최종 반직선이 양의 x축과 이루는 각은 90° − θ이다. 따라서 그 기울기는 cot θ = 304/297이다.\n4. 이 반직선 위의 양의 정수 좌표는 297y = 304x를 만족한다. 유클리드 호제법에서 304 − 297 = 7, 297 = 42·7 + 3, 7 = 2·3 + 1이므로 gcd(297,304) = 1이다. 따라서 가장 가까운 점은 P = (297,304)이다.\n5. 피타고라스 정리에 따라 OP = √(297² + 304²) = √180625 = 425이다."
      },
      "en": {
        "prompt": "In a coordinate plane, east is the positive x-direction and north is the positive y-direction. A surveyor at the origin initially faces north, turns clockwise through α, and then turns clockwise through β. Both angles are acute, with tan α = 8/15 and tan β = 7/24. On the ray pointing in the final direction, let P be the non-origin point with integer coordinates closest to the origin. Find the length of OP.",
        "hint": "Find the tangent of the total turn, then relate it to the angle the final direction makes with the positive x-axis. For integer coordinates, consider the greatest common divisor of the two coordinates.",
        "working": "1. Set θ = α + β. Since tan α tan β = 7/45 < 1 and both cosines are positive, cos θ = cos α cos β(1 − tan α tan β) > 0. Thus 0° < θ < 90°.\n2. The tangent addition formula gives tan θ = (8/15 + 7/24)/(1 − (8/15)(7/24)) = (99/120)/(304/360) = 297/304.\n3. A clockwise turn of θ from north leaves an angle of 90° − θ with the positive x-axis. Hence the final ray has slope cot θ = 304/297.\n4. Positive integer coordinates on this ray satisfy 297y = 304x. The Euclidean algorithm gives 304 − 297 = 7, 297 = 42·7 + 3, and 7 = 2·3 + 1, so gcd(297,304) = 1. Therefore the closest point is P = (297,304).\n5. By the Pythagorean theorem, OP = √(297² + 304²) = √180625 = 425."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，正东方向为 x 轴正方向，正北方向为 y 轴正方向。一名测量员站在原点，起初面向正北，先顺时针转过 α，再顺时针转过 β。α 和 β 都是锐角，且 tan α = 8/15，tan β = 7/24。在最终朝向的射线上，设 P 是原点以外、距离原点最近的整点。求线段 OP 的长度。",
        "hint": "先求总转角的正切，再联系最终方向与 x 轴正方向所成的角。处理整点条件时，留意两个坐标的最大公因数。",
        "working": "1. 设 θ = α + β。因为 tan α tan β = 7/45 < 1，且两个角的余弦都为正，所以 cos θ = cos α cos β(1 − tan α tan β) > 0。因此 0° < θ < 90°。\n2. 由正切和角公式，tan θ = (8/15 + 7/24)/(1 − (8/15)(7/24)) = (99/120)/(304/360) = 297/304。\n3. 从正北顺时针转过 θ 后，最终方向与 x 轴正方向所成的角为 90° − θ。因此射线的斜率为 cot θ = 304/297。\n4. 射线上的正整数坐标满足 297y = 304x。由辗转相除法，304 − 297 = 7，297 = 42·7 + 3，7 = 2·3 + 1，所以 gcd(297,304) = 1。因此最近的整点是 P = (297,304)。\n5. 根据勾股定理，OP = √(297² + 304²) = √180625 = 425。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "law-of-sines",
      "diophantine-equation",
      "triangle-inequality"
    ],
    "answer": "77",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 각 A, B, C의 맞은편 변의 길이를 각각 a, b, c라 하자. 세 변의 길이는 모두 양의 정수이며 B = 2A이고 b − a = 12이다. 가능한 삼각형의 둘레의 최솟값을 구하여라.",
        "hint": "사인법칙과 코사인법칙을 함께 써서 각을 없애 보자. 그런 다음 b/a를 기약분수로 나타내면 정수 조건과 변의 길이 차를 동시에 활용할 수 있다.",
        "working": "1. 사인법칙으로 b = 2a cos A이다. 이를 코사인법칙 2bc cos A = b² + c² − a²에 대입하여 정리하면 (c − a)[b² − a(a + c)] = 0이다. c = a라면 A = C, B = 2A에서 A = 45°, B = 90°이므로 b/a = √2가 되어 정수 변 조건에 모순이다. 따라서 b² = a(a + c)이다.\n2. 이 식에서 b > a이고, b = 2a cos A에서 b < 2a이다. b/a = v/u를 기약분수로 쓰고 a = du, b = dv라 하자. d v² = u(du + c)이므로 gcd(u,v) = 1에 의해 u가 d를 나눈다. 따라서 양의 정수 k에 대해 a = ku², b = kuv, c = k(v² − u²)이며 u < v < 2u이다.\n3. w = v − u라 두면 1 ≤ w < u, gcd(u,w) = 1이다. 또한 b − a = kuw = 12이고 둘레는 P = k(u + w)(2u + w)이다.\n4. uw가 12를 나누고 w < u이며 gcd(u,w) = 1인 모든 쌍은 (2,1), (3,1), (4,1), (6,1), (12,1), (3,2), (4,3)이다. 각 쌍에서 k = 12/(uw)를 대입한 둘레는 차례로 90, 112, 135, 182, 325, 80, 77이다. 따라서 가능한 둘레는 모두 77 이상이다.\n5. 마지막 쌍은 k = 1, u = 4, v = 7이므로 (a,b,c) = (16,28,33)이다. 16 + 28 > 33이고 나머지 삼각형 부등식도 성립한다. 또한 b − a = 12이다.\n6. 이 삼각형에서 코사인법칙으로 cos A = 7/8, cos B = 17/32이다. A는 예각이며 cos 2A = 2(7/8)² − 1 = 17/32 = cos B이다. 2A와 B가 모두 0°와 180° 사이이므로 B = 2A이다. 따라서 최솟값은 16 + 28 + 33 = 77이다."
      },
      "en": {
        "prompt": "In triangle ABC, let a, b, and c be the side lengths opposite angles A, B, and C, respectively. All three side lengths are positive integers, B = 2A, and b − a = 12. Find the smallest possible perimeter.",
        "hint": "Combine the sine rule and cosine rule to eliminate the angles. Then express b/a in lowest terms so that you can use both integrality and the prescribed difference of the sides.",
        "working": "1. The sine rule gives b = 2a cos A. Substitution into the cosine rule, 2bc cos A = b² + c² − a², yields (c − a)[b² − a(a + c)] = 0. If c = a, then A = C and B = 2A imply A = 45° and B = 90°, making b/a = √2, impossible for integer sides. Therefore b² = a(a + c).\n2. This equation gives b > a, while b = 2a cos A gives b < 2a. Write b/a = v/u in lowest terms, with a = du and b = dv. Then d v² = u(du + c), so coprimality forces u to divide d. Thus a = ku², b = kuv, and c = k(v² − u²) for a positive integer k, with u < v < 2u.\n3. Put w = v − u. Then 1 ≤ w < u and gcd(u,w) = 1. The difference condition becomes kuw = 12, and the perimeter is P = k(u + w)(2u + w).\n4. All pairs with uw dividing 12, w < u, and gcd(u,w) = 1 are (2,1), (3,1), (4,1), (6,1), (12,1), (3,2), and (4,3). Substituting k = 12/(uw) gives respective perimeters 90, 112, 135, 182, 325, 80, and 77. Consequently every possible perimeter is at least 77.\n5. The last pair gives k = 1, u = 4, v = 7, and hence (a,b,c) = (16,28,33). These lengths satisfy 16 + 28 > 33 and the other triangle inequalities. They also satisfy b − a = 12.\n6. For this triangle, the cosine rule gives cos A = 7/8 and cos B = 17/32. Angle A is acute, and cos 2A = 2(7/8)² − 1 = 17/32 = cos B. Since both 2A and B lie between 0° and 180°, B = 2A. The minimum perimeter is therefore 16 + 28 + 33 = 77."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，角 A、B、C 的对边长分别为 a、b、c。三条边长都是正整数，且 B = 2A，b − a = 12。求这个三角形的最小周长。",
        "hint": "结合正弦定理与余弦定理消去角，再将 b/a 化为最简分数，这样便能同时利用整数条件和两条边的长度差。",
        "working": "1. 由正弦定理得 b = 2a cos A。代入余弦定理 2bc cos A = b² + c² − a²，整理得 (c − a)[b² − a(a + c)] = 0。若 c = a，则 A = C，结合 B = 2A 可得 A = 45°、B = 90°，于是 b/a = √2，与整数边长矛盾。因此 b² = a(a + c)。\n2. 此式说明 b > a，而 b = 2a cos A 说明 b < 2a。将 b/a 写成最简分数 v/u，令 a = du、b = dv，则 d v² = u(du + c)。由于 u 与 v 互质，u 必须整除 d。因此 a = ku²、b = kuv、c = k(v² − u²)，其中 k 为正整数，且 u < v < 2u。\n3. 令 w = v − u，则 1 ≤ w < u，且 gcd(u,w) = 1。边长差条件变为 kuw = 12，周长为 P = k(u + w)(2u + w)。\n4. 满足 uw 整除12、w < u 且 gcd(u,w) = 1 的所有数对为 (2,1)、(3,1)、(4,1)、(6,1)、(12,1)、(3,2)、(4,3)。分别代入 k = 12/(uw)，所得周长依次为90、112、135、182、325、80、77。因此所有符合条件的周长都不小于77。\n5. 最后一个数对给出 k = 1、u = 4、v = 7，所以 (a,b,c) = (16,28,33)。它们满足 16 + 28 > 33 及其余三角形不等式，也满足 b − a = 12。\n6. 对这个三角形应用余弦定理，得 cos A = 7/8、cos B = 17/32。A 是锐角，且 cos 2A = 2(7/8)² − 1 = 17/32 = cos B。因为 2A 和 B 都在 0° 与180°之间，所以 B = 2A。因此最小周长为 16 + 28 + 33 = 77。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "pyramid",
      "regular-polygon",
      "3d-geometry"
    ],
    "answer": "200",
    "version": {
      "ko": {
        "prompt": "밑면이 정십이각형 A₁A₂⋯A₁₂인 각뿔의 꼭짓점을 V라 하자. V에서 밑면에 내린 수선의 발은 밑면의 중심 O이고, 모든 옆모서리의 길이는 10이다. 꼭짓점의 번호는 밑면의 둘레를 따라 순서대로 붙였으며 VA₁과 VA₅는 서로 수직이다. 밑면의 넓이를 구하여라.",
        "hint": "밑면의 외접반지름과 각뿔의 높이를 미지수로 두자. 두 옆모서리의 수직 조건을 내적으로 나타내면 두 미지수 사이의 관계를 얻을 수 있다.",
        "working": "1. 밑면의 외접반지름을 R, 각뿔의 높이를 h라 하자. 정십이각형의 이웃한 꼭짓점 사이의 중심각은 30°이므로 ∠A₁OA₅ = 120°이다.\n2. 벡터 VA₁과 VA₅의 수평 성분 사이의 각은 120°이고, 수직 성분은 모두 아래로 h이다. 수직 조건에서 0 = R² cos 120° + h² = −R²/2 + h²이므로 h² = R²/2이다.\n3. 직각삼각형 VOA₁에서 R² + h² = 10²이다. 따라서 3R²/2 = 100, 즉 R² = 200/3이다.\n4. 밑면의 한 변의 길이를 s라 하면 코사인법칙으로 s² = 2R²(1 − cos 30°) = (2 − √3)R²이다. 한편 밑면의 변심거리는 (s/2) cot 15°이고 cot 15° = 2 + √3이므로 밑면의 넓이는 (1/2)(12s)(s/2)(2 + √3) = 3s²(2 + √3)이다.\n5. s²을 대입하면 밑면의 넓이는 3R²(2 − √3)(2 + √3) = 3R² = 200이다."
      },
      "en": {
        "prompt": "A pyramid has apex V and a regular dodecagonal base A₁A₂⋯A₁₂, with the vertices labelled consecutively around the base. The perpendicular from V to the base meets its centre O, and every lateral edge has length 10. The edges VA₁ and VA₅ are perpendicular. Find the area of the base.",
        "hint": "Introduce the circumradius of the base and the height of the pyramid. Express the perpendicularity of the two lateral edges using a dot product to relate these two lengths.",
        "working": "1. Let R be the circumradius of the base and h the pyramid's height. Consecutive vertices subtend 30° at the centre, so ∠A₁OA₅ = 120°.\n2. The horizontal components of VA₁ and VA₅ make an angle of 120°, while both vertical components point down by h. Their perpendicularity gives 0 = R² cos 120° + h² = −R²/2 + h². Thus h² = R²/2.\n3. Right triangle VOA₁ gives R² + h² = 10². Hence 3R²/2 = 100, so R² = 200/3.\n4. If s is the base side length, the cosine rule gives s² = 2R²(1 − cos 30°) = (2 − √3)R². The base apothem is (s/2) cot 15°, and cot 15° = 2 + √3. Thus the base area is (1/2)(12s)(s/2)(2 + √3) = 3s²(2 + √3).\n5. Substituting for s² gives base area 3R²(2 − √3)(2 + √3) = 3R² = 200."
      },
      "zh-Hans": {
        "prompt": "一个棱锥的顶点为 V，底面为正十二边形 A₁A₂⋯A₁₂，各顶点沿底面边界依次编号。从 V 向底面作垂线，垂足是底面中心 O，且所有侧棱的长度都是10。已知 VA₁ 与 VA₅ 互相垂直，求底面的面积。",
        "hint": "设出底面的外接圆半径和棱锥的高，再用向量点积表示两条侧棱互相垂直的条件，从而联系这两个长度。",
        "working": "1. 设底面的外接圆半径为 R，棱锥的高为 h。相邻顶点对应的圆心角为30°，所以 ∠A₁OA₅ = 120°。\n2. 向量 VA₁ 和 VA₅ 的水平分量夹角为120°，竖直分量都向下且长度为 h。由两向量垂直，0 = R² cos 120° + h² = −R²/2 + h²，因此 h² = R²/2。\n3. 在直角三角形 VOA₁ 中，R² + h² = 10²。因此 3R²/2 = 100，即 R² = 200/3。\n4. 设底面边长为 s。由余弦定理，s² = 2R²(1 − cos 30°) = (2 − √3)R²。底面的边心距为 (s/2) cot 15°，而 cot 15° = 2 + √3，所以底面面积为 (1/2)(12s)(s/2)(2 + √3) = 3s²(2 + √3)。\n5. 代入 s²，得底面面积为 3R²(2 − √3)(2 + √3) = 3R² = 200。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "altitude",
      "incircle-incenter-and-inradius",
      "triangle-inequality"
    ],
    "answer": "29",
    "version": {
      "ko": {
        "prompt": "내접원의 반지름이 4인 정삼각형이 아닌 삼각형을 생각하자. 세 높이를 작은 것부터 a ≤ b ≤ c로 나타냈을 때 a, b, c는 모두 20 이하의 양의 정수이다. 가능한 서로 다른 순서 있는 세쌍 (a,b,c) 각각에서 a를 한 번씩 더한 값을 구하여라.",
        "hint": "삼각형의 넓이를 이용해 높이들의 역수의 합과 내접원의 반지름을 연결하자. 가장 짧은 높이는 가장 긴 변에 대응하므로 삼각형 부등식으로 그 범위를 좁힐 수 있다.",
        "working": "1. 넓이를 K라 하면 세 변은 2K/a, 2K/b, 2K/c이고 반둘레는 K(1/a + 1/b + 1/c)이다. K는 반둘레에 내접원의 반지름 4를 곱한 값이므로 1/a + 1/b + 1/c = 1/4이다.\n2. 가장 긴 변에 대한 삼각형 부등식은 1/a < 1/b + 1/c = 1/4 − 1/a이므로 a > 8이다. 또한 1/4 ≤ 3/a이므로 a ≤ 12이다. 따라서 a는 9, 10, 11, 12 중 하나이다.\n3. q = 1/4 − 1/a라 두면 1/b + 1/c = q이다. b ≤ c ≤ 20에서 1/b ≤ q − 1/20 및 q ≤ 2/b이므로 max(a, 1/(q − 1/20)) ≤ b ≤ min(20, 2/q)이다. 따라서 a = 9, 10, 11일 때 정수 b의 후보는 각각 {12,13,14}, {10,11,12,13}, {11,12}이다. a = 12이면 역수의 합에서 b = c = 12가 강제된다.\n4. c = 1/(q − 1/b)로 계산한다. a = 9에서는 c가 차례로 18, 468/29, 252/17이다. a = 10에서는 20, 220/13, 15, 260/19이고, a = 11에서는 44/3, 66/5이다. 따라서 정삼각형을 제외한 후보는 (9,12,18), (10,10,20), (10,12,15)뿐이다.\n5. 각 후보는 1/a < 1/b + 1/c를 만족하므로 1/a, 1/b, 1/c를 변으로 하는 삼각형이 존재한다. 그 넓이를 Δ라 하면 이 삼각형을 1/(2Δ)배 확대·축소했을 때 세 높이는 정확히 a, b, c가 된다. 역수의 합이 1/4이므로 내접원의 반지름도 4이다. 세 후보 모두 실제로 가능하다.\n6. 각 세쌍에서 가장 짧은 높이를 한 번씩 더하면 9 + 10 + 10 = 29이다."
      },
      "en": {
        "prompt": "Consider non-equilateral triangles with inradius 4. When their three altitudes are written as a ≤ b ≤ c, all three are positive integers at most 20. For each distinct ordered triple (a,b,c) that is possible, include its value of a once in a sum. Find this sum.",
        "hint": "Use the area to relate the sum of the reciprocals of the altitudes to the inradius. The least altitude corresponds to the longest side, so the triangle inequality can restrict its range.",
        "working": "1. If the area is K, the sides are 2K/a, 2K/b, and 2K/c, and the semiperimeter is K(1/a + 1/b + 1/c). Since the area equals the semiperimeter times the inradius 4, we obtain 1/a + 1/b + 1/c = 1/4.\n2. The triangle inequality for the longest side gives 1/a < 1/b + 1/c = 1/4 − 1/a, so a > 8. Also 1/4 ≤ 3/a, giving a ≤ 12. Thus a is 9, 10, 11, or 12.\n3. Put q = 1/4 − 1/a, so 1/b + 1/c = q. Since b ≤ c ≤ 20, we have 1/b ≤ q − 1/20 and q ≤ 2/b. Consequently max(a, 1/(q − 1/20)) ≤ b ≤ min(20, 2/q). For a = 9, 10, and 11, the integer candidates for b are respectively {12,13,14}, {10,11,12,13}, and {11,12}. If a = 12, the reciprocal sum forces b = c = 12.\n4. Calculate c = 1/(q − 1/b). For a = 9, the respective values are 18, 468/29, and 252/17. For a = 10, they are 20, 220/13, 15, and 260/19. For a = 11, they are 44/3 and 66/5. Excluding the equilateral case leaves only (9,12,18), (10,10,20), and (10,12,15).\n5. Each candidate satisfies 1/a < 1/b + 1/c, so there is a triangle with sides 1/a, 1/b, and 1/c. If its area is Δ, scaling it by 1/(2Δ) makes its altitudes exactly a, b, and c. Their reciprocal sum is 1/4, so its inradius is 4. Thus all three candidates are attainable.\n6. Adding the least altitude once for each triple gives 9 + 10 + 10 = 29."
      },
      "zh-Hans": {
        "prompt": "考虑内切圆半径为4、且不是等边三角形的三角形。将三条高按 a ≤ b ≤ c 排列，已知它们都是不超过20的正整数。对每一个可能的不同有序三元组 (a,b,c)，将其中的 a 计入总和一次。求这个总和。",
        "hint": "利用面积，建立三条高的倒数之和与内切圆半径之间的关系。最短的高对应最长的边，因此可用三角形不等式缩小它的取值范围。",
        "working": "1. 设面积为 K，则三条边长为 2K/a、2K/b、2K/c，半周长为 K(1/a + 1/b + 1/c)。因为面积等于半周长乘以内切圆半径4，所以 1/a + 1/b + 1/c = 1/4。\n2. 对最长边应用三角形不等式，得 1/a < 1/b + 1/c = 1/4 − 1/a，因此 a > 8。又有 1/4 ≤ 3/a，所以 a ≤ 12。因此 a 只能是9、10、11或12。\n3. 令 q = 1/4 − 1/a，则 1/b + 1/c = q。由于 b ≤ c ≤ 20，有 1/b ≤ q − 1/20，且 q ≤ 2/b。因此 max(a, 1/(q − 1/20)) ≤ b ≤ min(20, 2/q)。当 a = 9、10、11时，b 的整数候选值分别为 {12,13,14}、{10,11,12,13}、{11,12}。若 a = 12，倒数之和的条件迫使 b = c = 12。\n4. 用 c = 1/(q − 1/b) 计算。当 a = 9时，c 依次为18、468/29、252/17；当 a = 10时，依次为20、220/13、15、260/19；当 a = 11时，依次为44/3、66/5。排除等边三角形后，只剩 (9,12,18)、(10,10,20)、(10,12,15)。\n5. 每个候选三元组都满足 1/a < 1/b + 1/c，因此存在边长为 1/a、1/b、1/c 的三角形。设其面积为 Δ，将它按比例 1/(2Δ) 缩放后，三条高恰好为 a、b、c。它们的倒数之和为1/4，所以内切圆半径为4。因此三个候选三元组都能实现。\n6. 对每个三元组计入一次最短的高，所得总和为 9 + 10 + 10 = 29。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "independent-events",
      "casework"
    ],
    "answer": "1750",
    "version": {
      "ko": {
        "prompt": "서로 구별되는 출입 카드 8장 각각에 두 개의 이진 표시를 넣는다. 첫 번째 표시는 해 또는 달이고, 두 번째 표시는 점 또는 별이다. 카드마다 각 표시는 두 가능성 중 하나를 같은 확률로 선택하며, 이 16번의 선택은 모두 독립이다. 해와 달이 모두 적어도 한 번 나타나고, 점과 별도 모두 적어도 한 번 나타났다는 조건을 건다. 표시가 끝난 카드 중 한 장을 같은 확률로 뽑을 때, E를 해 표시가 있는 사건, F를 점 표시가 있는 사건이라 하자. 표시 배치를 무작위로 정하는 과정에서, 위 조건하에 E와 F가 독립이 될 확률을 기약분수 m/n으로 나타냈을 때 m을 구하여라.",
        "hint": "각 표시가 두 종류 모두 나타난다는 조건을 먼저 반영하자. 해 카드의 개수를 고정하면, 독립성은 해 카드와 달 카드에서 점 표시의 비율이 같다는 조건으로 바뀐다.",
        "working": "1. 각 표시의 배치 중 한 종류만 나타나는 두 배치를 제외하면 2⁸ − 2 = 254가지이다. 따라서 조건을 만족하는 전체 배치는 254² = 64516가지이며 모두 같은 확률이다.\n2. 해 카드가 R장이고 그중 점 카드가 x장, 달 카드 중 점 카드가 y장이라 하자. 1 ≤ R ≤ 7이므로 E와 F의 독립 조건은 x/R = y/(8 − R)이다. 점과 별이 모두 나타나야 하므로 이 공통 비율은 0이나 1이 아니다.\n3. R이 1, 3, 5, 7이면 R과 8 − R이 서로소이다. x(8 − R) = yR에서 x는 R의 배수여야 하므로 공통 비율은 0 또는 1뿐이다. 따라서 이 경우에는 가능한 배치가 없다.\n4. R = 2 또는 6이면 가능한 공통 비율은 1/2뿐이다. 해 카드들을 고르는 방법은 각 경우 C(8,2) = 28가지이고, 점 표시를 넣는 방법은 C(2,1)C(6,3) = 40가지이다. 두 경우를 합하면 2·28·40 = 2240가지이다.\n5. R = 4이면 공통 비율은 1/4, 1/2, 3/4이다. 해 카드들을 고른 뒤 점 표시를 넣는 방법은 C(4,1)² + C(4,2)² + C(4,3)² = 16 + 36 + 16 = 68가지이다. 따라서 C(8,4)·68 = 4760가지이다.\n6. 원하는 확률은 (2240 + 4760)/64516 = 7000/64516 = 1750/16129이다. 16129 = 127²이고 127은 소수이며 1750을 나누지 않으므로 기약분수이다. 따라서 m = 1750이다."
      },
      "en": {
        "prompt": "Each of eight distinct access cards receives two binary labels. The first label is either a sun or a moon, and the second is either a dot or a star. Each of the 16 choices is made independently, with its two possibilities equally likely. Condition on both suns and moons appearing and on both dots and stars appearing. After the labels are assigned, one card is selected uniformly at random. Let E be the event that the selected card has a sun, and F the event that it has a dot. Over the random label assignments, the conditional probability that E and F are independent is m/n in lowest terms. Find m.",
        "hint": "First account for the requirement that both values of each label appear. Once the number of sun cards is fixed, independence means that the proportion of dot cards is the same among sun cards and moon cards.",
        "working": "1. For either label, excluding its two constant assignments leaves 2⁸ − 2 = 254 assignments. Hence there are 254² = 64516 equally likely assignments satisfying the conditioning event.\n2. Suppose R cards have suns, x of these have dots, and y moon cards have dots. Since 1 ≤ R ≤ 7, independence of E and F is equivalent to x/R = y/(8 − R). Because both dots and stars occur, this common proportion is neither 0 nor 1.\n3. If R is 1, 3, 5, or 7, then R and 8 − R are coprime. The equation x(8 − R) = yR forces R to divide x, so the common proportion can only be 0 or 1. These cases contribute no assignments.\n4. If R = 2 or 6, the only possible common proportion is 1/2. For either value of R, the sun cards can be chosen in C(8,2) = 28 ways, and the dot labels can be assigned in C(2,1)C(6,3) = 40 ways. Together these cases contribute 2·28·40 = 2240 assignments.\n5. If R = 4, the common proportion is 1/4, 1/2, or 3/4. Once the sun cards are chosen, the number of dot assignments is C(4,1)² + C(4,2)² + C(4,3)² = 16 + 36 + 16 = 68. This contributes C(8,4)·68 = 4760 assignments.\n6. The required probability is (2240 + 4760)/64516 = 7000/64516 = 1750/16129. Since 16129 = 127², with 127 prime and not dividing 1750, this fraction is in lowest terms. Thus m = 1750."
      },
      "zh-Hans": {
        "prompt": "八张可区分的门禁卡各获得两个二选一标记。第一个标记是太阳或月亮，第二个标记是圆点或星星。这16次选择相互独立，每次的两种可能性等概率。现已知太阳和月亮都至少出现一次，圆点和星星也都至少出现一次。标记完成后，从八张卡中等概率抽取一张。设 E 为抽到太阳卡的事件，F 为抽到圆点卡的事件。对于随机产生的标记安排，在上述条件下，E 与 F 相互独立的概率为最简分数 m/n。求 m。",
        "hint": "先处理每个标记的两种图案都必须出现的条件。固定太阳卡的张数后，独立性等价于太阳卡与月亮卡中圆点卡的比例相同。",
        "working": "1. 对任一标记，排除全部相同的两种安排后，有 2⁸ − 2 = 254 种安排。因此满足已知条件的安排共有 254² = 64516 种，且等概率。\n2. 设太阳卡有 R 张，其中 x 张带圆点；月亮卡中有 y 张带圆点。因为 1 ≤ R ≤ 7，E 与 F 独立等价于 x/R = y/(8 − R)。由于圆点和星星都出现，这个共同比例不能是0或1。\n3. 若 R 为1、3、5或7，则 R 与 8 − R 互质。由 x(8 − R) = yR 可知 R 整除 x，因此共同比例只能是0或1。这些情况没有符合条件的安排。\n4. 若 R = 2或6，共同比例只能是1/2。对每一种 R，选择太阳卡有 C(8,2) = 28 种方法，安排圆点标记有 C(2,1)C(6,3) = 40 种方法。两种情况合计 2·28·40 = 2240 种。\n5. 若 R = 4，共同比例为1/4、1/2或3/4。选定太阳卡后，圆点标记的安排共有 C(4,1)² + C(4,2)² + C(4,3)² = 16 + 36 + 16 = 68 种。因此这一情况共有 C(8,4)·68 = 4760 种。\n6. 所求概率为 (2240 + 4760)/64516 = 7000/64516 = 1750/16129。由于 16129 = 127²，127是质数且不整除1750，所以此分数已最简。因此 m = 1750。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2024 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
