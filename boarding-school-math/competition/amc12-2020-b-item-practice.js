// GFIELD-authored, item-specific analogous practice linked to 2020 AMC 12B questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "8",
    "tags": [
      "sum-of-first-n-odd-numbers",
      "perfect-square",
      "radical"
    ],
    "version": {
      "ko": {
        "prompt": "전시장의 좌석 구역은 차례로 1개, 3개, 5개, …의 좌석을 갖는다. 첫 n개 구역의 좌석 수 합이 √2025 + √361일 때, n을 구하여라.",
        "hint": "홀수의 누적합이 어떤 모양을 이루는지 떠올리고, 두 근호를 먼저 간단히 하라.",
        "working": "1. 첫 n개의 양의 홀수의 합은 등차수열의 합이므로 n(1 + (2n−1)) ÷ 2 = n²이다.\n2. √2025 = 45이고 √361 = 19이므로 n² = 64이다.\n3. n은 양의 정수이므로 n = 8이다.\n4. 확인하면 첫 8개 홀수의 합은 64이므로 조건을 만족한다."
      },
      "en": {
        "prompt": "The seating sections in an exhibition hall have 1, 3, 5, … seats, respectively. If the total number of seats in the first n sections is √2025 + √361, find n.",
        "hint": "Notice the shape of a cumulative sum of odd numbers, then simplify the two radicals.",
        "working": "1. The sum of the first n positive odd numbers is an arithmetic-series sum: n(1 + (2n−1)) ÷ 2 = n².\n2. Since √2025 = 45 and √361 = 19, we have n² = 64.\n3. Because n is a positive integer, n = 8.\n4. The first 8 odd numbers sum to 64, so this value satisfies the condition."
      },
      "zh-Hans": {
        "prompt": "某展览馆的座位区依次有1、3、5、……个座位。若前n个区域的座位总数等于√2025 + √361，求n。",
        "hint": "先观察连续奇数的累加和会形成什么数，再化简两个根式。",
        "working": "1. 前n个正奇数的和是等差数列的和：n(1 + (2n−1)) ÷ 2 = n²。\n2. 因为√2025 = 45且√361 = 19，所以n² = 64。\n3. n是正整数，因此n = 8。\n4. 验算前8个奇数的和为64，符合条件。"
      }
    }
  },
  {
    "number": 2,
    "answer": "70",
    "tags": [
      "difference-of-squares"
    ],
    "version": {
      "ko": {
        "prompt": "두 정사각형 타일의 변의 길이는 각각 양의 정수 cm이고, 넓이의 차는 420 cm²이다. 두 변의 길이 차가 6 cm일 때, 두 변의 길이의 합을 구하여라.",
        "hint": "넓이의 차를 두 변의 차와 합의 곱으로 보면, 구하려는 합을 바로 찾을 수 있다.",
        "working": "1. 큰 정사각형의 변을 a cm, 작은 정사각형의 변을 b cm라 하면 a−b = 6이다.\n2. 넓이의 차는 a²−b² = (a−b)(a+b) = 420이다.\n3. 따라서 6(a+b) = 420이고, a+b = 70이다.\n4. a = 38, b = 32이면 두 조건을 모두 만족하므로 답은 70이다."
      },
      "en": {
        "prompt": "Two square tiles have positive integer side lengths in centimeters, and their areas differ by 420 square centimeters. If their side lengths differ by 6 centimeters, find the sum of their side lengths.",
        "hint": "View the area difference as the product of the difference and the sum of the side lengths.",
        "working": "1. Let a centimeters be the larger side length and b centimeters the smaller; then a−b = 6.\n2. The area difference is a²−b² = (a−b)(a+b) = 420.\n3. Thus 6(a+b) = 420, so a+b = 70.\n4. Side lengths 38 and 32 satisfy both conditions, confirming the answer is 70."
      },
      "zh-Hans": {
        "prompt": "两块正方形瓷砖的边长都是正整数厘米，面积相差420平方厘米。若两条边长相差6厘米，求两条边长之和。",
        "hint": "把面积差看作边长之差与边长之和的乘积。",
        "working": "1. 设较大的边长为a厘米，较小的边长为b厘米，则a−b = 6。\n2. 面积差为a²−b² = (a−b)(a+b) = 420。\n3. 因此6(a+b) = 420，所以a+b = 70。\n4. 边长38厘米和32厘米满足两个条件，故答案为70。"
      }
    }
  },
  {
    "number": 3,
    "answer": "154",
    "tags": [
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "학교 축제에 처음 입장한 어른 수와 학생 수의 비는 3:8이었다. 어른 12명이 더 들어오고 학생 4명이 나간 뒤, 어른 수와 학생 수의 비는 1:2가 되었다. 처음 입장한 사람은 모두 몇 명이었는가?",
        "hint": "처음의 두 인원수를 3과 8의 같은 배수로 놓고, 변동 후의 비를 적용하기 전에 각각의 변동을 반영하라.",
        "working": "1. 처음 어른 수와 학생 수를 각각 3k명, 8k명이라 하자. 여기서 k는 양의 정수이다.\n2. 변동 후의 비가 1:2이므로 2(3k+12) = 8k−4이다. 학생 수 8k−4는 양수이다.\n3. 식을 풀면 6k+24 = 8k−4이므로 k = 14이다.\n4. 처음 인원은 3k+8k = 11k = 154명이다. 변동 후에는 어른 54명, 학생 108명으로 비가 1:2가 되어 조건과 맞는다."
      },
      "en": {
        "prompt": "At a school festival, the original ratio of adults to students was 3:8. Then 12 adults arrived and 4 students left, after which the ratio of adults to students was 1:2. How many people were there originally?",
        "hint": "Represent the original counts using one common scale factor, and account for each change before applying the new ratio.",
        "working": "1. Let the original numbers of adults and students be 3k and 8k, respectively, where k is a positive integer.\n2. The updated ratio is 1:2, so 2(3k+12) = 8k−4. The updated student count, 8k−4, is positive.\n3. Solving gives 6k+24 = 8k−4, so k = 14.\n4. The original total was 3k+8k = 11k = 154. After the changes, there are 54 adults and 108 students, whose ratio is 1:2."
      },
      "zh-Hans": {
        "prompt": "学校庆典开始时，成人与学生的人数之比是3:8。随后有12名成人入场，4名学生离场，此时成人与学生的人数之比变为1:2。开始时共有多少人？",
        "hint": "用同一个倍数表示原来的两类人数，再把人数变化计入后使用新的比例。",
        "working": "1. 设开始时有3k名成人和8k名学生，其中k是正整数。\n2. 变化后的人数之比为1:2，因此2(3k+12) = 8k−4。变化后的学生人数8k−4为正。\n3. 解得6k+24 = 8k−4，所以k = 14。\n4. 开始时共有3k+8k = 11k = 154人。变化后有54名成人和108名学生，人数之比确为1:2。"
      }
    }
  },
  {
    "number": 4,
    "answer": "89",
    "tags": [
      "prime",
      "angle-sum"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형의 세 내각의 크기는 모두 소수인 정수 도수이고, 그중 두 내각의 크기는 서로 같다. 가장 큰 내각의 크기를 구하여라.",
        "hint": "소수의 홀짝 성질로 특별한 각을 먼저 찾아낸 뒤, 삼각형의 내각의 합을 이용하라.",
        "working": "1. 2가 아닌 소수는 모두 홀수이다. 세 각이 모두 홀수라면 합도 홀수여서 180°가 될 수 없으므로, 한 각은 2°이다.\n2. 2°인 각이 두 개라면 나머지 각은 176°로 소수가 아니므로, 2°인 각은 하나뿐이다. 같은 두 각의 크기를 p°라 하자.\n3. 내각의 합으로 2p+2 = 180이므로 p = 89이다.\n4. 89는 2, 3, 5, 7로 나누어떨어지지 않아 소수이다. 따라서 각은 2°, 89°, 89°이고 가장 큰 각은 89°이다."
      },
      "en": {
        "prompt": "The three angle measures of a triangle, in degrees, are all prime integers, and two of the angles are equal. Find the measure of the largest angle, in degrees.",
        "hint": "Use the parity of prime numbers to identify the exceptional angle before applying the triangle angle sum.",
        "working": "1. Every prime other than 2 is odd. If all three angles were odd, their sum would be odd, not 180°, so one angle must be 2°.\n2. There cannot be two 2° angles, since the third would be 176°, which is not prime. Let each of the equal angles be p°.\n3. The angle sum gives 2p+2 = 180, so p = 89.\n4. The number 89 is not divisible by 2, 3, 5, or 7, so it is prime. The angles are 2°, 89°, and 89°, and the largest is 89°."
      },
      "zh-Hans": {
        "prompt": "一个三角形的三个内角的度数都是素数，并且其中两个角相等。求最大内角的度数。",
        "hint": "先利用素数的奇偶性找出特殊的角，再使用三角形内角和。",
        "working": "1. 除2以外的素数都是奇数。如果三个角都是奇数，它们的和就是奇数，不可能等于180°，所以有一个角是2°。\n2. 如果有两个角都是2°，第三个角就会是176°，不是素数。因此2°的角只有一个。设相等的两个角都是p°。\n3. 根据内角和，2p+2 = 180，所以p = 89。\n4. 89不能被2、3、5或7整除，因此是素数。三个角为2°、89°、89°，最大角是89°。"
      }
    }
  },
  {
    "number": 5,
    "answer": "11/24",
    "tags": [
      "system-of-equations",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "양의 유리수 x와 y에 대하여 x+2를 y로 나눈 몫과 y+1을 x로 나눈 몫이 모두 5/3이다. x를 x+y로 나눈 몫을 구하여라.",
        "hint": "두 나눗셈 조건을 일차방정식으로 바꾼 뒤, 한 변수를 소거하라.",
        "working": "1. 두 조건에 교차 곱셈을 적용하면 3(x+2) = 5y, 3(y+1) = 5x이다.\n2. 이를 3x−5y = −6, 5x−3y = 3으로 정리한다. 첫 식에 5를 곱하고 둘째 식에 3을 곱해 빼면 16y = 39이므로 y = 39/16이다. 대입하면 x = 33/16이다.\n3. x+y = 72/16이므로 x를 x+y로 나눈 몫은 33/72 = 11/24이다.\n4. 확인하면 (x+2)를 y로 나눈 몫은 65/39 = 5/3이고, (y+1)을 x로 나눈 몫은 55/33 = 5/3이다."
      },
      "en": {
        "prompt": "The positive rational numbers x and y satisfy these conditions: when x+2 is divided by y, the quotient is 5/3; when y+1 is divided by x, the quotient is also 5/3. Find the quotient when x is divided by x+y.",
        "hint": "Turn both quotient conditions into linear equations, then eliminate one variable.",
        "working": "1. Cross-multiplying the conditions gives 3(x+2) = 5y and 3(y+1) = 5x.\n2. Rewrite these as 3x−5y = −6 and 5x−3y = 3. Multiply the first equation by 5 and the second by 3, then subtract to get 16y = 39, so y = 39/16. Substitution gives x = 33/16.\n3. Since x+y = 72/16, the quotient when x is divided by x+y is 33/72 = 11/24.\n4. Checking, (x+2) divided by y is 65/39 = 5/3, and (y+1) divided by x is 55/33 = 5/3."
      },
      "zh-Hans": {
        "prompt": "正有理数x和y满足：x+2除以y所得的商是5/3；y+1除以x所得的商也是5/3。求x除以x+y所得的商。",
        "hint": "先把两个商的条件改写成一次方程，再消去一个未知数。",
        "working": "1. 对两个条件交叉相乘，得到3(x+2) = 5y和3(y+1) = 5x。\n2. 整理为3x−5y = −6和5x−3y = 3。第一式乘以5，第二式乘以3，再相减，得16y = 39，所以y = 39/16。代入可得x = 33/16。\n3. 因为x+y = 72/16，所以x除以x+y所得的商为33/72 = 11/24。\n4. 验算：(x+2)除以y所得的商为65/39 = 5/3；(y+1)除以x所得的商为55/33 = 5/3。"
      }
    }
  },
  {
    "number": 6,
    "answer": "1430",
    "tags": [
      "factorial",
      "factoring",
      "perfect-square"
    ],
    "version": {
      "ko": {
        "prompt": "15!×m이 완전제곱수가 되도록 하는 가장 작은 양의 정수 m을 구하여라.",
        "hint": "소인수들을 짝지어 보라. 지수가 홀수인 소수에만 짝을 하나 보태면 된다.",
        "working": "1. 15!에서 소수 2, 3, 5, 7, 11, 13의 지수는 차례로 11, 6, 3, 2, 1, 1이다.\n2. 완전제곱수에서는 모든 소인수의 지수가 짝수여야 하므로, 지수가 홀수인 소수는 2, 5, 11, 13이다.\n3. 각 소수는 m에 적어도 한 번씩 들어가야 하며, 그 밖의 소인수는 필요하지 않다. 따라서 가장 작은 m은 2×5×11×13=1430이다.\n4. 곱한 뒤에는 모든 소인수의 지수가 짝수가 되므로 조건을 만족한다."
      },
      "en": {
        "prompt": "Find the least positive integer m such that 15! × m is a perfect square.",
        "hint": "Pair the prime factors. Only primes occurring an odd number of times need a partner.",
        "working": "1. In 15!, the exponents of 2, 3, 5, 7, 11, and 13 are 11, 6, 3, 2, 1, and 1, respectively.\n2. Every prime exponent in a perfect square must be even, so the primes with odd exponents are 2, 5, 11, and 13.\n3. Each of these four primes must occur in m at least once; no other prime factor is needed. Thus the least possible m is 2 × 5 × 11 × 13 = 1430.\n4. Multiplying by this m makes every prime exponent even, so it works."
      },
      "zh-Hans": {
        "prompt": "求使 15!×m 成为完全平方数的最小正整数 m。",
        "hint": "把质因数配成对；只有指数为奇数的质数需要补上一个因数。",
        "working": "1. 在 15! 的质因数分解中，质数 2、3、5、7、11、13 的指数依次为 11、6、3、2、1、1。\n2. 完全平方数中每个质因数的指数都必须是偶数，因此指数为奇数的质数是 2、5、11、13。\n3. 这四个质数都必须至少在 m 中出现一次，其他质因数都不需要。因此最小的 m 为 2×5×11×13=1430。\n4. 乘上这个 m 后，所有质因数的指数都变成偶数，符合条件。"
      }
    }
  },
  {
    "number": 7,
    "answer": "20",
    "tags": [
      "slope",
      "quadratic",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "제1사분면에 놓인 직사각형의 한 꼭짓점은 원점이고, 두 변은 각각 양의 x축과 양의 y축 위에 놓여 있다. 원점과 마주 보는 꼭짓점은 (0,10)과 (8,0)을 잇는 선분 위에 있다. 가능한 직사각형의 넓이의 최댓값은 몇 제곱 단위인가?",
        "hint": "가로를 늘리면 선분 위의 높이는 줄어든다. 이 맞바꿈이 만들어 내는 넓이의 이차식에서 최댓값을 찾아라.",
        "working": "1. 선분의 기울기는 (0−10)/(8−0)=−5/4이므로 그 직선은 y=10−(5x)/4이다. 직사각형의 가로 x는 0<x<8이다.\n2. 넓이는 A=xy=10x−(5/4)x²=20−(5/4)(x−4)²이다.\n3. (x−4)²≥0이므로 A≤20이며, x=4는 허용 범위에 있다. 따라서 최댓값은 20이다."
      },
      "en": {
        "prompt": "A rectangle in the first quadrant has one vertex at the origin and two sides along the positive coordinate axes. Its opposite vertex lies on the line segment joining (0, 10) and (8, 0). What is the greatest possible area, in square units?",
        "hint": "As the width grows, the height along the segment shrinks. Find the best tradeoff by examining the resulting quadratic area.",
        "working": "1. The segment has slope (0−10)/(8−0)=−5/4, so its line is y=10−(5x)/4. The rectangle's width x satisfies 0<x<8.\n2. Its area is A=xy=10x−(5/4)x²=20−(5/4)(x−4)².\n3. Since (x−4)²≥0, A≤20; equality occurs at x=4, which is allowed. The greatest area is 20."
      },
      "zh-Hans": {
        "prompt": "一个位于第一象限的矩形有一个顶点在原点，两条边分别沿正 x 轴和正 y 轴。与原点相对的顶点在线段 (0, 10) 与 (8, 0) 之间。矩形面积的最大值是多少平方单位？",
        "hint": "宽度增加时，线段上的高度会减少。考察由这种取舍得到的面积二次式，找出最大值。",
        "working": "1. 该线段的斜率为 (0−10)/(8−0)=−5/4，所以所在直线为 y=10−(5x)/4。矩形的宽 x 满足 0<x<8。\n2. 面积 A=xy=10x−(5/4)x²=20−(5/4)(x−4)²。\n3. 因为 (x−4)²≥0，所以 A≤20；当 x=4 时等号成立，且 x=4 符合范围。因此最大面积为 20。"
      }
    }
  },
  {
    "number": 8,
    "answer": "12",
    "tags": [
      "completing-the-square",
      "diophantine-equation",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "x²+4x+y²−6y=12를 만족하는 정수 순서쌍 (x,y)의 개수를 구하여라.",
        "hint": "일차항을 제곱식 안으로 옮긴 뒤, 제곱들의 합이 고정된 점을 이용해 가능한 경우를 제한하라.",
        "working": "1. 완전제곱식으로 정리하면 (x+2)²+(y−3)²=25이다.\n2. u=x+2, v=y−3이라 두면 u와 v는 정수이고, 각 제곱은 25 이하이다. 가능한 제곱수는 0, 1, 4, 9, 16, 25이다.\n3. 이 중 합이 25인 순서 있는 제곱수 쌍은 (0,25), (9,16), (16,9), (25,0)뿐이다.\n4. 양 끝의 경우는 각각 2개의 부호 선택이 있고, 가운데 두 경우는 각각 4개씩 있다. 따라서 순서쌍은 2+4+4+2=12개이다."
      },
      "en": {
        "prompt": "How many ordered pairs of integers (x, y) satisfy x² + 4x + y² − 6y = 12?",
        "hint": "Absorb the linear terms into squares, then use the fixed sum of the squares to limit the possible cases.",
        "working": "1. Completing the square gives (x+2)²+(y−3)²=25.\n2. Let u=x+2 and v=y−3. Both are integers, and each square is at most 25, so the possible square values are 0, 1, 4, 9, 16, and 25.\n3. The only ordered pairs of these square values that sum to 25 are (0,25), (9,16), (16,9), and (25,0).\n4. The first and last cases each give 2 sign choices; each middle case gives 4. The total is 2+4+4+2=12."
      },
      "zh-Hans": {
        "prompt": "满足 x²+4x+y²−6y=12 的整数有序数对 (x,y) 有多少个？",
        "hint": "把一次项并入平方项，再利用平方和固定这一点限制可能的情况。",
        "working": "1. 配方得 (x+2)²+(y−3)²=25。\n2. 令 u=x+2、v=y−3，则 u、v 均为整数，且各自的平方不超过 25。可能的平方值为 0、1、4、9、16、25。\n3. 这些平方值中，和为 25 的有序数对只有 (0,25)、(9,16)、(16,9)、(25,0)。\n4. 第一种和最后一种情况各有 2 种符号选择；中间两种情况各有 4 种。总数为 2+4+4+2=12。"
      }
    }
  },
  {
    "number": 9,
    "answer": "96",
    "tags": [
      "cone",
      "volume",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "밑면의 반지름이 6 cm이고 모선의 길이가 10 cm인 직원뿔의 부피가 cπ cm³일 때, c를 구하여라.",
        "hint": "축을 지나는 단면에서 모선, 반지름, 높이가 직각삼각형을 이룬다.",
        "working": "1. 축을 지나는 단면에서 높이 h, 반지름 6, 모선 10은 직각삼각형을 이룬다. 따라서 h²+6²=10²이고, 높이는 양수이므로 h=8이다.\n2. 원뿔의 부피는 V=(πr²h)/3=(π·6²·8)/3=96π cm³이다.\n3. 따라서 c=96이다."
      },
      "en": {
        "prompt": "A right circular cone has base radius 6 cm and slant height 10 cm. If its volume is cπ cm³, find c.",
        "hint": "In an axial cross-section, the slant height, radius, and vertical height form a right triangle.",
        "working": "1. In an axial cross-section, the height h, radius 6, and slant height 10 form a right triangle. Thus h²+6²=10², and the positive height is h=8.\n2. The cone's volume is V=(πr²h)/3=(π·6²·8)/3=96π cm³.\n3. Therefore c=96."
      },
      "zh-Hans": {
        "prompt": "一个直圆锥的底面半径为 6 cm，母线长为 10 cm。若它的体积为 cπ cm³，求 c。",
        "hint": "在经过圆锥轴的截面中，母线、底面半径和高构成一个直角三角形。",
        "working": "1. 在轴截面中，高 h、底面半径 6 和母线 10 构成直角三角形。因此 h²+6²=10²；高为正数，所以 h=8。\n2. 圆锥的体积 V=(πr²h)/3=(π·6²·8)/3=96π cm³。\n3. 因此 c=96。"
      }
    }
  },
  {
    "number": 10,
    "answer": "144",
    "tags": [
      "coordinate-geometry",
      "circle",
      "power-of-a-point"
    ],
    "version": {
      "ko": {
        "prompt": "원 x²+y²=25와 점 P=(13,0)을 생각하자. P를 지나고 기울기가 1/4인 직선이 원과 만나는 두 점을 A, B라 할 때, 두 거리 PA와 PB의 곱을 구하여라.",
        "hint": "직선 위의 점을 하나의 매개변수로 나타내 두 교점을 이차방정식의 두 근으로 표현하라. 근의 곱이 거리의 곱을 결정한다.",
        "working": "1. 직선 위의 점을 X(t)=(13+4t,t)로 나타내면 방향벡터의 길이는 √17이다.\n2. 원의 방정식에 대입하면 (13+4t)²+t²=25, 즉 17t²+104t+144=(t+4)(17t+36)=0이다. 따라서 두 매개변수는 −4와 −36/17이며 둘 다 음수이다.\n3. 각 거리는 √17|t|이므로 PA×PB=17×(4×36/17)=144이다.\n4. 이는 OP²−5²=13²−5²=144와도 일치하며, P의 원에 대한 거듭제곱이다."
      },
      "en": {
        "prompt": "Consider the circle x² + y² = 25 and the point P=(13, 0). A line through P with slope 1/4 meets the circle at A and B. Find the product of the lengths PA and PB.",
        "hint": "Represent points on the secant with one parameter so the intersections become the roots of a quadratic. Their root product controls the distance product.",
        "working": "1. Write a point on the line as X(t)=(13+4t, t); its direction vector has length √17.\n2. Substitution into the circle gives (13+4t)²+t²=25, or 17t²+104t+144=(t+4)(17t+36)=0. Thus the two parameter values are −4 and −36/17, both negative.\n3. Each distance is √17|t|, so PA×PB=17×(4×36/17)=144.\n4. This also equals OP²−5²=13²−5²=144, the power of P with respect to the circle."
      },
      "zh-Hans": {
        "prompt": "考虑圆 x²+y²=25 和点 P=(13,0)。过 P 且斜率为 1/4 的直线与圆交于 A、B。求线段 PA 与 PB 的长度之积。",
        "hint": "用一个参数表示割线上的点，使两个交点成为同一个二次方程的根；根的乘积会决定距离之积。",
        "working": "1. 将直线上的点写成 X(t)=(13+4t,t)，其方向向量的长度为 √17。\n2. 代入圆的方程得 (13+4t)²+t²=25，即 17t²+104t+144=(t+4)(17t+36)=0。因此两个参数值为 −4 和 −36/17，且都为负数。\n3. 每段距离为 √17|t|，所以 PA×PB=17×(4×36/17)=144。\n4. 这个结果也等于 OP²−5²=13²−5²=144，即点 P 对该圆的幂。"
      }
    }
  },
  {
    "number": 11,
    "answer": "2/3",
    "tags": [
      "regular-polygon",
      "area-decomposition",
      "inclusion-exclusion"
    ],
    "version": {
      "ko": {
        "prompt": "정육각형 ABCDEF의 꼭짓점이 이 순서로 놓여 있고 중심은 O이다. 삼각형 ACE와 BDF를 그린다. 두 삼각형 중 적어도 하나에 포함되는 영역의 넓이는 정육각형 넓이의 몇 분의 몇인가? 겹친 부분은 한 번만 세고, 답은 기약분수로 써라.",
        "hint": "두 큰 삼각형과 중심의 겹치는 영역을 먼저 살핀 뒤, 겹친 부분을 한 번만 세어 넓이를 구하라.",
        "working": "1. 정육각형의 한 변을 s라 하자. 정육각형은 한 변이 s인 정삼각형 6개로 나뉘므로 넓이는 3√3s²/2이다. 삼각형 ACE와 BDF의 한 변은 각각 √3s이므로, 각 삼각형의 넓이는 정육각형 넓이의 1/2이다.\n2. 각 정삼각형의 내접원 반지름은 s/2이다. 두 삼각형의 교집합은 변의 방향이 60°씩 다른 경계로 둘러싸인 정육각형이며, 그 내접원 반지름은 s/2이다. 원래 정육각형의 내접원 반지름은 √3s/2이므로, 교집합의 넓이는 정육각형 넓이의 (1/√3)² = 1/3이다.\n3. 포함-배제 원리에 따라 두 삼각형의 합집합 넓이 비율은 1/2 + 1/2 − 1/3 = 2/3이다."
      },
      "en": {
        "prompt": "The vertices of regular hexagon ABCDEF are named in order, and its center is O. Draw triangles ACE and BDF. What fraction of the hexagon’s area lies in at least one of the two triangles? Count the overlap only once, and give your answer as a reduced fraction.",
        "hint": "Compare the two large triangles with their central overlap, then count the union without counting the overlap twice.",
        "working": "1. Let the hexagon’s side length be s. It is made of six equilateral triangles of side s, so its area is 3√3s²/2. Each of ACE and BDF has side length √3s, so each has half the hexagon’s area.\n2. The inradius of each equilateral triangle is s/2. Their intersection is a regular hexagon bounded by sides in directions 60° apart, with inradius s/2. The original hexagon’s inradius is √3s/2, so the intersection has 1/3 of the hexagon’s area, since areas of similar regular hexagons scale as the square of their inradii.\n3. By inclusion-exclusion, the fraction in the union is 1/2 + 1/2 − 1/3 = 2/3."
      },
      "zh-Hans": {
        "prompt": "正六边形 ABCDEF 的顶点按此顺序命名，中心为 O。作三角形 ACE 和 BDF。正六边形中至少属于这两个三角形之一的部分，占正六边形面积的几分之几？重叠部分只计算一次，答案写成最简分数。",
        "hint": "先比较两个大三角形及它们在中心附近的重叠区域，再避免重复计算重叠部分。",
        "working": "1. 设正六边形的边长为 s。它可分成 6 个边长为 s 的等边三角形，所以面积为 3√3s²/2。三角形 ACE 和 BDF 的边长都是 √3s，因此每个三角形的面积都是正六边形面积的 1/2。\n2. 每个等边三角形的内切圆半径为 s/2。两个三角形的交集是一个正六边形，它的边界方向每隔 60°，内切圆半径为 s/2。原正六边形的边心距为 √3s/2；相似正六边形的面积比等于边心距比的平方，因此交集面积是原正六边形面积的 1/3。\n3. 用容斥原理，两个三角形并集的面积占比为 1/2 + 1/2 − 1/3 = 2/3。"
      }
    }
  },
  {
    "number": 12,
    "answer": "84",
    "tags": [
      "coordinate-geometry",
      "chord",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "원 x² + y² = 25와 직선 3x + 4y = 10은 서로 다른 두 점 P, Q에서 만난다. 선분 PQ의 길이의 제곱 |PQ|²을 구하여라.",
        "hint": "직선 위의 점을 x로 나타내고, 교점의 x좌표의 합과 곱으로 두 x좌표 차이의 제곱을 구하라.",
        "working": "1. 직선에서 y = (10 − 3x)/4이므로 원의 방정식에 대입하면 25x² − 60x − 300 = 0이다. 두 근을 xP, xQ라 하자.\n2. 비에타 공식에 따라 xP + xQ = 12/5, xP·xQ = −12이다. 따라서 (xP − xQ)² = (12/5)² − 4(−12) = 1344/25이다.\n3. 직선의 기울기는 −3/4이므로 y좌표의 차이는 x좌표의 차이의 −3/4배이다. 따라서 |PQ|² = (xP − xQ)² + (yP − yQ)² = (25/16)(1344/25) = 84이다."
      },
      "en": {
        "prompt": "The circle x² + y² = 25 and the line 3x + 4y = 10 intersect at two distinct points P and Q. Find the square of the length of segment PQ, |PQ|².",
        "hint": "Express y in terms of x on the line, then use the sum and product of the intersection x-coordinates to find their squared difference.",
        "working": "1. On the line, y = (10 − 3x)/4. Substituting into the circle gives 25x² − 60x − 300 = 0. Let its roots be xP and xQ.\n2. By Viète’s formulas, xP + xQ = 12/5 and xP·xQ = −12. Hence (xP − xQ)² = (12/5)² − 4(−12) = 1344/25.\n3. The line’s slope is −3/4, so the difference in the y-coordinates is −3/4 times the difference in the x-coordinates. Thus |PQ|² = (xP − xQ)² + (yP − yQ)² = (25/16)(1344/25) = 84."
      },
      "zh-Hans": {
        "prompt": "圆 x² + y² = 25 与直线 3x + 4y = 10 相交于两个不同的点 P、Q。求线段 PQ 长度的平方 |PQ|²。",
        "hint": "先用 x 表示直线上的 y，再利用两个交点的 x 坐标之和与积，求出它们之差的平方。",
        "working": "1. 直线上 y = (10 − 3x)/4。代入圆的方程，得到 25x² − 60x − 300 = 0。设两根为 xP 和 xQ。\n2. 由韦达定理，xP + xQ = 12/5，xP·xQ = −12。因此 (xP − xQ)² = (12/5)² − 4(−12) = 1344/25。\n3. 直线的斜率为 −3/4，所以两个 y 坐标之差等于 x 坐标之差的 −3/4。于是 |PQ|² = (xP − xQ)² + (yP − yQ)² = (25/16)(1344/25) = 84。"
      }
    }
  },
  {
    "number": 13,
    "answer": "5",
    "tags": [
      "logarithm",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x > 1이 log₂(x − 1) + log₂(x + 3) = log₂ 32를 만족한다. x의 값을 구하여라.",
        "hint": "두 로그를 먼저 하나의 곱으로 합친 다음, 대수적으로 얻은 두 근 중 정의역에 맞는 값을 고르라.",
        "working": "1. 로그의 성질에 따라 log₂((x − 1)(x + 3)) = log₂ 32이다.\n2. 밑이 같은 로그 함수는 일대일이므로 (x − 1)(x + 3) = 32이다.\n3. 전개하면 x² + 2x − 35 = 0이고, 인수분해하면 (x + 7)(x − 5) = 0이다. 따라서 x = −7 또는 x = 5이다.\n4. 조건 x > 1에 맞는 값은 x = 5뿐이다."
      },
      "en": {
        "prompt": "A real number x > 1 satisfies log₂(x − 1) + log₂(x + 3) = log₂ 32. Find x.",
        "hint": "Combine the logarithms into one product first, then use the domain to select the valid algebraic root.",
        "working": "1. The logarithm product rule gives log₂((x − 1)(x + 3)) = log₂ 32.\n2. Since logarithms with the same base are one-to-one, (x − 1)(x + 3) = 32.\n3. Expanding gives x² + 2x − 35 = 0, which factors as (x + 7)(x − 5) = 0. Thus x = −7 or x = 5.\n4. The condition x > 1 leaves x = 5."
      },
      "zh-Hans": {
        "prompt": "实数 x > 1 满足 log₂(x − 1) + log₂(x + 3) = log₂ 32。求 x。",
        "hint": "先把两个对数合并成一个乘积，再根据定义域选出符合条件的代数根。",
        "working": "1. 根据对数的乘法法则，log₂((x − 1)(x + 3)) = log₂ 32。\n2. 相同底数的对数函数是一一对应的，因此 (x − 1)(x + 3) = 32。\n3. 展开得 x² + 2x − 35 = 0，因式分解为 (x + 7)(x − 5) = 0。因此 x = −7 或 x = 5。\n4. 由条件 x > 1，只有 x = 5 符合。"
      }
    }
  },
  {
    "number": 14,
    "answer": "2",
    "tags": [
      "combinatorial-game",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "원 위에 점 14개가 일정한 간격으로 놓여 있다. 두 사람이 번갈아 점 하나를 고른다. 이미 고른 점과 그 양옆의 점은 고를 수 없다. 마지막으로 점을 고른 사람이 이긴다. 두 사람이 모두 최선의 방법으로 경기할 때 첫 번째 사람이 이기면 1, 두 번째 사람이 이기면 2를 답하여라.",
        "hint": "한 점을 중심을 기준으로 180° 돌리면 어느 점에 놓이는지 생각해 보자.",
        "working": "1. 각 점을 원의 중심에 대해 180° 돌렸을 때 놓이는 점과 짝짓는다. 이렇게 일곱 쌍을 만들 수 있고, 같은 쌍의 두 점은 서로 이웃하지 않는다.\n2. 두 번째 사람은 첫 번째 사람이 고른 점과 짝을 이루는 점을 고른다. 직전까지 고른 점들의 배치는 180° 돌려도 같았으므로, 첫 번째 사람이 고를 수 있던 점의 짝도 그때 고를 수 있었다.\n3. 막 고른 점과 그 짝은 서로 이웃하지 않으므로, 두 번째 사람은 여전히 그 짝을 고를 수 있다. 이 응답 뒤에는 배치가 다시 180° 회전에 대해 대칭이다.\n4. 두 번째 사람은 상대의 모든 수에 응답할 수 있다. 유한 번의 선택으로 끝나는 게임이므로 마지막 선택을 하는 사람은 두 번째 사람이다."
      },
      "en": {
        "prompt": "Fourteen equally spaced spots lie on a circle. Two players alternate choosing one spot. A spot cannot be chosen if it has already been chosen or is next to a chosen spot. The player who makes the last legal choice wins. With optimal play, give 1 if the first player wins or 2 if the second player wins.",
        "hint": "Consider where a spot moves under a 180° rotation about the center.",
        "working": "1. Pair every spot with the spot opposite it under a 180° rotation. This makes seven pairs, and the spots in any one pair are not adjacent.\n2. The second player chooses the spot opposite the first player’s choice each turn. Before the first player’s move, the chosen spots were symmetric under a 180° rotation. If a spot was legal then, so was its opposite.\n3. The first player’s new choice cannot block the opposite spot because the two are not adjacent. Choosing that opposite spot restores the symmetry.\n4. Thus every move by the first player has a legal reply. The game is finite, so the second player makes the last legal choice."
      },
      "zh-Hans": {
        "prompt": "圆周上有 14 个等距排列的点。两人轮流选择一个点。已经选过的点及其两侧相邻的点都不能再选。最后一次合法选点的人获胜。两人都采用最佳策略时，先手赢就答 1，后手赢就答 2。",
        "hint": "把圆周上的一个点绕圆心旋转 180°，想一想它会落在哪里。",
        "working": "1. 将每个点与绕圆心旋转 180° 后到达的对面点配对。得到七对，每对中的两个点都不相邻。\n2. 每次先手选点后，后手选它正对面的点。先手行动前，已选点的排列在旋转 180° 后不变，所以当时一个点可以选，它的对面点也可以选。\n3. 先手新选的点和对面点不相邻，因此不会使对面点变得不可选。后手选完对面点后，已选点的排列又恢复旋转对称。\n4. 所以先手每次行动后，后手都可以回应。游戏必在有限步内结束，后手会完成最后一次合法选点。"
      }
    }
  },
  {
    "number": 15,
    "answer": "125",
    "tags": [
      "graph-theory",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 다섯 마을 A, B, C, D, E를 무방향 도로로 연결한다. 한 마을에서 자기 자신으로 가는 도로는 없고, 두 마을 사이에는 도로가 최대 하나만 있다. 전체 도로망은 연결되어 있고 도로는 정확히 4개이다. 가능한 도로망의 수를 구하여라.",
        "hint": "먼저 이런 연결망이 트리임을 보인 뒤, 차수의 합으로 가능한 차수 경우를 나누어 세라.",
        "working": "1. 5개 꼭짓점을 연결하려면 적어도 4개의 간선이 필요하다. 만약 사이클이 있다면 그 사이클의 간선 하나를 제거해도 연결은 유지되지만 간선이 3개만 남아 모순이다. 따라서 이 도로망은 트리이다.\n2. 트리의 차수 합은 2 × 4 = 8이고 모든 차수는 양의 정수이다. 가능한 차수 목록은 (4,1,1,1,1), (3,2,1,1,1), (2,2,2,1,1)이다.\n3. 첫 번째 경우에는 차수가 4인 마을을 고르는 5가지가 있다. 두 번째 경우에는 차수가 3인 마을과 차수가 2인 마을을 고르는 방법이 5×4가지이다. 두 마을이 연결되지 않으면 차수가 3인 마을은 차수가 1인 세 마을과 모두 연결되어 차수가 2인 마을이 고립된다. 따라서 두 마을은 연결되어야 하며, 차수가 2인 마을의 다른 이웃은 세 마을 중 하나이다. 두 번째 경우는 5×4×3=60가지이다.\n4. 마지막 경우는 다섯 마을을 일렬로 배열한 뒤 양방향 순서는 같은 도로망으로 세므로 5!을 2로 나눈 60가지이다.\n5. 따라서 가능한 도로망은 5 + 60 + 60 = 125개이다."
      },
      "en": {
        "prompt": "Five distinct towns A, B, C, D, and E are connected by undirected roads. No road joins a town to itself, and at most one road connects any pair of towns. The network is connected and has exactly four roads. How many different road networks are possible?",
        "hint": "First show that every such network is a tree, then count the possible degree cases separately.",
        "working": "1. Connecting five vertices requires at least four edges. If the network had a cycle, removing one edge of that cycle would leave it connected with only three edges, which is impossible. Hence every such network is a tree.\n2. The sum of its vertex degrees is 2 × 4 = 8, and every degree is positive. The possible degree lists are (4,1,1,1,1), (3,2,1,1,1), and (2,2,2,1,1).\n3. In the first case, there are 5 choices for the degree-4 town. In the second, choose the degree-3 and degree-2 towns in 5×4 ways. If they are not adjacent, the degree-3 town uses all three degree-1 towns as its neighbours and isolates the degree-2 town. Thus the two towns must be adjacent. There are 3 choices for the other neighbour of the degree-2 town, giving 5×4×3=60 networks.\n4. In the last case, the network is a path. Arrange the five towns in order; reversing the order gives the same path, so this case contributes 5! divided by 2, or 60 networks.\n5. The total is 5 + 60 + 60 = 125."
      },
      "zh-Hans": {
        "prompt": "五个不同的城镇 A、B、C、D、E 由无向道路连接。没有道路从某个城镇连回自身，任意两个城镇之间至多有一条道路。整个道路网连通，且恰有 4 条道路。共有多少种不同的道路网？",
        "hint": "先说明每个道路网都是树，再按顶点度数的可能情况分别计数。",
        "working": "1. 连通 5 个顶点至少需要 4 条边。如果道路网有环，删去环上的一条边仍然连通，却只剩 3 条边，矛盾。因此每个道路网都是树。\n2. 树的顶点度数总和为 2 × 4 = 8，而且每个度数都是正整数。可能的度数列表为 (4,1,1,1,1)、(3,2,1,1,1) 和 (2,2,2,1,1)。\n3. 第一种情形中，度数为 4 的城镇有 5 种选择。第二种情形中，选择度数为 3 和度数为 2 的城镇有 5×4 种方法。如果这两个城镇不相邻，度数为 3 的城镇便要与三个度数为 1 的城镇相连，使度数为 2 的城镇无法连入路网。因此这两个城镇必须相邻，度数为 2 的城镇还有 3 种选择另一个相邻城镇的方法，共 5×4×3=60 种路网。\n4. 最后一种情况是路径。把 5 个城镇排成一列；反向排列表示同一条路径，所以有 5! ÷ 2 = 60 个道路网。\n5. 总数为 5 + 60 + 60 = 125。"
      }
    }
  },
  {
    "number": 16,
    "answer": "1/3",
    "tags": [
      "basic-probability",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "한 학교에서 고학년 학생 5명과 저학년 학생 4명 중 3명을 뽑아 위원회를 만든다. 모든 3인 위원회가 같은 확률로 선택된다. 고학년 학생 중 2명은 장비 조작 교육을 받았다. 위원회에 고학년 학생이 정확히 2명 포함되고, 그중 적어도 1명이 교육을 받은 학생일 확률을 기약분수로 구하여라.",
        "hint": "고학년 학생의 쌍을 먼저 세고, 교육을 받은 학생이 전혀 없는 쌍을 빼면 조건을 자연스럽게 반영할 수 있다.",
        "working": "1. C(a,b)를 a개 중 b개를 고르는 방법의 수라고 하자. 전체 위원회 수는 C(9,3)=84이다.\n2. 고학년 5명 중 교육을 받은 학생이 적어도 한 명 포함된 쌍은 C(5,2)−C(3,2)=10−3=7쌍이다.\n3. 각 쌍에 대해 저학년 4명 중 한 명을 고를 수 있으므로 조건을 만족하는 위원회는 7×4=28개이다.\n4. 따라서 확률은 28/84=1/3이다."
      },
      "en": {
        "prompt": "A school forms a committee by choosing 3 students from 5 seniors and 4 juniors. Every 3-student committee is equally likely. Two of the seniors have been trained to operate a device. Find, as a reduced fraction, the probability that the committee has exactly 2 seniors and at least one of them is trained.",
        "hint": "Count the senior pairs first, excluding pairs with no trained student, and then complete each committee with a junior.",
        "working": "1. Let C(a,b) denote the number of ways to choose b objects from a. There are C(9,3)=84 committees in total.\n2. The number of pairs of seniors containing at least one trained student is C(5,2)−C(3,2)=10−3=7.\n3. For each such pair, there are 4 choices of junior, so 7×4=28 committees meet the conditions.\n4. The probability is 28/84=1/3."
      },
      "zh-Hans": {
        "prompt": "一所学校从5名高年级学生和4名低年级学生中选出3人组成委员会，所有三人委员会被选中的概率相同。5名高年级学生中有2人受过设备操作培训。求委员会恰有2名高年级学生，且这2人中至少有1名受训者的概率，并用最简分数表示。",
        "hint": "先数符合条件的高年级学生对子，再排除不含受训者的对子，最后补选一名低年级学生。",
        "working": "1. 记 C(a,b) 为从 a 个对象中选 b 个的方法数。委员会总数为 C(9,3)=84。\n2. 含至少一名受训者的高年级学生对子有 C(5,2)−C(3,2)=10−3=7 对。\n3. 每一对可搭配4名低年级学生中的任意一人，所以符合条件的委员会有 7×4=28 个。\n4. 所求概率为 28/84=1/3。"
      }
    }
  },
  {
    "number": 17,
    "answer": "21",
    "tags": [
      "roots-of-unity",
      "complex-number",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "i²=−1이고 ζ=(1+√3i)/2라고 하자. 다항식 P(x)=(x−ζ)(x−ζ²)(x−ζ⁴)(x−ζ⁵)로 정의한다. P(2)의 값을 구하여라.",
        "hint": "서로 켤레인 단위원의 거듭제곱들을 먼저 짝지으면, 복소수 인수들이 실수 계수의 이차식으로 정리된다.",
        "working": "1. ζ⁶=1이고 ζ⁵은 ζ의 켤레복소수이다. 따라서 ζ+ζ⁵=1, ζζ⁵=1이므로 (x−ζ)(x−ζ⁵)=x²−x+1이다.\n2. 마찬가지로 ζ²과 ζ⁴은 켤레복소수이고 ζ²+ζ⁴=−1, ζ²ζ⁴=1이다. 따라서 (x−ζ²)(x−ζ⁴)=x²+x+1이다.\n3. 그러므로 P(x)=(x²−x+1)(x²+x+1)=x⁴+x²+1이다.\n4. P(2)=2⁴+2²+1=16+4+1=21이다."
      },
      "en": {
        "prompt": "Let i²=−1 and let ζ=(1+√3i)/2. Define the polynomial P(x)=(x−ζ)(x−ζ²)(x−ζ⁴)(x−ζ⁵). Find P(2).",
        "hint": "Pair the conjugate powers of the root of unity first; each pair becomes a real quadratic factor.",
        "working": "1. Since ζ⁶=1, ζ⁵ is the complex conjugate of ζ. Thus ζ+ζ⁵=1 and ζζ⁵=1, so (x−ζ)(x−ζ⁵)=x²−x+1.\n2. Likewise, ζ² and ζ⁴ are conjugates, with ζ²+ζ⁴=−1 and ζ²ζ⁴=1. Hence (x−ζ²)(x−ζ⁴)=x²+x+1.\n3. Therefore P(x)=(x²−x+1)(x²+x+1)=x⁴+x²+1.\n4. P(2)=2⁴+2²+1=16+4+1=21."
      },
      "zh-Hans": {
        "prompt": "设 i²=−1，ζ=(1+√3i)/2。定义多项式 P(x)=(x−ζ)(x−ζ²)(x−ζ⁴)(x−ζ⁵)。求 P(2)。",
        "hint": "先把单位根中互为共轭的幂配成一对，这样每一对因子都会化为实系数二次式。",
        "working": "1. 因为 ζ⁶=1，ζ⁵是ζ的共轭复数，所以 ζ+ζ⁵=1 且 ζζ⁵=1。因此 (x−ζ)(x−ζ⁵)=x²−x+1。\n2. 同理，ζ²与ζ⁴互为共轭，且 ζ²+ζ⁴=−1、ζ²ζ⁴=1。因此 (x−ζ²)(x−ζ⁴)=x²+x+1。\n3. 所以 P(x)=(x²−x+1)(x²+x+1)=x⁴+x²+1。\n4. P(2)=2⁴+2²+1=16+4+1=21。"
      }
    }
  },
  {
    "number": 18,
    "answer": "36",
    "tags": [
      "coordinate-geometry",
      "area-decomposition",
      "special-right-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 정사각형 ABCD의 꼭짓점은 A=(0,0), B=(12,0), C=(12,12), D=(0,12)이다. 점 E는 선분 AC 위에 있고, 직선 AB까지의 수선거리는 3이다. 삼각형 BDE의 넓이를 구하여라.",
        "hint": "정사각형의 대각선이 만드는 45° 방향으로 E의 좌표를 정한 뒤, 큰 삼각형의 넓이에서 두 작은 넓이를 빼라.",
        "working": "1. 정사각형의 대각선 AC는 꼭짓점 A의 90° 각을 이등분하므로 45-45-90 삼각형의 방향을 따른다. 따라서 AC 위에서는 x좌표와 y좌표가 같다.\n2. AB는 x축이고 E의 AB까지의 수선거리가 3이므로 E의 y좌표는 3이다. 따라서 E=(3,3)이다.\n3. 삼각형 ABD의 넓이는 ½×12×12=72이고, 삼각형 ABE와 ADE의 넓이는 각각 ½×12×3=18이다.\n4. 삼각형 ABD를 ABE, ADE, BDE로 나누면 삼각형 BDE의 넓이는 72−18−18=36이다."
      },
      "en": {
        "prompt": "In the coordinate plane, square ABCD has vertices A=(0,0), B=(12,0), C=(12,12), and D=(0,12). Point E lies on segment AC, and its perpendicular distance from line AB is 3. Find the area of triangle BDE.",
        "hint": "Use the diagonal’s 45° direction to locate E, then subtract the two smaller triangle areas from the larger one.",
        "working": "1. The diagonal AC bisects the 90° angle at A, so it follows the direction of a 45-45-90 triangle. Thus points on AC have equal x- and y-coordinates.\n2. Line AB is the x-axis, so E’s y-coordinate is 3. Hence E=(3,3).\n3. The area of triangle ABD is ½×12×12=72. The areas of triangles ABE and ADE are each ½×12×3=18.\n4. Triangle ABD is partitioned into triangles ABE, ADE, and BDE. Therefore the area of BDE is 72−18−18=36."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，正方形 ABCD 的顶点为 A=(0,0)、B=(12,0)、C=(12,12)、D=(0,12)。点 E 在线段 AC 上，且 E 到直线 AB 的垂直距离为3。求三角形 BDE 的面积。",
        "hint": "利用正方形对角线的45°方向确定 E 的坐标，再用大三角形面积减去两个小三角形的面积。",
        "working": "1. 对角线 AC 平分顶点 A 的90°角，因此沿着45-45-90三角形的方向延伸；AC 上的点横、纵坐标相等。\n2. 直线 AB 是 x 轴，E 到 AB 的垂直距离为3，所以 E 的纵坐标为3，得 E=(3,3)。\n3. 三角形 ABD 的面积为 ½×12×12=72；三角形 ABE 和 ADE 的面积都为 ½×12×3=18。\n4. 三角形 ABD 被分成三角形 ABE、ADE 和 BDE，所以三角形 BDE 的面积为 72−18−18=36。"
      }
    }
  },
  {
    "number": 19,
    "answer": "4",
    "tags": [
      "transformation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수에 대해 변환 T(x)=|x−4|+1을 정의한다. 정수 n이 0≤n≤10을 만족할 때, T를 두 번 적용하여 T(T(n))=n이 되는 n은 몇 개인가?",
        "hint": "절댓값 변환이 방향을 바꾸는 지점들을 기준으로 나누어, 각 구간에서 두 번 적용한 결과를 살펴보라.",
        "working": "1. 두 번 적용하면 T(T(n))=||n−4|−3|+1이다.\n2. 0≤n≤4이면 이는 |1−n|+1이다. n=0일 때는 2이므로 해가 아니고, 1≤n≤4이면 값이 n이므로 네 정수 모두 해이다.\n3. 4<n≤7이면 T(T(n))=8−n이다. 이를 n과 같게 두면 n=4가 나오지만 이 구간에는 속하지 않는다.\n4. 7<n≤10이면 T(T(n))=n−6이므로 n과 같을 수 없다. 따라서 해는 1, 2, 3, 4로 모두 4개이다."
      },
      "en": {
        "prompt": "Define the transformation T(x)=|x−4|+1 for real x. For an integer n with 0≤n≤10, apply T twice. How many such n satisfy T(T(n))=n?",
        "hint": "Split at the points where the absolute-value transformation changes direction, then track the result on each interval.",
        "working": "1. Applying T twice gives T(T(n))=||n−4|−3|+1.\n2. If 0≤n≤4, this is |1−n|+1. It equals 2 when n=0, so 0 is not a solution; for 1≤n≤4 it equals n, giving four solutions.\n3. If 4<n≤7, then T(T(n))=8−n. Equating this to n gives n=4, which is outside this interval.\n4. If 7<n≤10, then T(T(n))=n−6, which cannot equal n. Thus the solutions are 1, 2, 3, and 4, for a total of 4."
      },
      "zh-Hans": {
        "prompt": "对实数 x 定义变换 T(x)=|x−4|+1。若整数 n 满足 0≤n≤10，将 T 连续作用两次。满足 T(T(n))=n 的 n 有多少个？",
        "hint": "按绝对值变换改变方向的位置分段，分别观察连续作用两次后的结果。",
        "working": "1. 连续作用两次可得 T(T(n))=||n−4|−3|+1。\n2. 当 0≤n≤4 时，该式为 |1−n|+1。n=0 时结果为2，不是解；当 1≤n≤4 时结果等于 n，因此这四个整数都是解。\n3. 当 4<n≤7 时，T(T(n))=8−n。令其等于 n 得 n=4，但 n=4 不在此区间内。\n4. 当 7<n≤10 时，T(T(n))=n−6，不可能等于 n。因此解为1、2、3、4，共4个。"
      }
    }
  },
  {
    "number": 20,
    "answer": "2",
    "tags": [
      "burnsides-lemma",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "원형으로 놓인 좌석 8개를 시계 방향으로 0부터 7까지 번호 매긴다. 각 좌석은 점유되거나 비어 있고, 정확히 3개 좌석이 점유되며 점유된 좌석끼리는 서로 이웃하지 않는다. 좌석 7과 0도 이웃이다. 원을 회전하거나 반사하여 서로 겹칠 수 있는 두 배치는 같은 것으로 볼 때, 서로 다른 배치의 수를 구하여라.",
        "hint": "배치의 동치류를 직접 나열하지 말고, 회전과 반사 각각에 대해 고정되는 유효 배치의 수를 세어라.",
        "working": "1. 항등변환에 고정되는 유효 배치 수를 센다. 점유 좌석 하나를 시작점으로 정하면, 점유 좌석 사이의 빈 좌석 수 세 개는 양의 정수이고 합이 5이다. 가능한 순서 있는 삼중항은 C(4,2)=6개이고, 시작점은 8가지다. 각 배치는 점유 좌석 3개 중 어느 것을 시작점으로 고르느냐에 따라 세 번 세어지므로 유효 배치는 8×6/3=16개이다.\n2. 항등변환이 아닌 회전은 고정된 점유 좌석들의 수가 짝수이거나 4의 배수이거나 8이어야 한다. 따라서 점유 좌석이 3개인 배치를 고정할 수 없다.\n3. 서로 마주 보는 두 좌석을 지나는 반사축은 4개다. 각 축에는 고정 좌석 2개와 서로 맞바뀌는 좌석 쌍 3개가 있다. 고정 배치에서 점유 좌석 수가 3개이려면 고정 좌석 하나와 맞바뀌는 쌍 하나를 골라야 한다. 고정 좌석 하나마다 이웃한 쌍 하나는 선택할 수 없어, 축마다 고정 배치는 4개다.\n4. 서로 마주 보는 두 변을 지나는 반사축은 4개다. 이 축들은 고정 좌석이 없고 좌석을 쌍으로 맞바꾸므로, 고정 배치의 점유 좌석 수는 짝수이다. 따라서 점유 좌석이 3개인 배치는 고정되지 않는다.\n5. 번사이드 보조정리에 따라 서로 다른 배치 수는 (16+4×4)/16=2이다."
      },
      "en": {
        "prompt": "Eight seats arranged in a circle are numbered 0 through 7 clockwise. Each seat is either occupied or empty. Exactly 3 seats are occupied, and no two occupied seats are adjacent; seats 7 and 0 are also adjacent. Two patterns are considered the same if one can be obtained from the other by rotating or reflecting the circle. How many different patterns are there?",
        "hint": "Instead of listing the equivalence classes, count the valid patterns fixed by each type of rotation and reflection.",
        "working": "1. Count the valid patterns fixed by the identity. Starting at an occupied seat, the three positive numbers of empty seats between successive occupied seats sum to 5. There are C(4,2)=6 ordered triples of this kind and 8 choices of starting seat. Each pattern is counted three times, once for each occupied seat chosen as the start, so there are 8×6/3=16 valid patterns.\n2. A nonidentity rotation can only fix a set of occupied seats whose size is a multiple of 2, 4, or 8, the cycle length of that rotation. It cannot fix a pattern with exactly 3 occupied seats.\n3. There are 4 reflection axes through opposite seats. Each has 2 fixed seats and 3 pairs of seats that are swapped. To have exactly 3 occupied seats in a fixed pattern, one fixed seat and one swapped pair must be occupied. For each fixed seat, the pair adjacent to it is forbidden, leaving 2 choices; hence each axis fixes 4 valid patterns.\n4. There are 4 reflection axes through opposite edges. They have no fixed seats and swap seats in pairs, so any fixed pattern has an even number of occupied seats. None can fix a pattern with exactly 3 occupied seats.\n5. By Burnside’s lemma, the number of patterns is (16+4×4)/16=2."
      },
      "zh-Hans": {
        "prompt": "圆周上有8个座位，按顺时针编号为0至7。每个座位要么有人占用，要么空着。恰有3个座位被占用，且任意两个被占用的座位都不相邻；座位7与座位0也相邻。若一个排法能通过旋转或反射圆周得到另一个排法，就视为相同。求不同排法的数量。",
        "hint": "不要直接列出等价类；分别计算每种旋转和反射所固定的有效排法数。",
        "working": "1. 先数恒等变换固定的有效排法。以一个被占用的座位为起点，连续被占用座位之间的三段空座位数都是正整数，且总和为5。这样的有序三元组有 C(4,2)=6 个，起点有8种选择。每个排法会因选用3个被占用座位中的任意一个作为起点而被数3次，所以有效排法共有 8×6/3=16 个。\n2. 非恒等旋转的每个位置轨道长度是2、4或8，因此固定的被占用座位集合只能由这些长度的完整轨道组成，不可能恰有3个被占用座位。\n3. 有4条反射轴穿过一对相对的座位。每条轴有2个固定座位和3对互相交换的座位。固定排法若恰有3个座位被占用，必须选一个固定座位和一对交换座位。对每个固定座位，与它相邻的那一对不能选，故每条轴固定4个有效排法。\n4. 另有4条反射轴穿过一对相对的边。这些轴没有固定座位，座位都成对交换，所以固定排法中的占用座位数必为偶数；它们不能固定恰有3个座位被占用的排法。\n5. 根据伯恩赛德引理，不同排法数为 (16+4×4)/16=2。"
      }
    }
  },
  {
    "number": 21,
    "answer": "5626",
    "tags": [
      "floor-and-ceiling-functions",
      "substitution",
      "inequality"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대하여 ⌊√n⌋+⌈√n⌉≥151이 되게 하는 가장 작은 n을 구하여라.",
        "hint": "n을 하나씩 대입하지 말고 k=⌊√n⌋로 두어 제곱수 사이의 범위를 살펴보아라.",
        "working": "1. k=⌊√n⌋로 두면 k²≤n<(k+1)²이다. n이 제곱수이면 ⌈√n⌉=k이고, 아니면 ⌈√n⌉=k+1이다.\n2. k≤74이면 ⌊√n⌋+⌈√n⌉≤2k+1≤149이므로 조건을 만족할 수 없다.\n3. k=75일 때 n=75²이면 합은 150이고, 그다음 정수 n=75²+1=5626에서는 합이 75+76=151이다. 따라서 가장 작은 n은 5626이다."
      },
      "en": {
        "prompt": "For a positive integer n, find the least n such that ⌊√n⌋+⌈√n⌉≥151.",
        "hint": "Instead of testing n one at a time, set k=⌊√n⌋ and use the bounds between consecutive squares.",
        "working": "1. Set k=⌊√n⌋, so k²≤n<(k+1)². If n is a square, then ⌈√n⌉=k; otherwise, ⌈√n⌉=k+1.\n2. If k≤74, then ⌊√n⌋+⌈√n⌉≤2k+1≤149, so the condition cannot hold.\n3. When k=75, n=75² gives a sum of 150, while the next integer, n=75²+1=5626, gives 75+76=151. Thus the least such n is 5626."
      },
      "zh-Hans": {
        "prompt": "设 n 为正整数。求使 ⌊√n⌋+⌈√n⌉≥151 成立的最小 n。",
        "hint": "不要逐个试 n；令 k=⌊√n⌋，利用相邻平方数之间的范围。",
        "working": "1. 令 k=⌊√n⌋，则 k²≤n<(k+1)²。若 n 是完全平方数，则 ⌈√n⌉=k；否则 ⌈√n⌉=k+1。\n2. 若 k≤74，则 ⌊√n⌋+⌈√n⌉≤2k+1≤149，不可能满足条件。\n3. 当 k=75 时，n=75² 时两者之和为150；紧接着的整数 n=75²+1=5626 使两者之和为75+76=151。因此最小的 n 是5626。"
      }
    }
  },
  {
    "number": 22,
    "answer": "72",
    "tags": [
      "substitution",
      "quadratic",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "양수 x,y가 2x+y=18을 만족한다. (x+1)(y+4)의 최댓값을 구하여라.",
        "hint": "조건식으로 한 변수를 없앤 뒤, 이차식의 꼭짓점을 이용하여 최댓값을 찾아라.",
        "working": "1. y=18−2x로 놓으면 y>0에서 0<x<9이다.\n2. 대입하면 (x+1)(y+4)=(x+1)(22−2x)=−2(x−5)²+72≤72이다.\n3. x=5일 때 y=8이고 두 값은 양수이며 조건도 만족한다. 따라서 최댓값은 72이다."
      },
      "en": {
        "prompt": "Positive real numbers x and y satisfy 2x+y=18. Find the maximum value of (x+1)(y+4).",
        "hint": "Use the constraint to eliminate one variable, then locate the vertex of the resulting quadratic.",
        "working": "1. Write y=18−2x. Since y>0, we have 0<x<9.\n2. Substitution gives (x+1)(y+4)=(x+1)(22−2x)=−2(x−5)²+72≤72.\n3. At x=5, we have y=8; both are positive and satisfy the constraint. Hence the maximum value is 72."
      },
      "zh-Hans": {
        "prompt": "正实数 x、y 满足 2x+y=18。求 (x+1)(y+4) 的最大值。",
        "hint": "先用约束条件消去一个变量，再找所得二次式的顶点。",
        "working": "1. 令 y=18−2x。由于 y>0，所以 0<x<9。\n2. 代入得 (x+1)(y+4)=(x+1)(22−2x)=−2(x−5)²+72≤72。\n3. 当 x=5 时，y=8；两者均为正数并满足条件。因此最大值为72。"
      }
    }
  },
  {
    "number": 23,
    "answer": "4",
    "tags": [
      "roots-of-unity",
      "complex-number",
      "counterexample"
    ],
    "version": {
      "ko": {
        "prompt": "어떤 학생이 z¹²=1이고 z≠1인 모든 복소수 z에 대하여 z⁴+z²+1≠0이라고 주장한다. 이 주장의 반례인 서로 다른 복소수 z는 몇 개인가?",
        "hint": "식을 거듭제곱의 차로 인수분해하고, 조건을 만족하는 단위근을 센다.",
        "working": "1. 항등식 (z²−1)(z⁴+z²+1)=z⁶−1을 이용한다.\n2. z⁴+z²+1=0이면 z⁶=1이다. 또한 z=1 또는 z=−1이면 z⁴+z²+1=3이므로 두 값은 해가 아니다. 반대로 z⁶=1이고 z≠±1이면 항등식에 의해 z⁴+z²+1=0이다.\n3. z⁶=1인 서로 다른 복소수는 6개이고, 그중 z=1,−1을 제외하면 4개이다. 모두 z¹²=1이고 z≠1이므로 반례는 4개이다."
      },
      "en": {
        "prompt": "A student claims that every complex number z satisfying z¹²=1 and z≠1 also satisfies z⁴+z²+1≠0. How many distinct complex numbers are counterexamples to this claim?",
        "hint": "Factor the expression as a difference of powers, then count the roots of unity that remain.",
        "working": "1. Use the identity (z²−1)(z⁴+z²+1)=z⁶−1.\n2. If z⁴+z²+1=0, then z⁶=1. Also, z=1 or z=−1 gives z⁴+z²+1=3, so neither is a solution. Conversely, if z⁶=1 and z≠±1, the identity gives z⁴+z²+1=0.\n3. There are 6 distinct complex solutions to z⁶=1. Excluding z=1 and z=−1 leaves 4; all satisfy z¹²=1 and z≠1. Thus there are 4 counterexamples."
      },
      "zh-Hans": {
        "prompt": "一名学生声称：对于每个满足 z¹²=1 且 z≠1 的复数 z，都有 z⁴+z²+1≠0。这个说法有多少个互不相同的复数反例？",
        "hint": "把表达式因式分解为两个幂的差，再数出符合条件的单位根。",
        "working": "1. 利用恒等式 (z²−1)(z⁴+z²+1)=z⁶−1。\n2. 若 z⁴+z²+1=0，则 z⁶=1。另外，z=1 或 z=−1 时 z⁴+z²+1=3，所以这两个值都不是解。反过来，若 z⁶=1 且 z≠±1，由恒等式可得 z⁴+z²+1=0。\n3. z⁶=1 有6个互不相同的复数解；去掉 z=1 和 z=−1 后剩下4个。它们都满足 z¹²=1 且 z≠1，因此反例共有4个。"
      }
    }
  },
  {
    "number": 24,
    "answer": "2059",
    "tags": [
      "recursive-counting",
      "factor"
    ],
    "version": {
      "ko": {
        "prompt": "문자 A, B, C로 이루어진 길이 n의 문자열 가운데 A를 적어도 한 번 포함하는 문자열의 수를 aₙ이라 하자. a₇을 구하여라.",
        "hint": "A가 없는 문자열 수를 보조적으로 세어 점화식을 만든 뒤, 점화식의 특성방정식을 인수분해하여라.",
        "working": "1. A가 없는 길이 n의 문자열 수를 bₙ이라 하면 bₙ=2bₙ₋₁이다. 마지막 문자를 분류하면 aₙ=3aₙ₋₁+bₙ₋₁이고, aₙ₋₁=3aₙ₋₂+bₙ₋₂이다. 따라서 n≥2에서 aₙ=5aₙ₋₁−6aₙ₋₂이며, a₀=0, a₁=1이다.\n2. 이 점화식의 특성방정식은 r²−5r+6=(r−2)(r−3)=0이므로 aₙ=C·2ⁿ+D·3ⁿ으로 쓸 수 있다.\n3. a₀=0, a₁=1을 대입하면 C+D=0, 2C+3D=1이므로 C=−1, D=1이다. 따라서 aₙ=3ⁿ−2ⁿ이다.\n4. a₇=3⁷−2⁷=2187−128=2059이다.\n5. 검산: 길이가 7인 문자열 3⁷개 중 A가 없는 2⁷개를 빼도 2059개이다."
      },
      "en": {
        "prompt": "Let aₙ be the number of length-n strings over the alphabet {A, B, C} that contain at least one A. Find a₇.",
        "hint": "Track the number of strings with no A as an auxiliary count, derive a recurrence, and factor its characteristic equation.",
        "working": "1. Let bₙ count length-n strings with no A, so bₙ=2bₙ₋₁. Classifying by the last character gives aₙ=3aₙ₋₁+bₙ₋₁, while aₙ₋₁=3aₙ₋₂+bₙ₋₂. Thus, for n≥2, aₙ=5aₙ₋₁−6aₙ₋₂, with a₀=0 and a₁=1.\n2. The characteristic equation factors as r²−5r+6=(r−2)(r−3)=0, so aₙ=C·2ⁿ+D·3ⁿ.\n3. Using a₀=0 and a₁=1 gives C+D=0 and 2C+3D=1, hence C=−1 and D=1. Therefore aₙ=3ⁿ−2ⁿ.\n4. Thus a₇=3⁷−2⁷=2187−128=2059.\n5. Check: of the 3⁷ strings of length 7, exactly 2⁷ have no A. Their difference is 2059."
      },
      "zh-Hans": {
        "prompt": "由字母 A、B、C 组成的长度为 n 的字符串中，至少出现一次 A 的字符串数记为 aₙ。求 a₇。",
        "hint": "把不含 A 的字符串数作为辅助计数，建立递推关系，再因式分解其特征方程。",
        "working": "1. 令 bₙ 为不含 A 的长度为 n 的字符串数，则 bₙ=2bₙ₋₁。按最后一个字母分类可得 aₙ=3aₙ₋₁+bₙ₋₁，而 aₙ₋₁=3aₙ₋₂+bₙ₋₂。因此 n≥2 时，aₙ=5aₙ₋₁−6aₙ₋₂，且 a₀=0、a₁=1。\n2. 特征方程可因式分解为 r²−5r+6=(r−2)(r−3)=0，所以 aₙ=C·2ⁿ+D·3ⁿ。\n3. 代入 a₀=0、a₁=1，得 C+D=0、2C+3D=1，因此 C=−1、D=1。于是 aₙ=3ⁿ−2ⁿ。\n4. 所以 a₇=3⁷−2⁷=2187−128=2059。\n5. 验算：长度为 7 的字符串有 3⁷ 个，其中不含 A 的有 2⁷ 个，相减也是 2059。"
      }
    }
  },
  {
    "number": 25,
    "answer": "1/2",
    "tags": [
      "geometric-probability",
      "optimization",
      "calculus"
    ],
    "version": {
      "ko": {
        "prompt": "단위 정사각형 [0,1]×[0,1]에서 점 Q=(x,y)를 균일하게 무작위로 고른다. 양수 a,b가 a+b=2를 만족할 때 직선 x/a+y/b=1을 생각하자. x/a+y/b≤1이면 성공이라고 한다. a,b를 적절히 골랐을 때 성공 확률의 최댓값을 구하여라.",
        "hint": "성공 확률을 단위 정사각형 안의 넓이로 바꾸고, 한 절편에 대한 함수의 증가 여부를 미분으로 판단하여라.",
        "working": "1. 좌표축을 서로 바꾸어도 확률은 같으므로 a≥b라 가정할 수 있다. 따라서 a≥1, 0<b≤1이고 a=2−b이다.\n2. x∈[0,1]에서 성공 영역의 높이는 b(1−x/a)이다. a≥1, b≤1이므로 이 높이는 정사각형 안에 있고, 영역의 넓이는 ∫₀¹ b(1−x/a) dx=b(1−1/(2a))이다. 정사각형의 넓이가 1이므로 이 값이 확률이다.\n3. a=2−b를 대입하면 f(b)=b(1−1/[2(2−b)])이고, f′(b)=1−1/(2−b)²>0 for 0<b<1이다.\n4. 따라서 f는 0<b≤1에서 최댓값을 b=1일 때 갖는다. 이때 a=1이고 f(1)=1/2이므로 최댓값은 1/2이다."
      },
      "en": {
        "prompt": "A point Q=(x,y) is chosen uniformly at random from the unit square [0,1]×[0,1]. Let a,b be positive real numbers with a+b=2, and consider the line x/a+y/b=1. The choice is a success if x/a+y/b≤1. Find the greatest possible success probability as a and b vary.",
        "hint": "Convert the probability to an area in the unit square, then use a derivative to determine how that area changes with one intercept.",
        "working": "1. Swapping the coordinate axes does not change the probability, so assume a≥b. Then a≥1, 0<b≤1, and a=2−b.\n2. For x∈[0,1], the height of the success region is b(1−x/a). Since a≥1 and b≤1, this height stays within the square. Its area is ∫₀¹ b(1−x/a) dx=b(1−1/(2a)). The square has area 1, so this area is the probability.\n3. Substituting a=2−b gives f(b)=b(1−1/[2(2−b)]), with derivative f′(b)=1−1/(2−b)²>0 for 0<b<1.\n4. Thus f is largest on 0<b≤1 at b=1. Then a=1 and f(1)=1/2, so the greatest possible probability is 1/2."
      },
      "zh-Hans": {
        "prompt": "在单位正方形 [0,1]×[0,1] 内均匀随机选取一点 Q=(x,y)。取正实数 a、b，使 a+b=2，并考虑直线 x/a+y/b=1。若 x/a+y/b≤1，则称选取成功。求选择 a、b 后成功概率的最大值。",
        "hint": "先把概率转化为单位正方形内的面积，再用导数判断该面积随一个截距如何变化。",
        "working": "1. 交换坐标轴不会改变概率，因此可设 a≥b。于是 a≥1、0<b≤1，且 a=2−b。\n2. 对于 x∈[0,1]，成功区域的高度为 b(1−x/a)。由于 a≥1 且 b≤1，这个高度在正方形范围内。区域面积为 ∫₀¹ b(1−x/a) dx=b(1−1/(2a))。正方形面积为1，因此该面积就是成功概率。\n3. 代入 a=2−b，得 f(b)=b(1−1/[2(2−b)])，且当 0<b<1 时，导数 f′(b)=1−1/(2−b)²>0。\n4. 因此 f 在 0<b≤1 上于 b=1 时取得最大值。此时 a=1，f(1)=1/2，所以成功概率的最大值为1/2。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2020 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
