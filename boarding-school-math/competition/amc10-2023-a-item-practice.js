// GFIELD-authored, item-specific analogous practice linked to 2023 AMC 10A questions.
// Prompts, hints and worked solutions are available in Korean, English and Singapore Simplified Chinese.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "relative-speed",
      "distance-rate-and-time"
    ],
    "answer": "32",
    "version": {
      "ko": {
        "prompt": "길이가 80km인 직선 자전거길의 양 끝에서 민수와 지수가 동시에 출발하여 서로를 향해 달린다. 민수의 속력은 시속 8km, 지수의 속력은 시속 12km로 일정하다. 두 사람이 만날 때까지 민수가 이동한 거리는 몇 km인가?",
        "hint": "두 사람 사이의 거리는 두 속력의 합만큼 매시간 줄어든다.",
        "working": "1단계: 두 사람이 서로 가까워지는 속력은 8+12=20km/h이다.\n2단계: 만날 때까지 걸리는 시간은 80÷20=4시간이다.\n3단계: 민수가 이동한 거리는 8×4=32km이다.\n확인: 지수는 12×4=48km를 이동하므로 두 이동 거리의 합은 80km이다."
      },
      "en": {
        "prompt": "Mina and Jay start simultaneously from opposite ends of a straight 80 km cycling path and ride towards each other. Mina rides at a constant 8 km/h and Jay at a constant 12 km/h. How many kilometres does Mina travel before they meet?",
        "hint": "The distance between them decreases each hour by the sum of their speeds.",
        "working": "Step 1: Their closing speed is 8+12=20 km/h.\nStep 2: They meet after 80÷20=4 hours.\nStep 3: Mina travels 8×4=32 km.\nCheck: Jay travels 12×4=48 km, and 32+48=80 km."
      },
      "zh-Hans": {
        "prompt": "小敏和小杰同时从一条长80公里的直线自行车道两端出发，相向骑行。小敏的速度恒为每小时8公里，小杰的速度恒为每小时12公里。相遇前，小敏骑了多少公里？",
        "hint": "两人之间的距离每小时减少的量等于两人的速度之和。",
        "working": "第1步：两人的相对速度为8+12=20公里/小时。\n第2步：相遇所需的时间为80÷20=4小时。\n第3步：小敏骑行的距离为8×4=32公里。\n检验：小杰骑了12×4=48公里，而32+48=80公里。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "linear-equation",
      "fraction"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "같은 종류의 멜론은 모두 무게가 같다. 멜론 한 개의 3/4과 딸기 1/2kg을 합한 무게는 멜론 한 개의 1/3과 딸기 7/4kg을 합한 무게와 같다. 멜론 한 개의 무게는 몇 kg인가?",
        "hint": "두 묶음에서 멜론의 양과 딸기의 무게가 각각 얼마나 차이 나는지 비교하자.",
        "working": "1단계: 멜론 한 개의 무게를 x kg이라 하면 (3/4)x+1/2=(1/3)x+7/4이다.\n2단계: 정리하면 (3/4−1/3)x=7/4−1/2이므로 (5/12)x=5/4이다.\n3단계: x=(5/4)÷(5/12)=3이다.\n확인: 양쪽 무게는 각각 9/4+1/2=11/4kg, 1+7/4=11/4kg으로 같다."
      },
      "en": {
        "prompt": "All melons of a certain variety have the same mass. Three quarters of one melon together with 1/2 kg of strawberries has the same mass as one third of a melon together with 7/4 kg of strawberries. What is the mass, in kilograms, of one whole melon?",
        "hint": "Compare the difference in melon amounts with the difference in strawberry masses.",
        "working": "Step 1: Let one melon have mass x kg. Then (3/4)x+1/2=(1/3)x+7/4.\nStep 2: Rearranging gives (3/4−1/3)x=7/4−1/2, so (5/12)x=5/4.\nStep 3: Thus x=(5/4)÷(5/12)=3.\nCheck: The two masses are 9/4+1/2=11/4 kg and 1+7/4=11/4 kg."
      },
      "zh-Hans": {
        "prompt": "某品种的蜜瓜每个质量相同。一个蜜瓜的3/4加上1/2千克草莓，与一个蜜瓜的1/3加上7/4千克草莓的总质量相同。一个完整蜜瓜的质量是多少千克？",
        "hint": "比较两边蜜瓜数量的差与草莓质量的差。",
        "working": "第1步：设一个蜜瓜的质量为x千克，则(3/4)x+1/2=(1/3)x+7/4。\n第2步：移项得(3/4−1/3)x=7/4−1/2，即(5/12)x=5/4。\n第3步：所以x=(5/4)÷(5/12)=3。\n检验：两边的质量分别为9/4+1/2=11/4千克和1+7/4=11/4千克，确实相等。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "perfect-square",
      "divisibility"
    ],
    "answer": "10",
    "version": {
      "ko": {
        "prompt": "100보다 크고 6400보다 작은 완전제곱수 중 7의 배수는 모두 몇 개인가?",
        "hint": "소수 7이 정수의 제곱을 나누면 그 정수도 나눈다.",
        "working": "1단계: 완전제곱수를 n²이라 쓰면 100<n²<6400이므로 양의 정수 n은 11부터 79까지이다.\n2단계: 7은 소수이므로 7이 n²을 나누는 것과 7이 n을 나누는 것은 동치이다.\n3단계: 해당하는 n은 14,21,…,77이며, 개수는 (77−14)÷7+1=10이다.\n확인: 바로 앞뒤의 7의 배수인 7과 84의 제곱은 주어진 범위 밖이므로 답은 10이다."
      },
      "en": {
        "prompt": "How many perfect squares strictly between 100 and 6400 are divisible by 7?",
        "hint": "If the prime 7 divides the square of an integer, it also divides that integer.",
        "working": "Step 1: Write the square as n² with n positive. The bounds give 11≤n≤79.\nStep 2: Since 7 is prime, 7 divides n² if and only if 7 divides n.\nStep 3: The possible roots are 14,21,…,77, giving (77−14)÷7+1=10 squares.\nCheck: The neighbouring multiples of 7 are 7 and 84, whose squares lie outside the required interval."
      },
      "zh-Hans": {
        "prompt": "大于100且小于6400的完全平方数中，有多少个能被7整除？",
        "hint": "如果质数7能整除一个整数的平方，那么7也能整除这个整数。",
        "working": "第1步：把完全平方数写成n²，其中n为正整数。由范围可得11≤n≤79。\n第2步：因为7是质数，所以7整除n²当且仅当7整除n。\n第3步：符合条件的n为14、21、……、77，共有(77−14)÷7+1=10个。\n检验：相邻的范围外倍数为7和84，它们的平方都不在指定区间内。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "triangle-inequality",
      "bounding-to-limit-cases"
    ],
    "answer": "16",
    "version": {
      "ko": {
        "prompt": "볼록사각형의 네 변의 길이가 모두 양의 정수이고 둘레는 34이다. 적어도 한 변의 길이가 4일 때, 가장 긴 변의 길이의 최댓값을 구하여라.",
        "hint": "퇴화하지 않은 사각형의 한 변은 나머지 세 변의 길이의 합보다 짧다. 상한을 구한 뒤 실제로 가능한지도 확인하자.",
        "working": "1단계: 가장 긴 변을 L이라 하면 L<34−L이므로 L<17이다.\n2단계: L은 정수이므로 L≤16이다.\n3단계: 밑변의 길이가 16과 4이고 두 옆변의 길이가 각각 7인 이등변사다리꼴을 생각하자. 높이는 √(7²−6²)=√13>0이므로 실제로 존재한다.\n확인: 변의 길이는 16,7,4,7이고 둘레는 34이다. 따라서 최댓값은 16이다."
      },
      "en": {
        "prompt": "A convex quadrilateral has positive integer side lengths and perimeter 34. At least one side has length 4. What is the greatest possible length of its longest side?",
        "hint": "Each side of a nondegenerate quadrilateral is shorter than the sum of the other three. After finding a bound, construct an example.",
        "working": "Step 1: If the longest side has length L, then L<34−L, giving L<17.\nStep 2: Since L is an integer, L≤16.\nStep 3: An isosceles trapezium with bases 16 and 4 and legs 7 has height √(7²−6²)=√13>0, so it exists.\nCheck: Its sides are 16,7,4,7, with perimeter 34 and a side of length 4. The maximum is therefore 16."
      },
      "zh-Hans": {
        "prompt": "一个凸四边形的四条边长都是正整数，周长为34，且至少有一条边长为4。它的最长边最多可以有多长？",
        "hint": "非退化四边形的任意一条边都小于其余三边之和。求出上限后，还要构造符合条件的图形。",
        "working": "第1步：设最长边为L，则L<34−L，所以L<17。\n第2步：因为L是整数，所以L≤16。\n第3步：取上、下底分别为4和16、两腰均为7的等腰梯形。它的高为√(7²−6²)=√13>0，因此这样的梯形存在。\n检验：四边长为16、7、4、7，周长为34，且有一边长为4。因此最大值是16。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "prime-factorization",
      "digits"
    ],
    "answer": "15",
    "version": {
      "ko": {
        "prompt": "정수 8⁶×2×25⁶을 십진법으로 나타낼 때 자릿수는 몇 개인가?",
        "hint": "소인수 2와 5를 짝지어 10의 거듭제곱을 만들자.",
        "working": "1단계: 8⁶×2×25⁶=2¹⁸×2×5¹²=2¹⁹×5¹²이다.\n2단계: 2와 5를 열두 쌍 묶으면 2⁷×10¹²=128×10¹²이다.\n3단계: 이 수는 128 뒤에 0이 12개 붙은 수이므로 자릿수는 3+12=15이다.\n확인: 10¹⁴≤128×10¹²<10¹⁵이므로 15자리이다."
      },
      "en": {
        "prompt": "How many digits are in the decimal representation of 8⁶×2×25⁶?",
        "hint": "Pair factors of 2 and 5 to make powers of 10.",
        "working": "Step 1: Factor the expression as 2¹⁸×2×5¹²=2¹⁹×5¹².\nStep 2: Pair twelve factors of 2 with the twelve factors of 5, obtaining 2⁷×10¹²=128×10¹².\nStep 3: This is 128 followed by twelve zeros, so it has 3+12=15 digits.\nCheck: It lies between 10¹⁴ and 10¹⁵, confirming that it has 15 digits."
      },
      "zh-Hans": {
        "prompt": "整数8⁶×2×25⁶的十进制表示有多少位数字？",
        "hint": "将因数2和5配对，组成10的幂。",
        "working": "第1步：分解质因数，得8⁶×2×25⁶=2¹⁹×5¹²。\n第2步：将十二个2与十二个5配对，得2⁷×10¹²=128×10¹²。\n第3步：这个数是在128后面添上12个0，所以共有3+12=15位。\n检验：10¹⁴≤128×10¹²<10¹⁵，说明它确实是15位数。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "double-counting",
      "cube-geometry"
    ],
    "answer": "204",
    "version": {
      "ko": {
        "prompt": "정육면체의 여덟 꼭짓점에 1,2,3,4,5,6,6,7을 하나씩 적는다. 각 모서리의 값은 양 끝 꼭짓점 수의 합이고, 각 면의 값은 그 면의 네 모서리 값의 합이다. 정육면체의 값은 여섯 면의 값의 합으로 정한다. 정육면체의 값은 얼마인가?",
        "hint": "각 꼭짓점 수가 최종 합에 몇 번 포함되는지 세어 보자.",
        "working": "1단계: 꼭짓점에 적힌 수의 합은 1+2+3+4+5+6+6+7=34이다.\n2단계: 각 꼭짓점에는 모서리가 3개 모이므로 모든 모서리 값의 합은 3×34=102이다.\n3단계: 각 모서리는 두 면에 속하므로 모든 면의 값의 합은 2×102=204이다.\n확인: 각 꼭짓점 수가 최종 합에 3×2=6번씩 포함되므로 6×34=204이다."
      },
      "en": {
        "prompt": "The numbers 1,2,3,4,5,6,6,7 are placed one per vertex of a cube. An edge's value is the sum of its endpoint numbers. A face's value is the sum of the values of its four edges. The cube's value is the sum of its six face values. What is the cube's value?",
        "hint": "Count how many times each vertex number appears in the final sum.",
        "working": "Step 1: The vertex numbers sum to 1+2+3+4+5+6+6+7=34.\nStep 2: Three edges meet at each vertex, so the sum of all edge values is 3×34=102.\nStep 3: Each edge belongs to two faces, so the sum of all face values is 2×102=204.\nCheck: Each vertex number is counted 3×2=6 times overall, giving 6×34=204."
      },
      "zh-Hans": {
        "prompt": "把1、2、3、4、5、6、6、7分别写在一个正方体的八个顶点上。每条棱的数值等于其两个端点上的数之和；每个面的数值等于该面四条棱的数值之和；正方体的数值等于六个面的数值之和。这个正方体的数值是多少？",
        "hint": "计算每个顶点上的数在最终总和中被计算了几次。",
        "working": "第1步：八个顶点上的数之和为1+2+3+4+5+6+6+7=34。\n第2步：每个顶点连接三条棱，所以所有棱的数值之和为3×34=102。\n第3步：每条棱属于两个面，所以六个面的数值之和为2×102=204。\n检验：每个顶点上的数共被计算3×2=6次，因此结果为6×34=204。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "dice-probability",
      "casework"
    ],
    "answer": "343",
    "version": {
      "ko": {
        "prompt": "공정한 육면체 주사위를 반복해서 던지며 나온 눈의 합을 구한다. 합이 처음으로 4 이상이 되는 순간 멈춘다. 멈췄을 때 합이 정확히 4일 확률을 기약분수 a/b로 나타낼 때 a를 구하여라.",
        "hint": "합이 4가 되는 순서 있는 양의 정수 분할을 던진 횟수별로 나누자.",
        "working": "1단계: 합이 정확히 4가 되는 눈의 순서는 한 번 던질 때 1개, 두 번 던질 때 3개, 세 번 던질 때 3개, 네 번 던질 때 1개이다. 각각 (4), (1,3) 등의 경우이다.\n2단계: 각 순서의 확률을 더하면 1/6+3/6²+3/6³+1/6⁴이다. 모든 눈이 양수이므로 이러한 순서는 마지막 눈 이전에 합이 4에 도달하지 않는다.\n3단계: 확률은 (216+108+18+1)/1296=343/1296이다.\n확인: 343=7³이고 1296=2⁴×3⁴이므로 기약분수이다. 따라서 a=343이다."
      },
      "en": {
        "prompt": "A fair six-sided die is rolled repeatedly, keeping a running total. Rolling stops as soon as the total is at least 4. Write the probability that the final total is exactly 4 as a fraction a/b in lowest terms. Find a.",
        "hint": "Group the ordered compositions of 4 according to the number of rolls.",
        "working": "Step 1: There are 1,3,3,1 ordered sequences summing to 4 using respectively one, two, three, and four rolls: (4); the permutations of (1,3) and (2,2); the permutations of (1,1,2); and (1,1,1,1).\nStep 2: Their probabilities sum to 1/6+3/6²+3/6³+1/6⁴. Since all entries are positive, none reaches 4 before its final roll.\nStep 3: The probability is (216+108+18+1)/1296=343/1296.\nCheck: Since 343=7³ and 1296=2⁴×3⁴, the fraction is reduced. Thus a=343."
      },
      "zh-Hans": {
        "prompt": "反复掷一枚公平的六面骰子，并累计点数。一旦累计点数首次达到或超过4，就停止。停止时累计点数恰好为4的概率，化为最简分数为a/b。求a。",
        "hint": "按掷骰子的次数，分类列出总和为4的所有有序正整数拆分。",
        "working": "第1步：掷一、二、三、四次后总和恰好为4的有序序列分别有1、3、3、1个，即(4)；(1,3)、(3,1)、(2,2)；(1,1,2)的三种排列；以及(1,1,1,1)。\n第2步：所求概率为1/6+3/6²+3/6³+1/6⁴。由于各点数均为正数，这些序列都只在最后一次才达到4。\n第3步：通分得(216+108+18+1)/1296=343/1296。\n检验：343=7³，1296=2⁴×3⁴，两者互质，所以a=343。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "linear-equation",
      "slope"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "두 양을 x분이 지난 뒤 측정했더니 각각 y=2x+1, y=−x+10으로 나타났습니다. 두 양이 같아지는 때는 시작 후 몇 분입니까?",
        "hint": "같아지는 순간에는 두 식의 y값이 같습니다. 두 식을 같게 놓으세요.",
        "working": "1단계: 2x+1=−x+10으로 둡니다.\n2단계: 3x=9이므로 x=3입니다.\n3단계: x=3을 대입하면 두 양은 모두 7입니다.\n확인: 기울기 2와 −1이 달라 교점은 하나뿐입니다. 답은 3입니다."
      },
      "en": {
        "prompt": "Two quantities measured x minutes after starting are y=2x+1 and y=−x+10. After how many minutes are the quantities equal?",
        "hint": "At equality the two expressions for y match. Set them equal.",
        "working": "Step 1: Set 2x+1=−x+10.\nStep 2: Then 3x=9, so x=3.\nStep 3: At x=3 both quantities equal 7.\nCheck: The slopes 2 and −1 differ, so there is exactly one intersection. The answer is 3."
      },
      "zh-Hans": {
        "prompt": "开始后x分钟时，两种数量分别为y=2x+1和y=−x+10。开始后多少分钟两种数量相等？",
        "hint": "相等时两个y表达式的值相同，把它们相等列式。",
        "working": "第1步：令2x+1=−x+10。\n第2步：得3x=9，所以x=3。\n第3步：x=3时，两种数量都为7。\n检验：两条直线的斜率不同，因此只有一个交点。答案是3。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "digits",
      "parity",
      "casework"
    ],
    "answer": "450",
    "version": {
      "ko": {
        "prompt": "100부터 999까지의 세 자리 자연수 중 각 자리 숫자의 합이 짝수인 수는 몇 개입니까?",
        "hint": "백의 자리와 십의 자리를 먼저 정한 뒤, 합이 짝수가 되도록 일의 자리의 홀짝을 정하세요.",
        "working": "1단계: 백의 자리 1~9는 9가지, 십의 자리 0~9는 10가지이므로 앞의 두 자리는 90가지입니다.\n2단계: 앞의 두 숫자 합이 짝수이면 일의 자리는 짝수 5가지, 홀수이면 홀수 5가지가 필요합니다.\n3단계: 어느 경우든 가능한 일의 자리는 5가지이므로 전체는 90×5=450입니다.\n확인: 각 앞의 두 자리 조합마다 짝수 합을 만드는 일의 자리 5개가 있으므로 답은 450입니다."
      },
      "en": {
        "prompt": "How many three-digit integers from 100 through 999 have an even sum of their digits?",
        "hint": "Choose the hundreds and tens digits first, then choose the parity of the units digit that makes the total even.",
        "working": "Step 1: There are 9 choices for the hundreds digit and 10 for the tens digit, giving 90 pairs.\nStep 2: For each pair, the units digit must have one specified parity.\nStep 3: There are 5 digits of either parity among 0 through 9, so the count is 90×5=450.\nCheck: Every first-two-digit choice has exactly five completing units digits. The answer is 450."
      },
      "zh-Hans": {
        "prompt": "从100到999的三位正整数中，各位数字之和为偶数的有多少个？",
        "hint": "先选百位和十位，再选能使总和为偶数的个位奇偶性。",
        "working": "第1步：百位有9种选择，十位有10种选择，共90种组合。\n第2步：对每种组合，个位必须具有一种确定的奇偶性。\n第3步：0到9中奇数和偶数各有5个，所以总数为90×5=450。\n检验：每个百位、十位组合都恰有5个可选个位。答案是450。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "mean",
      "system-of-equations"
    ],
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "현재 n개의 점수의 평균은 m입니다. 다음 시험에서 11점을 받으면 평균이 1점 오르고, 다음 세 시험에서 모두 11점을 받으면 평균이 2점 오릅니다. 현재 평균 m을 구하세요.",
        "hint": "현재 총점을 mn으로 놓고 두 조건을 각각 식으로 나타내면 m,n에 대한 연립방정식이 됩니다.",
        "working": "1단계: 한 번 11점을 더하면 (mn+11)/(n+1)=m+1이므로 m+n=10입니다.\n2단계: 11점을 세 번 더하면 (mn+33)/(n+3)=m+2이므로 3m+2n=27입니다.\n3단계: 첫 식에서 n=10−m을 대입하면 3m+2(10−m)=27, 따라서 m=7입니다.\n확인: n=3이면 기존 총점 21, 새 점수 하나 뒤 평균 8, 세 개 뒤 평균 9로 조건을 만족합니다. 답은 7입니다."
      },
      "en": {
        "prompt": "The mean of n current scores is m. Scoring 11 on the next test raises the mean by 1, while scoring 11 on each of the next three tests raises it by 2. Find m.",
        "hint": "Write the current total as mn and translate each condition into an equation in m and n.",
        "working": "Step 1: One new score gives (mn+11)/(n+1)=m+1, which simplifies to m+n=10.\nStep 2: Three new scores give (mn+33)/(n+3)=m+2, or 3m+2n=27.\nStep 3: Substitute n=10−m: 3m+2(10−m)=27, so m=7.\nCheck: n=3 gives current total 21; the new means are 8 after one score and 9 after three. The answer is 7."
      },
      "zh-Hans": {
        "prompt": "现有n个分数的平均数为m。下一次得11分后平均数增加1；接下来的三次都得11分后平均数增加2。求m。",
        "hint": "把现有总分设为mn，再将两个条件分别写成含m和n的方程。",
        "working": "第1步：增加一次11分得(mn+11)/(n+1)=m+1，化简为m+n=10。\n第2步：增加三次11分得(mn+33)/(n+3)=m+2，化简为3m+2n=27。\n第3步：代入n=10−m，得3m+2(10−m)=27，所以m=7。\n检验：n=3时现有总分为21；加一次后的平均数为8，加三次后的平均数为9。答案是7。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "square-geometry",
      "pythagorean-theorem",
      "vietas-formulas"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "面积为6的外正方形内接着一个面积为4的正方形，四角形成全等直角三角形。设每个三角形两直角边为p、q。求2pq。",
        "hint": "外正方形边长为√6；内正方形边长为2，是直角三角形的斜边。先求p+q与p²+q²。",
        "working": "第1步：p+q=√6，且p²+q²=4。\n第2步：(p+q)²=p²+q²+2pq，因此6=4+2pq。\n第3步：所以2pq=2。也可以把p、q看作方程t²−√6t+1=0的两个根，由韦达定理得pq=1。\n检验：6−4=2正好等于2pq。答案是2。"
      },
      "en": {
        "prompt": "A square of area 6 contains an inscribed square of area 4, forming four congruent right triangles. Let p and q be the legs of one triangle. Find 2pq.",
        "hint": "The outer square has side √6; the inner square has side 2, the triangle’s hypotenuse. Find p+q and p²+q² first.",
        "working": "Step 1: p+q=√6 and p²+q²=4.\nStep 2: (p+q)²=p²+q²+2pq, so 6=4+2pq.\nStep 3: Thus 2pq=2. Equivalently, p and q are roots of t²−√6t+1=0, so Vieta gives pq=1.\nCheck: 6−4=2, which equals 2pq. The answer is 2."
      },
      "zh-Hans": {
        "prompt": "面积为6的外正方形内接着一个面积为4的正方形，四角形成全等直角三角形。设其中一个三角形的两条直角边为p、q。求2pq。",
        "hint": "外正方形边长为√6；内正方形边长为2，是直角三角形的斜边。先求p+q和p²+q²。",
        "working": "第1步：p+q=√6，且p²+q²=4。\n第2步：(p+q)²=p²+q²+2pq，因此6=4+2pq。\n第3步：所以2pq=2。也可把p、q看作方程t²−√6t+1=0的根，由韦达定理得pq=1。\n检验：6−4=2，恰好等于2pq。答案是2。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "divisibility",
      "digits",
      "counting-integers-in-a-range"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "100到999之间有多少个三位正整数N满足：N能被9整除，而且把N的数字倒序后得到的数能被5整除？",
        "hint": "倒序数的个位是N的百位。能被5整除时，百位只能是0或5；N是三位数，所以百位只能为5。",
        "working": "1단계: 뒤집은 수의 일의 자리가 원래 수의 백의 자리이므로, 원래 수의 백의 자리는 5입니다. 따라서 수는 500부터 599까지입니다.\n2단계: 9의 배수 판정법에 따라 십의 자리와 일의 자리의 합은 4 또는 13이어야 합니다.\n3단계: 합이 4인 두 숫자 쌍은 5개, 합이 13인 쌍은 6개이므로 모두 11개입니다.\n확인: 각 수는 끝자리가 5인 수로 뒤집히므로 5의 배수 조건도 만족합니다."
      },
      "en": {
        "prompt": "How many three-digit positive integers N from 100 to 999 are divisible by 9 and have a digit reversal divisible by 5?",
        "hint": "The reversed number ends with the hundreds digit of N. Divisibility by 5 forces that digit to be 0 or 5; it cannot be 0 for a three-digit N.",
        "working": "Step 1: Thus 500≤N≤599.\nStep 2: Divisibility by 9 requires the digit sum to be divisible by 9. If s is the sum of the tens and units digits, then 5+s is a multiple of 9.\nStep 3: Since 0≤s≤18, s is 4 or 13. There are 5 digit pairs summing to 4 and 6 summing to 13, for 11 total.\nCheck: Every reversed number ends in 5, so it is divisible by 5. The count is 11."
      },
      "zh-Hans": {
        "prompt": "从100到999的三位正整数N中，有多少个能被9整除，且将数字倒序后所得的数能被5整除？",
        "hint": "倒序后的个位是N的百位。能被5整除要求该位为0或5；三位数的百位不能为0。",
        "working": "第1步：因此500≤N≤599。\n第2步：N能被9整除要求各位数字之和为9的倍数。设十位与个位之和为s，则5+s是9的倍数。\n第3步：因0≤s≤18，s只能是4或13。数字和为4的数对有5组，为13的有6组，共11个。\n检验：每个倒序数都以5结尾，能被5整除。总数为11。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "inscribed-angle",
      "law-of-sines",
      "optimization"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "평평한 곳에 A, B가 있고 AB=30m입니다. P는 A, B가 아닌 점이며 ∠APB=45°입니다. 가능한 AP의 최댓값을 M이라 할 때 M²/900을 구하세요.",
        "hint": "利用正弦定理求经过A、P、B的圆的直径。AP是一条弦，最大时可取为直径。",
        "working": "第1步：AB对着45°角，所以外接圆直径D=AB/sin45°=30√2。\n第2步：AP是该圆的弦，故AP≤30√2，因此M²≤1800。\n第3步：取P为A的对径点时，AP为直径；此时∠APB=45°，上界能够达到。\n检验：M=30√2，所以M²=1800。"
      },
      "en": {
        "prompt": "Points A and B are 30 m apart on level ground. A point P distinct from A and B satisfies ∠APB=45°. If M is the greatest possible value of AP, find M²/900.",
        "hint": "Use the sine rule to find the diameter of the circle through A, P, and B. AP is a chord and can be a diameter.",
        "working": "Step 1: Since AB is opposite 45°, the circumcircle diameter is D=AB/sin45°=30√2.\nStep 2: AP is a chord, so AP≤30√2 and M²≤1800.\nStep 3: At the point P opposite A on the circle, AP is a diameter and ∠APB=45°, so the bound is attained.\nCheck: M=30√2, hence M²=1800."
      },
      "zh-Hans": {
        "prompt": "平地上A、B两点相距30米。点P不同于A、B，且∠APB=45°。设AP的最大值为M，求M²/900。",
        "hint": "用正弦定理求经过A、P、B的圆的直径。AP是一条弦，最大时可以是直径。",
        "working": "第1步：AB对着45°角，所以外接圆直径D=AB/sin45°=30√2。\n第2步：AP是圆的一条弦，因此AP≤30√2，故M²≤1800。\n第3步：取P为A的对径点，AP就是直径，且∠APB=45°，所以可以达到上界。\n检验：M=30√2，因此M²=1800，M²/900=2。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "factor-counting",
      "basic-probability"
    ],
    "answer": "11",
    "version": {
      "ko": {
        "prompt": "1부터 100까지의 정수 n을 하나 고릅니다. 이어 n의 양의 약수 중 하나를 같은 확률로 고릅니다. 고른 약수가 7의 배수일 확률을 기약분수로 나타낼 때 분자를 구하세요.",
        "hint": "n=7m인 경우를 나누어, 약수 중 7의 배수 비율을 비교하세요.",
        "working": "1단계: 선택한 약수가 7의 배수이려면 n도 7의 배수여야 합니다. n=7m (1≤m≤14)로 둡니다.\n2단계: m이 7의 배수가 아닌 12개 경우에는 약수 중 7의 배수 비율이 1/2입니다. m=7,14 두 경우에는 각각 2/3입니다.\n3단계: 확률은 [12(1/2)+2(2/3)]/100=(6+4/3)/100=11/150입니다.\n확인: 기약분수의 분자는 11입니다."
      },
      "en": {
        "prompt": "Choose an integer n uniformly from 1 through 100, then choose one of its positive divisors uniformly. Find the numerator of the reduced probability that the divisor is a multiple of 7.",
        "hint": "Separate n=7m cases and compare the fraction of divisors divisible by 7.",
        "working": "Step 1: The selected divisor can be a multiple of 7 only if n is. Write n=7m, 1≤m≤14.\nStep 2: For the 12 values of m not divisible by 7, half of n’s divisors are multiples of 7. For m=7 or 14, the fraction is 2/3.\nStep 3: The probability is [12(1/2)+2(2/3)]/100=11/150.\nCheck: The reduced numerator is 11."
      },
      "zh-Hans": {
        "prompt": "从1到100等可能选取整数n，再从n的正因数中等可能选取一个。求所选因数为7的倍数这一概率的最简分数分子。",
        "hint": "分类考虑n=7m，并比较因数中7的倍数所占比例。",
        "working": "第1步：所选因数若是7的倍数，n也必须是7的倍数。令n=7m，1≤m≤14。\n第2步：m有12种取值不被7整除，此时n的因数中一半是7的倍数。m=7或14时，该比例为2/3。\n第3步：概率为[12(1/2)+2(2/3)]/100=11/150。\n检验：最简分数的分子是11。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "circle-area",
      "arithmetic-sequence",
      "summation"
    ],
    "answer": "46",
    "version": {
      "ko": {
        "prompt": "同心圆的半径为1,2,…,2n。将半径2j−1与2j之间的圆环涂色，j=1,…,n。若涂色总面积至少为1000π，求满足条件的最少圆数。",
        "hint": "제j 고리 넓이를 π[(2j)²−(2j−1)²]로 나타내 합한 뒤 연속한 n을 비교하세요.",
        "working": "1단계: j번째 고리의 넓이는 π[(2j)²−(2j−1)²]=π(4j−1)입니다.\n2단계: 전체 넓이는 πΣ(4j−1)=π(2n²+n)입니다.\n3단계: 2n²+n≥1000인 최소 n은 23입니다. n=22일 때 990, n=23일 때 1081입니다.\n확인: 반지름이 1부터 2n까지 있어 원은 46개입니다."
      },
      "en": {
        "prompt": "Concentric circles have radii 1,2,…,2n. Shade the annulus between radii 2j−1 and 2j for each j=1,…,n. If the shaded area is at least 1000π, find the least number of circles.",
        "hint": "Write the jth annulus area as π[(2j)²−(2j−1)²], sum, and compare consecutive n.",
        "working": "Step 1: The jth annulus has area π[(2j)²−(2j−1)²]=π(4j−1).\nStep 2: The total is πΣ(4j−1)=π(2n²+n).\nStep 3: The least n with 2n²+n≥1000 is 23: the values at 22 and 23 are 990 and 1081.\nCheck: There are 2n=46 circles."
      },
      "zh-Hans": {
        "prompt": "同心圆的半径为1,2,…,2n。将半径2j−1与2j之间的圆环涂色，j=1,…,n。若涂色总面积至少为1000π，求最少圆数。",
        "hint": "先把第j个圆环面积写成π[(2j)²−(2j−1)²]，求和并比较相邻n。",
        "working": "第1步：第j个圆环面积为π[(2j)²−(2j−1)²]=π(4j−1)。\n第2步：总面积为πΣ(4j−1)=π(2n²+n)。\n第3步：满足2n²+n≥1000的最小n为23；n=22时为990，n=23时为1081。\n检验：共有2n=46个圆。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "combinations",
      "ratio-and-proportion"
    ],
    "answer": "36",
    "version": {
      "ko": {
        "prompt": "循环赛中每对选手比赛一次。左手选手有n人，右手选手有2n人。左手选手的总胜场数是右手选手的1.4倍。求可能的最少比赛总场数。",
        "hint": "먼저 전체 경기 수 T를 조합으로 나타내고 7:5 승수 비를 사용하세요.",
        "working": "1단계: 총 경기 수는 T=C(3n,2)입니다. 승수는 왼손잡이 7T/12, 오른손잡이 5T/12이므로 T는 12의 배수입니다.\n2단계: 오른손잡이끼리의 경기 수 C(2n,2)=n(2n−1)은 모두 오른손잡이 승리입니다. 따라서 5T/12≥n(2n−1), 정리하면 n≤3입니다.\n3단계: n=1,2,3에서 T=3,15,36이고 12의 배수인 것은 36뿐입니다.\n확인: n=3이면 오른손잡이가 내부 15경기, 왼손잡이가 나머지 21경기를 이길 수 있어 21:15=7:5입니다."
      },
      "en": {
        "prompt": "The total is C(3n,2). Every game between two right-handed players adds a right-handed win; use this to bound n.",
        "hint": "First express the total number T of games as a binomial coefficient and use the 7:5 win ratio.",
        "working": "Step 1: The total is T=C(3n,2). The win totals are 7T/12 and 5T/12, so T is divisible by 12.\nStep 2: The 2n right-handed players have C(2n,2)=n(2n−1) games among themselves, all won by a right-handed player. Thus 5T/12≥n(2n−1), which simplifies to n≤3.\nStep 3: For n=1,2,3, T=3,15,36; only 36 is divisible by 12.\nCheck: At n=3, right-handed players can win their 15 internal games and left-handed players the other 21, giving 21:15=7:5."
      },
      "zh-Hans": {
        "prompt": "循环赛中每对选手比赛一次。左撇子有n人，右撇子有2n人。左撇子的总胜场数是右撇子的1.4倍。求最少比赛总场数。",
        "hint": "先用组合数表示总场数T，再利用胜场比7:5。",
        "working": "第1步：总场数T=C(3n,2)。两组胜场分别为7T/12和5T/12，因此T须为12的倍数。\n第2步：2n名右撇子之间有C(2n,2)=n(2n−1)场，胜者必是右撇子。因此5T/12≥n(2n−1)，化简得n≤3。\n第3步：n=1、2、3时T=3、15、36，只有36能被12整除。\n检验：n=3时右撇子赢组内15场，左撇子赢其余21场，比例为21:15=7:5。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "pythagorean-triple",
      "rectangle",
      "systematic-listing"
    ],
    "answer": "14",
    "version": {
      "ko": {
        "prompt": "14×12 직사각형 ABCD에서 A(0,12), B(14,12), C(14,0), D(0,0)입니다. P는 DC 위의 점이고 PA와 PB가 모두 정수입니다. 가능한 모든 DP의 합을 구하세요.",
        "hint": "높이 12인 직각삼각형에서 정수 변을 갖는 피타고라스 삼쌍을 나열한 뒤 양쪽 거리 조건을 함께 적용하세요.",
        "working": "1단계: DP=x라 두면 PA²=x²+12², PB²=(14−x)²+12²입니다.\n2단계: m²−x²=144를 (m−x)(m+x)=144로 인수분해합니다. 1≤x≤13에서 같은 홀짝을 갖는 인수쌍은 (6,24), (8,18)뿐이므로 x=9,5입니다. 따라서 PA가 정수이려면 x는 5 또는 9입니다.\n3단계: PB가 정수이려면 14−x도 5 또는 9여야 합니다. x=5와 9는 모두 가능하며, 두 거리쌍은 각각 (13,15), (15,13)입니다.\n확인: 가능한 DP의 합은 5+9=14입니다."
      },
      "en": {
        "prompt": "In rectangle ABCD with A(0,12), B(14,12), C(14,0), D(0,0), point P lies on DC. Both PA and PB are integers. Find the sum of all possible values of DP.",
        "hint": "List Pythagorean triples with one leg 12, then impose both distance conditions.",
        "working": "Step 1: Let DP=x. Then PA²=x²+12² and PB²=(14−x)²+12².\nStep 2: Factor m²−x²=144 as (m−x)(m+x)=144. For 1≤x≤13, the same-parity factor pairs are (6,24) and (8,18), giving x=9 and x=5. Thus PA is integral only for x=5 or 9.\nStep 3: The condition for PB likewise requires 14−x to be 5 or 9. Both x=5 and x=9 work.\nCheck: The sum of possible DP lengths is 5+9=14."
      },
      "zh-Hans": {
        "prompt": "在矩形ABCD中，A(0,12)、B(14,12)、C(14,0)、D(0,0)。点P在线段DC上，且PA、PB均为整数。求所有可能的DP长度之和。",
        "hint": "列出一条直角边为12的勾股数，再同时使用两段距离条件。",
        "working": "第1步：设DP=x，则PA²=x²+12²，PB²=(14−x)²+12²。\n第2步：将m²−x²=144分解为(m−x)(m+x)=144。在1≤x≤13时，奇偶性相同的因数对只有(6,24)和(8,18)，对应x=9和x=5。因此PA为整数时x只能为5或9。\n第3步：PB为整数还要求14−x是5或9。x=5、9均满足。\n检验：所有可能的DP长度之和为5+9=14。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "eulers-polyhedron-formula",
      "polyhedron",
      "graph-theory",
      "double-counting"
    ],
    "answer": "8",
    "version": {
      "ko": {
        "prompt": "一个凸多面体有12个菱形面。每个顶点处有3条或4条棱相交。求有3条棱相交的顶点数。",
        "hint": "면에서 센 변으로 모서리 수를 구하고, 오일러 공식으로 꼭짓점 수를 구한 뒤 차수 합을 세세요.",
        "working": "1단계: 면에서 센 변의 수는 12×4=48입니다. 모서리마다 두 면에 속하므로 E=24입니다.\n2단계: V−E+F=2에서 V=24−12+2=14입니다.\n3단계: 차수 3인 꼭짓점이 x개이면 3x+4(14−x)=2E=48이므로 x=8입니다.\n확인: 8×3+6×4=48=2E입니다."
      },
      "en": {
        "prompt": "Count edges from face-edge incidences, use Euler’s formula, then sum vertex degrees.",
        "hint": "Find edges from the faces, vertices from Euler’s formula, then count degrees.",
        "working": "Step 1: The faces have 12×4=48 edge incidences. Each edge belongs to two faces, so E=24.\nStep 2: Euler’s formula V−E+F=2 gives V=24−12+2=14.\nStep 3: If x vertices have degree 3, then 3x+4(14−x)=2E=48, so x=8.\nCheck: 8×3+6×4=48=2E."
      },
      "zh-Hans": {
        "prompt": "一个凸多面体有12个菱形面。每个顶点处有3条或4条棱相交。求度数为3的顶点数。",
        "hint": "由面数边得棱数，用欧拉公式求顶点数，再统计顶点度数。",
        "working": "第1步：各面共有12×4=48个边棱关联。每条棱属于两个面，所以E=24。\n第2步：由欧拉公式V−E+F=2，得V=24−12+2=14。\n第3步：若有x个顶点度数为3，则3x+4(14−x)=2E=48，解得x=8。\n检验：8×3+6×4=48=2E。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "transformation",
      "perpendicular-bisector",
      "coordinate-geometry"
    ],
    "answer": "3",
    "version": {
      "ko": {
        "prompt": "一次旋转把A(0,1)映到A′(3,4)，把B(3,3)映到B′(5,1)。求旋转中心到A的距离。",
        "hint": "대응점 쌍의 수직이등분선 두 개의 교점을 구하세요.",
        "working": "1단계: 회전 중심 O는 OA=OA′, OB=OB′이므로 두 수직이등분선의 교점입니다.\n2단계: AA′의 중점은 (3/2,5/2), 기울기는 1이므로 수직이등분선은 y=−x+4입니다. BB′의 중점은 (4,2), 기울기는 −1이므로 수직이등분선은 y=x−2입니다.\n3단계: 두 직선의 교점은 O=(3,1)입니다.\n확인: OA=3입니다."
      },
      "en": {
        "prompt": "The center lies on both perpendicular bisectors of a point and its image.",
        "hint": "Find the intersection of the two perpendicular bisectors.",
        "working": "Step 1: The rotation center O satisfies OA=OA′ and OB=OB′, so it is the intersection of the two perpendicular bisectors.\nStep 2: AA′ has midpoint (3/2,5/2) and slope 1, so its perpendicular bisector is y=−x+4. BB′ has midpoint (4,2) and slope −1, so its perpendicular bisector is y=x−2.\nStep 3: Their intersection is O=(3,1).\nCheck: OA=3."
      },
      "zh-Hans": {
        "prompt": "旋转将A(0,1)映到A′(3,4)，将B(3,3)映到B′(5,1)。求旋转中心到A的距离。",
        "hint": "求两组对应点连线的垂直平分线交点。",
        "working": "第1步：旋转中心O满足OA=OA′、OB=OB′，因此是两条垂直平分线的交点。\n第2步：AA′中点为(3/2,5/2)，斜率为1，垂直平分线为y=−x+4。BB′中点为(4,2)，斜率为−1，垂直平分线为y=x−2。\n第3步：两线交于O=(3,1)。\n检验：OA=3。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "answer": "18",
    "version": {
      "ko": {
        "prompt": "用红、蓝、绿、黄四种颜色填入3×3方格，要求每个相邻2×2方块都包含四种颜色。若左上角固定为红色，共有多少种填法？",
        "hint": "왼쪽 위 2×2 블록을 먼저 정한 뒤, 가로·세로로 이웃한 블록마다 빠진 색을 강제하세요.",
        "working": "1단계: 왼쪽 위 2×2 블록은 네 색을 하나씩 써야 합니다. 왼쪽 위 칸을 고정하면 나머지는 3!=6가지입니다.\n2단계: 왼쪽 위 블록이 정해지면 오른쪽 위·왼쪽 아래 블록의 새 두 칸은 각 블록의 빠진 두 색을 서로 다른 순서로 넣습니다.\n3단계: 왼쪽 위 블록을 [a b; d e]라 쓰면 c,f는 {a,d}, g,h는 {a,b}입니다. 오른쪽 아래 블록에는 e,f,h가 서로 달라야 하므로 허용되는 (f,h)는 (a,b), (d,a), (d,b) 세 가지입니다. 나머지 c,g와 마지막 칸은 각각 정해집니다.\n확인: 6×3=18가지입니다."
      },
      "en": {
        "prompt": "Fill a 3×3 grid with four colors so every 2×2 subgrid has all four colors. If the upper-left cell is red, how many colorings are possible?",
        "hint": "Choose the upper-left 2×2 block, then force the missing colors in adjacent blocks.",
        "working": "Step 1: The upper-left 2×2 block must use all four colors. With its upper-left cell fixed, the other cells have 3!=6 arrangements.\nStep 2: Once that block is fixed, each adjacent 2×2 block forces its two new cells to be the two missing colors, in either order.\nStep 3: Write the upper-left block as [a b; d e]. Then c,f are {a,d}, and g,h are {a,b}. The lower-right block requires e,f,h to be distinct, leaving (f,h)=(a,b),(d,a),(d,b). The other cells are then forced.\nCheck: There are 6×3=18 colorings."
      },
      "zh-Hans": {
        "prompt": "用红、蓝、绿、黄四种颜色填3×3方格，要求每个2×2子方格都包含四种颜色。左上角固定红色，共有多少种填法？",
        "hint": "先确定左上角2×2方块，再利用相邻方块中缺少的颜色。",
        "working": "第1步：左上角2×2方块必须各用一种颜色。左上格固定后，其余三格有3!=6种排列。\n第2步：该方块确定后，右上和左下方块的新两格必须填入各自缺少的两种颜色，可按两种顺序排列。\n第3步：把左上方块写成[a b; d e]，则c、f取{a,d}，g、h取{a,b}。右下方块要求e、f、h互不相同，允许(f,h)=(a,b)、(d,a)、(d,b)三种，其余格子随之确定。\n检验：共6×3=18种。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "polynomial",
      "substitution"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "首一整系数多项式P(x)满足P(0)=P(3)=P(8)=0且P(1)=28。求P(x)可能的最小次数。",
        "hint": "세 근을 이용해 최소 차수 다항식을 먼저 구하고 x=1에서 값을 확인하세요.",
        "working": "1단계: 세 근을 갖는 삼차 단항식은 P(x)=x(x−3)(x−8)이고 P(1)=14입니다. 따라서 차수 3은 조건을 만족하지 않습니다.\n2단계: P(x)=x(x−3)(x−8)(x+1)로 두면 단항 정수 계수 다항식이며 P(1)=1·(−2)·(−7)·2=28입니다.\n확인: 삼차는 불가능하고 사차 예가 존재하므로 최소 차수는 4입니다."
      },
      "en": {
        "prompt": "三个已知根确定了最低次首一多项式。比较它在x=1处的值，并构造达到该次数的例子。",
        "hint": "Use the three roots to get the least-degree polynomial, then evaluate at x=1.",
        "working": "Step 1: The monic cubic with the three roots is P(x)=x(x−3)(x−8), and P(1)=14, so degree 3 cannot work.\nStep 2: P(x)=x(x−3)(x−8)(x+1) is monic with integer coefficients and has P(1)=1·(−2)·(−7)·2=28.\nCheck: Degree 3 is impossible and a degree-4 example exists, so the minimum is 4."
      },
      "zh-Hans": {
        "prompt": "首一整系数多项式P(x)满足P(0)=P(3)=P(8)=0、P(1)=28。求最小可能次数。",
        "hint": "先由三个根写出最低次多项式，再计算x=1时的值。",
        "working": "第1步：以这三个数为根的首一三次多项式是P(x)=x(x−3)(x−8)，且P(1)=14，因此三次不满足条件。\n第2步：取P(x)=x(x−3)(x−8)(x+1)，它是首一整系数多项式，且P(1)=1·(−2)·(−7)·2=28。\n检验：三次不可行，而四次可行，所以最小次数为4。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "tangent-circles",
      "coordinate-geometry",
      "symmetry"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "반지름이 1인 두 원의 중심은 수평선 위에 있고, 중심 사이의 거리는 2/3입니다. 가장 큰 원 C3은 두 원 모두에 내접합니다. 원 C4의 중심은 두 큰 원 중심을 잇는 선분의 수직이등분선 위에 있으며, C4는 C1에 내접하고 C3에 외접합니다. C4 반지름의 기약분수 분자를 구하세요.",
        "hint": "두 큰 원의 중심 중점과 C4의 중심을 이용해 직각삼각형을 세우세요.",
        "working": "1단계: 두 큰 원 중심의 중점 M은 각 중심에서 1/3 떨어져 있습니다. 가장 큰 공통 내접원 C3의 반지름은 1−1/3=2/3입니다.\n2단계: C4의 중심 P도 수직이등분선 위에 있으므로 P, M, C1이 만드는 직각삼각형에서 MP=2/3+r, C1P=1−r입니다.\n3단계: 피타고라스 정리로 (1/3)²+(2/3+r)²=(1−r)²입니다. 정리하면 (10/3)r=4/9, 따라서 r=2/15입니다.\n확인: 기약분수의 분자는 2입니다."
      },
      "en": {
        "prompt": "Two circles of radius 1 have centers on a horizontal line 2/3 unit apart. The largest circle C3 is internally tangent to both. Circle C4 has its center on the perpendicular bisector of the two centers, is internally tangent to C1 and externally tangent to C3. Find the numerator of the reduced radius of C4.",
        "hint": "Use the midpoint of the large centers and the center of C4 to form a right triangle.",
        "working": "Step 1: The midpoint M of the two unit-circle centers is 1/3 from either center. The largest common internally tangent circle C3 has radius 1−1/3=2/3.\nStep 2: The center P of C4 lies on the perpendicular bisector. Thus MP=2/3+r and C1P=1−r.\nStep 3: Pythagoras gives (1/3)²+(2/3+r)²=(1−r)², so (10/3)r=4/9 and r=2/15.\nCheck: The reduced numerator is 2."
      },
      "zh-Hans": {
        "prompt": "两个半径为1的圆心位于同一条水平线上，彼此相距2/3。最大圆C3同时与两圆内切。圆C4的圆心在两大圆圆心连线的垂直平分线上，且与C1内切、与C3外切。求C4半径最简分数的分子。",
        "hint": "用两大圆圆心中点与C4圆心构成直角三角形。",
        "working": "第1步：两大单位圆圆心的中点M到各圆心均为1/3。最大公共内切圆C3半径为1−1/3=2/3。\n第2步：C4圆心P也在垂直平分线上，因此MP=2/3+r、C1P=1−r。\n第3步：由勾股定理，(1/3)²+(2/3+r)²=(1−r)²，得(10/3)r=4/9，所以r=2/15。\n检验：最简分数的分子是2。"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "difference-of-squares",
      "factor",
      "diophantine-equation"
    ],
    "answer": "15",
    "version": {
      "ko": {
        "prompt": "正整数N有两对因数，第一对之差为20，第二对之差为23，且每对因数的乘积都等于N。求N的各位数字之和。",
        "hint": "두 쌍을 a,a+20과 c,c+23으로 놓고 작은 수의 크기 관계를 이용하세요.",
        "working": "1단계: 간격이 더 큰 두 번째 쌍의 작은 수는 더 작으므로 a=c+k (k는 양의 정수)로 둡니다.\n2단계: c(c+23)=(c+k)(c+k+20)을 전개하면 (3−2k)c=k(k+20)입니다.\n3단계: 오른쪽은 양수이므로 3−2k>0, 따라서 k=1입니다. c=21, a=22이고 N=22×42=924입니다.\n확인: 21×44도 924입니다. 자릿수 합은 9+2+4=15입니다."
      },
      "en": {
        "prompt": "Write the pairs as a,a+20 and c,c+23, then equate their products.",
        "hint": "Set the pairs to a,a+20 and c,c+23; use the order of their smaller factors.",
        "working": "Step 1: The pair with the larger gap has the smaller lower factor, so write a=c+k for a positive integer k.\nStep 2: Expanding c(c+23)=(c+k)(c+k+20) gives (3−2k)c=k(k+20).\nStep 3: The right side is positive, so k=1. Then c=21, a=22, and N=22×42=924.\nCheck: 21×44 is also 924. The digit sum is 15."
      },
      "zh-Hans": {
        "prompt": "正整数N有两对因数，第一对相差20，第二对相差23，且两对乘积都为N。求N的各位数字之和。",
        "hint": "设两对因数为a、a+20和c、c+23，再比较较小因数。",
        "working": "第1步：间隔较大的那对因数，其较小因数更小，因此设a=c+k，其中k为正整数。\n第2步：展开c(c+23)=(c+k)(c+k+20)，得(3−2k)c=k(k+20)。\n第3步：右边为正数，所以k=1。于是c=21、a=22，N=22×42=924。\n检验：21×44也等于924，各位数字之和为15。"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "regular-polygon",
      "area",
      "area-decomposition"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "边长为3的正六边形内，放入6个互不重叠、边长为1的正六边形。若未覆盖面积为A，求2A/√3。",
        "hint": "정육각형 넓이는 (3√3/2)×(한 변)²입니다.",
        "working": "1단계: 한 변 s인 정육각형의 넓이는 (3√3/2)s²입니다. 큰 넓이는 27√3/2입니다.\n2단계: 작은 정육각형 6개의 넓이 합은 6×3√3/2=9√3입니다.\n3단계: A=27√3/2−9√3=9√3/2입니다.\n확인: 2A/√3=9입니다."
      },
      "en": {
        "prompt": "The area of a regular hexagon is proportional to the square of its side length. Subtract the six small areas.",
        "hint": "A regular hexagon’s area is (3√3/2) times the square of its side.",
        "working": "Step 1: A regular hexagon of side s has area (3√3/2)s². The large area is 27√3/2.\nStep 2: The six small hexagons have total area 6(3√3/2)=9√3.\nStep 3: Thus A=27√3/2−9√3=9√3/2.\nCheck: 2A/√3=9."
      },
      "zh-Hans": {
        "prompt": "边长3的正六边形中放有6个互不重叠、边长1的正六边形。设空白面积为A，求2A/√3。",
        "hint": "正六边形面积等于(3√3/2)乘以边长的平方。",
        "working": "第1步：边长为s的正六边形面积为(3√3/2)s²，大六边形面积为27√3/2。\n第2步：六个小六边形面积总和为6(3√3/2)=9√3。\n第3步：A=27√3/2−9√3=9√3/2。\n检验：2A/√3=9。"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "graph-theory",
      "symmetry",
      "basic-probability"
    ],
    "answer": "7",
    "version": {
      "ko": {
        "prompt": "正二十面体棱构成一个图。固定顶点R，再从其余11个顶点中等可能选出不同顶点组成有序对(Q,S)。求“R到Q的最短棱路径长大于R到S”的概率最简分数的分子。",
        "hint": "정이십면체 꼭짓점을 R로부터의 최단 모서리 경로 길이에 따라 분류하세요.",
        "working": "1단계: R에서 거리 1,2,3인 꼭짓점 수는 각각 5,5,1입니다.\n2단계: 무순서 쌍은 C(11,2)=55개입니다. 같은 거리 쌍은 C(5,2)+C(5,2)=20개이므로 다른 거리 쌍은 35개입니다.\n3단계: 다른 거리 쌍마다 먼 점이 Q가 되는 순서는 하나입니다. 전체 순서쌍은 11×10=110개이므로 확률은 35/110=7/22입니다.\n확인: 기약분수의 분자는 7입니다."
      },
      "en": {
        "prompt": "按到R的最短棱数给顶点分层，统计距离相等与不等的点对。",
        "hint": "Group the icosahedron vertices by shortest edge distance from R.",
        "working": "Step 1: There are 5, 5 and 1 vertices at distances 1, 2 and 3 from R.\nStep 2: There are C(11,2)=55 unordered pairs. Equal-distance pairs number C(5,2)+C(5,2)=20, leaving 35 pairs at unequal distances.\nStep 3: In each unequal pair exactly one ordering puts the farther vertex at Q. There are 11×10=110 ordered pairs, so the probability is 35/110=7/22.\nCheck: The reduced numerator is 7."
      },
      "zh-Hans": {
        "prompt": "正二十面体的棱构成图。固定顶点R，从其余11点中等可能选不同点组成有序对(Q,S)。求d(R,Q)>d(R,S)的概率最简分数的分子。",
        "hint": "按各顶点到R的最短棱路径长度分类。",
        "working": "第1步：到R的距离为1、2、3的顶点分别有5、5、1个。\n第2步：无序点对有C(11,2)=55对。同距离点对为C(5,2)+C(5,2)=20对，因此不同距离点对有35对。\n第3步：每对不同距离的点只有一种次序使较远者为Q。共有11×10=110个有序对，概率为35/110=7/22。\n检验：最简分数的分子是7。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2023 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
