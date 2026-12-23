// GFIELD-authored, item-specific analogous practice linked to 2022 AMC 10A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "30",
    "tags": [
      "continued-fraction",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "3 + 1/(3 + ½)을 기약분수로 나타낼 때, 분자와 분모의 합을 구하세요.",
        "hint": "가장 안쪽 분모인 3 + ½부터 계산하세요.",
        "working": "1단계: 3 + ½ = 7/2이므로 1/(3 + ½)은 7/2의 역수인 2/7입니다.\n2단계: 전체 식은 3 + 2/7 = 23/7입니다.\n확인: 23/7은 기약분수이고, 분자와 분모의 합은 23 + 7 = 30입니다."
      },
      "en": {
        "prompt": "Write 3 + 1/(3 + ½) as a reduced fraction. Find the sum of its numerator and denominator.",
        "hint": "Simplify from the innermost denominator outward.",
        "working": "Step 1: 3 + ½ = 7/2, so 1/(3 + ½) is the reciprocal 2/7.\nStep 2: The expression is 3 + 2/7 = 23/7.\nCheck: 23/7 is reduced, and 23 + 7 = 30."
      },
      "zh-Hans": {
        "prompt": "将3 + 1/(3 + ½)化为最简分数，求分子与分母之和。",
        "hint": "从最里面的分母开始化简。",
        "working": "第1步：3+½=7/2，其倒数为2/7。\n第2步：原式为3+2/7=23/7。\n检验：23/7已是最简分数，分子与分母之和为30。"
      }
    }
  },
  {
    "number": 2,
    "answer": "7",
    "tags": [
      "ratio-and-proportion",
      "estimation"
    ],
    "version": {
      "ko": {
        "prompt": "한 자전거 선수가 시속 15 km로 일정하게 달립니다. 한 바퀴가 300 m인 트랙을 8분 동안 달렸을 때, 달린 거리를 바퀴 수로 나타내어(소수도 가능) 가장 가까운 정수로 반올림하면 얼마인가요?",
        "hint": "1분 동안 가는 거리를 구해 8분 동안의 거리를 알아낸 뒤, 그 거리가 몇 바퀴에 해당하는지 계산하세요.",
        "working": "1단계: 15 km/h = 15000 m/60분 = 250 m/분이므로 8분 동안 2000 m를 갑니다.\n2단계: 달린 거리를 바퀴 수로 나타내면 2000/300 = 20/3 ≈ 6.67바퀴입니다.\n확인: 6.67을 가장 가까운 정수로 반올림하면 7입니다. 끝까지 채운 바퀴 수 6과는 다른 값입니다."
      },
      "en": {
        "prompt": "A cyclist rides at a constant 15 km/h on a track where one lap is 300 m. In 8 minutes, express the distance ridden as a number of laps (fractions allowed), then round it to the nearest integer.",
        "hint": "Find the distance covered in 1 minute, then in 8 minutes, and convert that distance into laps.",
        "working": "Step 1: 15 km/h = 250 m/min, so 8 minutes covers 2000 m.\nStep 2: The distance in laps is 2000/300 = 20/3 ≈ 6.67 laps.\nCheck: Rounded to the nearest integer this is 7, not the 6 fully completed laps."
      },
      "zh-Hans": {
        "prompt": "一名骑车者以每小时15千米的速度匀速骑行，赛道每圈长300米。骑行8分钟后，把所骑的距离换算成圈数（可以是小数），再四舍五入到最接近的整数，结果是多少？",
        "hint": "先求每分钟行驶的距离，再求8分钟的总距离，最后换算成圈数。",
        "working": "第1步：15千米/小时=250米/分钟，8分钟行驶2000米。\n第2步：换算成圈数为2000/300=20/3≈6.67圈。\n检验：四舍五入到最接近的整数是7，而不是完整骑完的6圈。"
      }
    }
  },
  {
    "number": 3,
    "answer": "24",
    "tags": [
      "system-of-equations",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "세 양수 중 첫째는 셋째의 4배이고, 둘째는 셋째보다 24만큼 큽니다. 세 수의 합이 120일 때 첫째와 둘째의 차를 구하세요.",
        "hint": "셋째 수를 x로 두어 세 수를 모두 나타내세요.",
        "working": "1단계: 세 수는 4x, x + 24, x입니다. 합이 120이므로 6x + 24 = 120이고, x = 16입니다.\n2단계: 첫째는 64, 둘째는 40입니다.\n확인: 두 수의 차는 64 − 40 = 24입니다."
      },
      "en": {
        "prompt": "Of three positive numbers, the first is 4 times the third and the second is 24 greater than the third. Their sum is 120. Find the difference between the first and second numbers.",
        "hint": "Let the third number be x and express the other two in terms of x.",
        "working": "Step 1: The numbers are 4x, x+24, and x. Thus 6x+24=120, so x=16.\nStep 2: The first two numbers are 64 and 40.\nCheck: Their difference is 64−40=24."
      },
      "zh-Hans": {
        "prompt": "三个正数中，第一个是第三个的4倍，第二个比第三个大24。三数之和为120。求前两个数之差。",
        "hint": "设第三个数为x，用x表示另外两个数。",
        "working": "第1步：三个数为4x、x+24、x。由总和得6x+24=120，所以x=16。\n第2步：前两个数为64和40。\n检验：差为64−40=24。"
      }
    }
  },
  {
    "number": 4,
    "answer": "285",
    "tags": [
      "unit-conversion",
      "rate"
    ],
    "version": {
      "ko": {
        "prompt": "자동차의 연비가 x마일/갤런이고 1갤런은 3.8 L입니다. 이 자동차가 120 km를 달립니다. 1마일 = 1.6 km일 때, 사용한 연료의 양은 K/x L입니다. K를 구하세요.",
        "hint": "먼저 km를 마일로 바꾸고, 주행 거리를 연비로 나눈 뒤 갤런을 리터로 바꾸세요.",
        "working": "1단계: 120 km는 120/1.6 = 75마일입니다. 사용한 연료는 75/x갤런입니다.\n2단계: 리터로 바꾸면 (75/x) × 3.8 = 285/x L입니다.\n확인: K = 285입니다."
      },
      "en": {
        "prompt": "A car gets x miles per gallon, and one gallon is 3.8 L. It travels 120 km. Given that 1 mile=1.6 km, its fuel use is K/x litres. Find K.",
        "hint": "Convert kilometres to miles, divide by the fuel efficiency, then convert gallons to litres.",
        "working": "Step 1: 120 km is 120/1.6=75 miles, requiring 75/x gallons.\nStep 2: This is (75/x)×3.8=285/x litres.\nCheck: K=285."
      },
      "zh-Hans": {
        "prompt": "汽车燃油效率为每加仑x英里，1加仑等于3.8升。汽车行驶120千米，且1英里=1.6千米。若耗油量为K/x升，求K。",
        "hint": "先把千米换成英里，再除以燃油效率，最后把加仑换成升。",
        "working": "第1步：120千米等于120/1.6=75英里，需要75/x加仑。\n第2步：换算成升为(75/x)×3.8=285/x升。\n检验：K=285。"
      }
    }
  },
  {
    "number": 5,
    "answer": "2",
    "tags": [
      "square-geometry",
      "special-right-triangle",
      "rationalizing-denominator"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 1인 정사각형의 네 모서리에서 합동인 직각이등변삼각형을 하나씩 잘라 내어 정팔각형을 만들었습니다. 잘라 낸 삼각형은 모서리의 직각을 낀 두 변의 길이가 같습니다. 정팔각형의 한 변의 길이를 s라 하고 s = u + v√2 (u, v는 정수)로 나타낼 때, v − u를 구하세요.",
        "hint": "잘라 낸 삼각형의 직각을 낀 변을 x라 하면 빗변은 x√2이고, 정사각형의 각 변에는 1 − 2x가 남습니다.",
        "working": "1단계: 직각을 낀 변을 x라 하면 새로 생긴 변은 x√2이고, 정사각형의 각 변에 남는 부분은 1 − 2x입니다. 정팔각형은 모든 변의 길이가 같으므로 x√2 = 1 − 2x입니다.\n2단계: x = 1/(2 + √2)이므로 s = x√2 = √2/(2 + √2) = 1/(√2 + 1) = √2 − 1입니다. 분모를 유리화한 결과입니다.\n확인: s = −1 + 1·√2이고 √2는 무리수이므로 u = −1, v = 1이 하나로 정해집니다. 따라서 v − u = 2입니다."
      },
      "en": {
        "prompt": "From each corner of a unit square, cut off one congruent isosceles right triangle (the two legs at the square's corner are equal) so that the remaining figure is a regular octagon. Let s be the side length of the octagon. If s = u + v√2 with integers u and v, find v − u.",
        "hint": "Let each cut-off leg be x. The new edge is x√2, and 1 − 2x remains on each side of the square.",
        "working": "Step 1: With leg x, each new edge is x√2 and each side of the square keeps 1 − 2x. A regular octagon has equal sides, so x√2 = 1 − 2x.\nStep 2: x = 1/(2 + √2), so s = x√2 = √2/(2 + √2) = 1/(√2 + 1) = √2 − 1 after rationalizing the denominator.\nCheck: s = −1 + 1·√2 and √2 is irrational, so u = −1 and v = 1 are forced. Thus v − u = 2."
      },
      "zh-Hans": {
        "prompt": "从边长为1的正方形的四个角各剪去一个全等的等腰直角三角形（直角边在正方形的角上，两条直角边相等），使剩下的图形是正八边形。设正八边形的边长为s，若s=u+v√2（u、v为整数），求v−u。",
        "hint": "设每个被剪去的三角形的直角边为x，则新边（斜边）为x√2，正方形每条边上剩下1−2x。",
        "working": "第1步：设直角边为x，则每条新边长x√2，正方形每条边上剩下1−2x。正八边形各边相等，所以x√2=1−2x。\n第2步：x=1/(2+√2)，于是s=x√2=√2/(2+√2)=1/(√2+1)=√2−1（分母有理化）。\n检验：s=−1+1·√2，且√2是无理数，所以u=−1、v=1唯一确定，因此v−u=2。"
      }
    }
  },
  {
    "number": 6,
    "answer": "9",
    "tags": [
      "absolute-value",
      "radical"
    ],
    "version": {
      "ko": {
        "prompt": "a = −2일 때, |a − 3 − √((a − 2)²)|의 값을 구하세요.",
        "hint": "√(t²) = |t|임을 이용해 근호부터 풀고, 바깥 절댓값 안의 부호를 확인하세요.",
        "working": "1단계: a = −2이면 a − 2 = −4이므로 √((a − 2)²) = |−4| = 4입니다.\n2단계: 바깥 절댓값 안은 a − 3 − 4 = −2 − 3 − 4 = −9입니다.\n확인: |−9| = 9입니다."
      },
      "en": {
        "prompt": "Evaluate |a−3−√((a−2)²)| when a=−2.",
        "hint": "Use √(t²)=|t|, then determine the sign inside the outer absolute value.",
        "working": "Step 1: With a=−2, √((a−2)²)=|−4|=4.\nStep 2: The expression inside the outer absolute value is −2−3−4=−9.\nCheck: The value is |−9|=9."
      },
      "zh-Hans": {
        "prompt": "当a=−2时，求|a−3−√((a−2)²)|。",
        "hint": "先用√(t²)=|t|，再判断外层绝对值内的符号。",
        "working": "第1步：a=−2时，√((a−2)²)=|−4|=4。\n第2步：外层绝对值内为−2−3−4=−9。\n检验：原式为|−9|=9。"
      }
    }
  },
  {
    "number": 7,
    "answer": "60",
    "tags": [
      "least-common-multiple",
      "greatest-common-divisor",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n과 24의 최대공약수는 12이고, 최소공배수는 120입니다. n을 구하세요.",
        "hint": "두 수의 곱은 (최대공약수) × (최소공배수)와 같다는 성질을 이용하세요.",
        "working": "1단계: 두 수의 곱은 최대공약수와 최소공배수의 곱과 같으므로 n × 24 = 12 × 120 = 1440입니다. 따라서 n = 60 하나뿐입니다.\n2단계: 60 = 2²·3·5, 24 = 2³·3이므로 최대공약수는 2²·3 = 12, 최소공배수는 2³·3·5 = 120입니다.\n확인: 조건을 만족하는 양의 정수 n은 60 하나뿐입니다."
      },
      "en": {
        "prompt": "A positive integer n satisfies gcd(n, 24) = 12 and lcm(n, 24) = 120. Find n.",
        "hint": "For two positive integers, gcd × lcm equals the product of the two numbers.",
        "working": "Step 1: gcd × lcm = n × 24, so n × 24 = 12 × 120 = 1440. Hence n = 60 is the only possibility.\nStep 2: 60 = 2²·3·5 and 24 = 2³·3, so gcd = 2²·3 = 12 and lcm = 2³·3·5 = 120.\nCheck: n = 60 is the unique positive integer that works."
      },
      "zh-Hans": {
        "prompt": "正整数n与24的最大公因数为12，最小公倍数为120。求n。",
        "hint": "利用两个数的乘积等于它们的最大公因数与最小公倍数的乘积。",
        "working": "第1步：两数之积等于最大公因数与最小公倍数之积，所以n×24=12×120=1440，因此n=60是唯一可能。\n第2步：60=2²·3·5，24=2³·3，故最大公因数为2²·3=12，最小公倍数为2³·3·5=120。\n检验：满足条件的正整数n只有60。"
      }
    }
  },
  {
    "number": 8,
    "answer": "28",
    "tags": [
      "mean",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "알려진 네 양수는 1, 3, 5, 7입니다. 양의 정수 x를 하나 더해, 다섯 수의 평균이 알려진 네 수 중 하나가 되게 하려 합니다. 가능한 모든 x의 합을 구하세요.",
        "hint": "평균을 m이라 두고 x = 5m − (1 + 3 + 5 + 7)로 나타내세요.",
        "working": "1단계: 알려진 수의 합은 16입니다. 평균이 m이면 x = 5m − 16입니다.\n2단계: m은 1, 3, 5, 7 중 하나이므로 x = −11, −1, 9, 19입니다. 이 중 양의 정수는 m = 5일 때 x = 9, m = 7일 때 x = 19입니다.\n확인: 가능한 x의 합은 9 + 19 = 28입니다."
      },
      "en": {
        "prompt": "The four known positive numbers are 1, 3, 5, and 7. A positive integer x is added so that the mean of all five numbers equals one of the four known values. Find the sum of all possible x.",
        "hint": "Let the mean be m and solve x=5m−(1+3+5+7).",
        "working": "Step 1: The known numbers sum to 16. If the mean is m, then x=5m−16.\nStep 2: Testing m=1,3,5,7 gives positive x only for m=5 (x=9) and m=7 (x=19).\nCheck: 9+19=28."
      },
      "zh-Hans": {
        "prompt": "已知四个正数为1、3、5、7。再加入一个正整数x，使五个数的平均数等于已知四数之一。求所有可能的x之和。",
        "hint": "设平均数为m，列出x=5m−(1+3+5+7)。",
        "working": "第1步：已知四数之和为16。若平均数为m，则x=5m−16。\n第2步：m只能为1、3、5、7。只有m=5时x=9，m=7时x=19为正数。\n检验：所有可能的x之和为9+19=28。"
      }
    }
  },
  {
    "number": 9,
    "answer": "84",
    "tags": [
      "arrangements-with-restrictions",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "2×2 격자의 네 칸을 각각 네 가지 색 중 하나로 칠합니다. 가로나 세로로 변을 공유하는 두 칸은 서로 다른 색이어야 하고, 대각선으로 마주 보는 두 칸은 같은 색이어도 됩니다. 네 칸은 위치로 구별하며, 네 가지 색을 모두 쓸 필요는 없습니다. 가능한 색칠 방법은 모두 몇 가지인가요?",
        "hint": "왼쪽 위, 오른쪽 위, 오른쪽 아래 칸을 차례로 칠하세요. 마지막 왼쪽 아래 칸은 변을 공유하는 두 칸(왼쪽 위, 오른쪽 아래)의 색을 모두 피해야 합니다.",
        "working": "1단계: 왼쪽 위 칸은 4가지, 오른쪽 위 칸은 왼쪽 위 칸과 달라야 하므로 3가지입니다.\n2단계: 오른쪽 아래 칸은 오른쪽 위 칸과만 달라야 합니다. 왼쪽 위 칸과 같은 색이면(1가지) 왼쪽 아래 칸은 그 색만 피해 3가지이고, 나머지 2가지 색이면 왼쪽 아래 칸은 두 색을 피해 2가지입니다. 합하면 1·3 + 2·2 = 7입니다.\n확인: 4 × 3 × 7 = 84가지입니다."
      },
      "en": {
        "prompt": "Each of the four cells of a 2×2 grid is painted one of four colours. Two cells that share an edge (side by side or one above the other) must have different colours, while diagonally opposite cells may match. The cells are told apart by position, and not every colour has to be used. How many colourings are possible?",
        "hint": "Colour the top-left, top-right and bottom-right cells in order. The bottom-left cell must avoid the colours of both cells it shares an edge with (top-left and bottom-right).",
        "working": "Step 1: The top-left cell has 4 choices and the top-right cell, which must differ from it, has 3.\nStep 2: The bottom-right cell only has to differ from the top-right cell. If it matches the top-left colour (1 way), the bottom-left cell avoids just that colour, giving 3 choices; if it takes one of the other 2 colours, the bottom-left cell avoids two colours, giving 2 choices. The total is 1·3 + 2·2 = 7.\nCheck: 4 × 3 × 7 = 84 colourings."
      },
      "zh-Hans": {
        "prompt": "2×2方格的四个格子各涂四种颜色之一。有公共边的两个格子（左右相邻或上下相邻）颜色必须不同，对角的两个格子颜色可以相同。四个格子按位置区分，不必用完四种颜色。共有多少种涂色方法？",
        "hint": "依次涂左上、右上、右下三个格子；最后的左下格子必须避开与它有公共边的两个格子（左上和右下）的颜色。",
        "working": "第1步：左上格有4种选择，右上格须与它不同，有3种。\n第2步：右下格只需与右上格不同。若它与左上格同色（1种），左下格只需避开这一种颜色，有3种；若取另外2种颜色之一，左下格要避开两种颜色，有2种。合计1·3+2·2=7种。\n检验：4×3×7=84种涂色。"
      }
    }
  },
  {
    "number": 10,
    "answer": "32",
    "tags": [
      "rectangle",
      "pythagorean-theorem",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형의 가로와 세로를 x, y라 합니다. 원래 대각선의 길이는 √80이고, 두 변을 각각 2만큼 줄인 직사각형의 대각선 길이는 √40입니다. 원래 직사각형의 넓이 xy를 구하세요.",
        "hint": "두 피타고라스 식을 전개해 x + y와 xy를 차례로 구하세요.",
        "working": "1단계: x² + y² = 80이고 (x − 2)² + (y − 2)² = 40입니다. 둘째 식을 전개하면 80 − 4(x + y) + 8 = 40이므로 x + y = 12입니다.\n2단계: (x + y)² = x² + y² + 2xy이므로 144 = 80 + 2xy입니다.\n확인: xy = 32이고, x = 4, y = 8일 때 두 조건을 모두 만족합니다."
      },
      "en": {
        "prompt": "A rectangle has side lengths x and y. Its original diagonal is √80. After reducing each side by 2, the new diagonal is √40. Find the area xy.",
        "hint": "Expand the two Pythagorean equations to find x+y and then xy.",
        "working": "Step 1: x²+y²=80 and (x−2)²+(y−2)²=40. Expanding gives 80−4(x+y)+8=40, so x+y=12.\nStep 2: (x+y)²=x²+y²+2xy gives 144=80+2xy.\nCheck: xy=32."
      },
      "zh-Hans": {
        "prompt": "长方形边长为x、y，原对角线长√80。两边各缩短2后，对角线长√40。求面积xy。",
        "hint": "展开两个勾股关系，先求x+y，再求xy。",
        "working": "第1步：x²+y²=80，且(x−2)²+(y−2)²=40。展开得80−4(x+y)+8=40，所以x+y=12。\n第2步：(x+y)²=x²+y²+2xy，故144=80+2xy。\n检验：xy=32。"
      }
    }
  },
  {
    "number": 11,
    "answer": "4",
    "tags": [
      "exponent",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "0이 아닌 실수 m이 2^(m − 4) = 4096^(1/m)을 만족합니다. 가능한 모든 m의 합을 구하세요.",
        "hint": "4096을 2의 거듭제곱으로 나타낸 뒤, 밑이 같으면 지수도 같다는 점을 이용하세요.",
        "working": "1단계: 4096 = 2¹²이므로 m − 4 = 12/m입니다. m ≠ 0이므로 양변에 m을 곱하면 m² − 4m − 12 = 0입니다.\n2단계: (m − 6)(m + 2) = 0이므로 m = 6 또는 m = −2입니다.\n확인: 두 값 모두 0이 아니므로 가능하고, 합은 6 + (−2) = 4입니다."
      },
      "en": {
        "prompt": "A nonzero real number m satisfies 2^(m−4)=4096^(1/m). Find the sum of all possible values of m.",
        "hint": "Write 4096 as a power of 2 and equate exponents.",
        "working": "Step 1: Since 4096=2¹², m−4=12/m. Multiplying by m gives m²−4m−12=0.\nStep 2: (m−6)(m+2)=0, so m=6 or −2.\nCheck: Their sum is 4."
      },
      "zh-Hans": {
        "prompt": "非零实数m满足2^(m−4)=4096^(1/m)。求所有可能的m之和。",
        "hint": "将4096写成2的幂，再令指数相等。",
        "working": "第1步：4096=2¹²，所以m−4=12/m。两边乘以m得m²−4m−12=0。\n第2步：(m−6)(m+2)=0，因此m=6或−2。\n检验：两值之和为4。"
      }
    }
  },
  {
    "number": 12,
    "answer": "31",
    "tags": [
      "truth-tellers-and-liars",
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "학생 50명이 있고, 각 학생은 세 유형 중 하나입니다. 정직한 학생은 언제나 사실대로 답하고, 거짓말쟁이는 언제나 사실과 반대로 답하며, 번갈아 답하는 학생은 첫 번째 질문에는 사실대로, 두 번째 질문에는 사실과 반대로 답합니다. 모든 학생이 두 질문에 “예” 또는 “아니요”로 답했고, 첫 번째 질문의 사실은 “예”, 두 번째 질문의 사실은 “아니요”입니다. 두 번째 질문에 “예”라고 답한 학생이 19명일 때, 정직한 학생은 몇 명인가요?",
        "hint": "두 번째 질문의 사실은 “아니요”입니다. 이 질문에 “예”라고 답하는 학생은 어떤 유형인지 찾아보세요.",
        "working": "1단계: 두 번째 질문의 사실은 “아니요”입니다. 정직한 학생은 사실대로 “아니요”라고 답하고, 거짓말쟁이와 번갈아 답하는 학생(두 번째 질문에서는 반대로 답함)은 “예”라고 답합니다.\n2단계: 따라서 “예”라고 답한 19명은 모두 거짓말쟁이이거나 번갈아 답하는 학생이고, 나머지는 모두 정직한 학생입니다.\n확인: 50 − 19 = 31명입니다."
      },
      "en": {
        "prompt": "Fifty students are each one of three types. Truth-tellers always answer truthfully, liars always answer falsely, and alternators answer truthfully on Question 1 and falsely on Question 2. Every student answers both questions “yes” or “no.” The truthful answer to Question 1 is “yes,” and to Question 2 it is “no.” If 19 students answer “yes” to Question 2, how many are truth-tellers?",
        "hint": "The truthful answer to Question 2 is “no.” Find which types answer “yes” to it.",
        "working": "Step 1: Truth-tellers give the true answer “no” to Question 2. Liars and alternators (who lie on Question 2) answer “yes.”\nStep 2: So the 19 “yes” answers come from liars or alternators, and every other student is a truth-teller.\nCheck: 50 − 19 = 31."
      },
      "zh-Hans": {
        "prompt": "50名学生分属三种类型：诚实者总是如实回答，说谎者总是答反，交替者在第一个问题上如实回答、在第二个问题上答反。每名学生对两个问题都回答“是”或“否”。第一个问题的真实答案为“是”，第二个问题的真实答案为“否”。若19人对第二个问题回答“是”，有多少人是诚实者？",
        "hint": "第二个问题的真实答案是“否”。想一想哪些类型的学生会回答“是”。",
        "working": "第1步：诚实者对第二题如实回答“否”；说谎者和交替者（第二题答反）回答“是”。\n第2步：因此19个“是”来自说谎者或交替者，其余学生都是诚实者。\n检验：50−19=31人。"
      }
    }
  },
  {
    "number": 13,
    "answer": "13",
    "tags": [
      "angle-bisector-theorem",
      "similarity",
      "isosceles-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "이등변삼각형 ABC에서 AB = AC = 13, BC = 10입니다. ∠A의 이등분선이 변 BC와 만나는 점을 D라 합니다. D를 지나 AC와 평행한 직선이 AB와 만나는 점을 E라 할 때, AE + ED의 값을 구하세요.",
        "hint": "각의 이등분선 정리로 BD : DC를 구해 D가 BC의 중점임을 보이고, 평행선이 만드는 닮은 삼각형을 이용하세요.",
        "working": "1단계: 각의 이등분선 정리에 따라 BD : DC = AB : AC = 1 : 1이므로 BD = DC = 5입니다.\n2단계: DE ∥ AC이므로 △BDE ∼ △BCA이고 닮음비는 BD : BC = 1 : 2입니다. 따라서 BE = 13/2, DE = 13/2입니다.\n확인: AE = AB − BE = 13 − 13/2 = 13/2이므로 AE + ED = 13입니다."
      },
      "en": {
        "prompt": "In isosceles triangle ABC, AB = AC = 13 and BC = 10. The bisector of angle A meets side BC at D. Through D, draw a line parallel to AC that meets AB at E. Find AE + ED.",
        "hint": "Use the angle-bisector theorem to find BD : DC and show D is the midpoint of BC, then use the similar triangles formed by the parallel line.",
        "working": "Step 1: By the angle-bisector theorem, BD : DC = AB : AC = 1 : 1, so BD = DC = 5.\nStep 2: DE ∥ AC, so △BDE ∼ △BCA with ratio BD : BC = 1 : 2. Thus BE = 13/2 and DE = 13/2.\nCheck: AE = AB − BE = 13 − 13/2 = 13/2, so AE + ED = 13."
      },
      "zh-Hans": {
        "prompt": "等腰三角形ABC中，AB=AC=13，BC=10。∠A的平分线交边BC于点D。过D作AC的平行线，交AB于点E。求AE+ED。",
        "hint": "先用角平分线定理求BD∶DC，证明D是BC的中点，再利用平行线形成的相似三角形。",
        "working": "第1步：由角平分线定理，BD∶DC=AB∶AC=1∶1，所以BD=DC=5。\n第2步：DE∥AC，因此△BDE∼△BCA，相似比为BD∶BC=1∶2，所以BE=13/2，DE=13/2。\n检验：AE=AB−BE=13−13/2=13/2，故AE+ED=13。"
      }
    }
  },
  {
    "number": 14,
    "answer": "12",
    "tags": [
      "arrangements-with-restrictions",
      "pairing-and-grouping",
      "multiplication-principle"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 10까지의 정수를 두 개씩 묶어 다섯 쌍으로 나눕니다(쌍의 순서와 쌍 안의 두 수의 순서는 구별하지 않습니다). 각 쌍에서 큰 수는 작은 수의 2배 이상이어야 합니다. 가능한 나누기의 수를 구하세요.",
        "hint": "먼저 6, 7, 8, 9, 10이 한 쌍에서 작은 수가 될 수 있는지 따져 보세요.",
        "working": "1단계: 6 이상인 수 x가 한 쌍에서 작은 수라면 큰 수는 2x ≥ 12여야 하는데 10을 넘으므로 불가능합니다. 따라서 6, 7, 8, 9, 10은 모두 각 쌍의 큰 수이고 서로 다른 쌍에 하나씩 들어갑니다. 그러면 작은 수는 정확히 1, 2, 3, 4, 5입니다.\n2단계: 나누기는 1~5에 6~10을 하나씩 짝지으면서 큰 수 ≥ 2 × 작은 수를 지키는 방법입니다. 가장 제한이 많은 수부터 세면 다음과 같습니다.\n작은 수 5: 짝은 10 이상이어야 하므로 10뿐입니다(1가지).\n작은 수 4: 짝은 8 이상이고 10은 이미 쓰였으므로 8 또는 9입니다(2가지).\n작은 수 3, 2, 1: 짝이 각각 6 이상, 4 이상, 2 이상이어야 하므로 남은 세 수는 어느 것을 짝지어도 됩니다(3! = 6가지).\n확인: 1 × 2 × 6 = 12가지입니다."
      },
      "en": {
        "prompt": "Split the integers 1 through 10 into five unordered pairs (the order of the pairs and the order of the two numbers inside a pair do not matter). In every pair, the larger number must be at least twice the smaller number. How many such pairings are there?",
        "hint": "First decide whether 6, 7, 8, 9 or 10 can be the smaller member of a pair.",
        "working": "Step 1: If a number x ≥ 6 were the smaller member of a pair, its partner would have to be at least 2x ≥ 12, which is impossible. So 6, 7, 8, 9, 10 are all larger members, one in each of five different pairs. Hence the smaller members are exactly 1, 2, 3, 4, 5.\nStep 2: A pairing is therefore a one-to-one matching of 1–5 with 6–10 in which each larger number is at least twice its partner. Count from the most restricted number:\nSmaller number 5: the partner must be at least 10, so only 10 (1 way).\nSmaller number 4: the partner must be at least 8 and 10 is already used, so 8 or 9 (2 ways).\nSmaller numbers 3, 2, 1: the partners must be at least 6, 4, 2 respectively, so each of the three remaining numbers works for any of them (3! = 6 ways).\nCheck: 1 × 2 × 6 = 12 pairings."
      },
      "zh-Hans": {
        "prompt": "将整数1至10分成五对（对与对之间、每对内两个数均不计顺序）。每一对中较大的数至少是较小的数的2倍。共有多少种分法？",
        "hint": "先判断6、7、8、9、10能否成为一对中较小的数。",
        "working": "第1步：若x ≥ 6是某一对中较小的数，则其搭档至少为2x ≥ 12，不可能。所以6、7、8、9、10都是各自那一对中较大的数，分属五个不同的对，因此较小的数恰为1、2、3、4、5。\n第2步：于是分法就是把1至5与6至10一一配对，并使较大数不小于较小数的2倍。从限制最多的数开始数：\n较小数5：搭档须不小于10，只有10（1种）。\n较小数4：搭档须不小于8，而10已被占用，所以是8或9（2种）。\n较小数3、2、1：搭档须分别不小于6、4、2，余下的三个数都满足，可任意搭配（3! = 6种）。\n检验：1 × 2 × 6 = 12种。"
      }
    }
  },
  {
    "number": 15,
    "answer": "18",
    "tags": [
      "cyclic-quadrilateral",
      "pythagorean-triple",
      "circle-area"
    ],
    "version": {
      "ko": {
        "prompt": "원에 내접하는 사각형 ABCD에서 AB = 16, BC = 63, CD = 60, DA = 25이고 ∠ABC = ∠CDA = 90°입니다. 원의 넓이를 S라 할 때, 정수 AC + BD + 4S/π의 각 자리 숫자의 합을 구하세요.",
        "hint": "직각삼각형 ABC에서 AC를 구하세요. 직각인 원주각에 대한 현은 지름입니다. BD는 원에 내접하는 사각형에 대한 톨레미의 정리로 구합니다.",
        "working": "1단계: 직각삼각형 ABC에서 AC² = 16² + 63² = 256 + 3969 = 4225이므로 AC = 65입니다. 직각삼각형 ADC에서도 AC² = 25² + 60² = 625 + 3600 = 4225로 같은 값이 나옵니다.\n2단계: ∠B와 ∠D가 직각이므로 현 AC에 대한 원주각이 직각이고, 따라서 AC는 원의 지름입니다. 반지름은 65/2이고 S = π(65/2)²이므로 4S/π = 65² = 4225입니다. (∠A와 ∠C는 직각이 아닙니다. 직각이라면 BD도 지름 65여야 하는데 아래 3단계에서 BD = 39입니다.)\n3단계: 원에 내접하는 사각형 ABCD에 톨레미의 정리를 쓰면 AC · BD = AB · CD + BC · DA = 16 · 60 + 63 · 25 = 960 + 1575 = 2535이므로 BD = 2535/65 = 39입니다.\n확인: AC + BD + 4S/π = 65 + 39 + 4225 = 4329이고 각 자리 숫자의 합은 4 + 3 + 2 + 9 = 18입니다."
      },
      "en": {
        "prompt": "Quadrilateral ABCD is inscribed in a circle with AB = 16, BC = 63, CD = 60, DA = 25, and ∠ABC = ∠CDA = 90°. Let S be the area of the circle. Find the sum of the digits of the integer AC + BD + 4S/π.",
        "hint": "Use right triangle ABC to find AC; a chord that subtends an inscribed right angle is a diameter. Then use Ptolemy’s theorem for a cyclic quadrilateral to find BD.",
        "working": "Step 1: In right triangle ABC, AC² = 16² + 63² = 256 + 3969 = 4225, so AC = 65. In right triangle ADC, AC² = 25² + 60² = 625 + 3600 = 4225 as well.\nStep 2: Since ∠B and ∠D are right angles, the inscribed angles on chord AC are right, so AC is a diameter. The radius is 65/2 and S = π(65/2)², so 4S/π = 65² = 4225. (∠A and ∠C are not right angles: that would force BD to be a diameter of length 65 too, but BD = 39 in Step 3.)\nStep 3: For the cyclic quadrilateral ABCD, Ptolemy’s theorem gives AC · BD = AB · CD + BC · DA = 16 · 60 + 63 · 25 = 960 + 1575 = 2535, so BD = 2535/65 = 39.\nCheck: AC + BD + 4S/π = 65 + 39 + 4225 = 4329, and the digit sum is 4 + 3 + 2 + 9 = 18."
      },
      "zh-Hans": {
        "prompt": "四边形ABCD内接于圆，AB = 16，BC = 63，CD = 60，DA = 25，且∠ABC = ∠CDA = 90°。设圆的面积为S，求整数AC + BD + 4S/π的各位数字之和。",
        "hint": "先在直角三角形ABC中求AC；圆周角为直角时，它所对的弦是直径。再对圆内接四边形用托勒密定理求BD。",
        "working": "第1步：在直角三角形ABC中，AC² = 16² + 63² = 256 + 3969 = 4225，所以AC = 65；在直角三角形ADC中，AC² = 25² + 60² = 625 + 3600 = 4225，结果一致。\n第2步：∠B与∠D都是直角，所以弦AC所对的圆周角为直角，AC是圆的直径。半径为65/2，S = π(65/2)²，于是4S/π = 65² = 4225。（∠A与∠C不是直角：否则BD也得是长为65的直径，而第3步求得BD = 39。）\n第3步：对圆内接四边形ABCD用托勒密定理：AC · BD = AB · CD + BC · DA = 16 · 60 + 63 · 25 = 960 + 1575 = 2535，所以BD = 2535/65 = 39。\n检验：AC + BD + 4S/π = 65 + 39 + 4225 = 4329，各位数字之和为4 + 3 + 2 + 9 = 18。"
      }
    }
  },
  {
    "number": 16,
    "answer": "24",
    "tags": [
      "vietas-formulas",
      "polynomial",
      "volume"
    ],
    "version": {
      "ko": {
        "prompt": "양수 a, b, c는 다항식 f(x) = 5x³ − 30x² + 55x − 30의 세 근이고, 처음 직육면체의 세 모서리의 길이가 각각 a, b, c입니다. 세 모서리를 모두 1씩 늘렸을 때 새 직육면체의 부피를 구하세요.",
        "hint": "새 부피는 (a + 1)(b + 1)(c + 1)입니다. f(−1)은 5(−1 − a)(−1 − b)(−1 − c)와 같습니다.",
        "working": "1단계: a, b, c가 근이므로 f(x) = 5(x − a)(x − b)(x − c)입니다. 새 모서리의 길이는 a + 1, b + 1, c + 1이므로 새 부피는 (a + 1)(b + 1)(c + 1)입니다.\n2단계: x = −1을 대입하면 f(−1) = 5(−1 − a)(−1 − b)(−1 − c) = −5(a + 1)(b + 1)(c + 1)입니다. 직접 계산하면 f(−1) = −5 − 30 − 55 − 30 = −120입니다.\n3단계: 따라서 (a + 1)(b + 1)(c + 1) = −f(−1)/5 = 24입니다.\n확인: f(x) = 5(x − 1)(x − 2)(x − 3)이므로 근은 1, 2, 3이고 모두 양수입니다. 새 모서리의 길이 2, 3, 4의 곱도 24입니다."
      },
      "en": {
        "prompt": "The positive numbers a, b, c are the three roots of f(x) = 5x³ − 30x² + 55x − 30, and they are the edge lengths of the original rectangular box. Each of the three edges is lengthened by 1. Find the volume of the new box.",
        "hint": "The new volume is (a + 1)(b + 1)(c + 1). Note that f(−1) = 5(−1 − a)(−1 − b)(−1 − c).",
        "working": "Step 1: Because a, b, c are the roots, f(x) = 5(x − a)(x − b)(x − c). The new edge lengths are a + 1, b + 1, c + 1, so the new volume is (a + 1)(b + 1)(c + 1).\nStep 2: Substituting x = −1 gives f(−1) = 5(−1 − a)(−1 − b)(−1 − c) = −5(a + 1)(b + 1)(c + 1). Directly, f(−1) = −5 − 30 − 55 − 30 = −120.\nStep 3: Hence (a + 1)(b + 1)(c + 1) = −f(−1)/5 = 24.\nCheck: f(x) = 5(x − 1)(x − 2)(x − 3), so the roots are 1, 2, 3 (all positive), and the new edges 2, 3, 4 have product 24."
      },
      "zh-Hans": {
        "prompt": "正数a、b、c是多项式f(x) = 5x³ − 30x² + 55x − 30的三个根，同时也是原长方体三条棱的长度。把三条棱都加长1，求新长方体的体积。",
        "hint": "新体积为(a + 1)(b + 1)(c + 1)。注意f(−1) = 5(−1 − a)(−1 − b)(−1 − c)。",
        "working": "第1步：a、b、c是根，所以f(x) = 5(x − a)(x − b)(x − c)。新棱长为a + 1、b + 1、c + 1，新体积为(a + 1)(b + 1)(c + 1)。\n第2步：代入x = −1，得f(−1) = 5(−1 − a)(−1 − b)(−1 − c) = −5(a + 1)(b + 1)(c + 1)。直接计算：f(−1) = −5 − 30 − 55 − 30 = −120。\n第3步：所以(a + 1)(b + 1)(c + 1) = −f(−1)/5 = 24。\n检验：f(x) = 5(x − 1)(x − 2)(x − 3)，根为1、2、3（都是正数），新棱长2、3、4的乘积为24。"
      }
    }
  },
  {
    "number": 17,
    "answer": "9",
    "tags": [
      "repeating-decimal",
      "digits",
      "diophantine-equation"
    ],
    "version": {
      "ko": {
        "prompt": "0이 아닌 숫자 a, b에 대하여, 소수점 아래에서 두 자리 ab가 계속 반복되는 순환소수 0.ababab…가 (a + b)/18과 같습니다. 가능한 순서쌍 (a, b)는 모두 몇 개인가요? (a = b인 경우도 포함합니다.)",
        "hint": "순환마디는 두 자리 수 10a + b입니다. 0.ababab… = (10a + b)/99로 바꾸어 방정식을 세우고 정리하세요.",
        "working": "1단계: 순환마디 ab가 두 자리이므로 0.ababab… = (10a + b)/99이고, 이것이 (a + b)/18과 같습니다.\n2단계: 99와 18의 최소공배수 198을 양변에 곱하면 2(10a + b) = 11(a + b), 즉 20a + 2b = 11a + 11b이므로 9a = 9b입니다.\n3단계: 따라서 a = b입니다. 거꾸로 a = b이면 0.aaaa… = a/9 = 2a/18이라 주어진 식이 성립합니다.\n확인: a = b이고 a는 1부터 9까지 가능하므로 순서쌍은 9개입니다."
      },
      "en": {
        "prompt": "Let a and b be nonzero digits. The repeating decimal 0.ababab… (the two-digit block ab repeats forever after the decimal point) equals (a + b)/18. How many ordered pairs (a, b) are possible? (Pairs with a = b are allowed.)",
        "hint": "The repeating block is the two-digit number 10a + b, so 0.ababab… = (10a + b)/99. Set up the equation and simplify.",
        "working": "Step 1: The repeating block ab has two digits, so 0.ababab… = (10a + b)/99, and this equals (a + b)/18.\nStep 2: Multiply both sides by lcm(99, 18) = 198 to get 2(10a + b) = 11(a + b), i.e. 20a + 2b = 11a + 11b, so 9a = 9b.\nStep 3: Hence a = b. Conversely, if a = b then 0.aaaa… = a/9 = 2a/18, so the given equation holds.\nCheck: a = b can be any digit from 1 to 9, giving 9 ordered pairs."
      },
      "zh-Hans": {
        "prompt": "设a、b为非零数字。循环小数0.ababab…（小数点后两位数字ab不断重复）等于(a + b)/18。有多少个有序数对(a, b)？（允许a = b。）",
        "hint": "循环节是两位数10a + b，所以0.ababab… = (10a + b)/99。列出方程并化简。",
        "working": "第1步：循环节ab有两位，所以0.ababab… = (10a + b)/99，它等于(a + b)/18。\n第2步：两边同乘99与18的最小公倍数198，得2(10a + b) = 11(a + b)，即20a + 2b = 11a + 11b，所以9a = 9b。\n第3步：因此a = b。反过来，若a = b，则0.aaaa… = a/9 = 2a/18，等式成立。\n检验：a = b可取1至9，因此有9个有序数对。"
      }
    }
  },
  {
    "number": 18,
    "answer": "179",
    "tags": [
      "transformation",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "한 방향의 각을 θ라 합니다(360°의 정수배만큼 차이 나는 각은 같은 각으로 봅니다). j번째 변환 Tⱼ는 방향을 j°만큼 반시계 방향으로 회전한 뒤 직선 y = x에 대하여 대칭이동하는 것입니다. 직선 y = x에 대한 대칭은 각 φ를 90° − φ로 바꾸므로 Tⱼ는 θ ↦ 90° − (θ + j°)입니다. 처음 각이 0°일 때 T₁, T₂, T₃, …를 차례로 적용하면, 각이 처음으로 다시 0°가 되는 것은 몇 번째 변환 직후인가요?",
        "hint": "연속한 두 변환 Tⱼ, Tⱼ₊₁을 합성하면 θ가 어떻게 바뀌는지 먼저 계산하세요.",
        "working": "1단계: Tⱼ 다음에 Tⱼ₊₁을 적용하면 θ ↦ 90° − (θ + j°) ↦ 90° − (90° − θ − j° + (j + 1)°) = θ − 1°입니다. 연속한 두 변환마다 각이 1°씩 줄어듭니다.\n2단계: 따라서 2m번 변환한 뒤의 각은 −m°입니다. 이어서 (2m + 1)번째 변환을 적용하면 90° − (−m° + (2m + 1)°) = 89° − m°입니다.\n3단계: 짝수 번째에서 −m° ≡ 0° (mod 360°)이 처음 성립하는 것은 m = 360일 때이므로 720번째입니다. 홀수 번째에서 89° − m° ≡ 0° (mod 360°)이 처음 성립하는 것은 m = 89일 때이므로 2 · 89 + 1 = 179번째입니다. 그 전의 홀수 번째에서는 각이 89°, 88°, …, 1°라 0°가 아닙니다.\n확인: 각이 처음으로 0°가 되는 것은 179번째 변환 직후입니다(짝수 번째에서 처음 돌아오는 것은 720번째)."
      },
      "en": {
        "prompt": "A direction has angle θ, where angles that differ by a multiple of 360° are treated as equal. The j-th transformation Tⱼ rotates the direction counterclockwise by j° and then reflects it across the line y = x. Reflection across y = x sends an angle φ to 90° − φ, so Tⱼ is θ ↦ 90° − (θ + j°). Starting at 0°, apply T₁, T₂, T₃, … in order. After how many transformations does the angle first return to 0°?",
        "hint": "Compose two consecutive transformations Tⱼ and Tⱼ₊₁ and see how θ changes.",
        "working": "Step 1: Applying Tⱼ and then Tⱼ₊₁ gives θ ↦ 90° − (θ + j°) ↦ 90° − (90° − θ − j° + (j + 1)°) = θ − 1°. Every two consecutive transformations lower the angle by 1°.\nStep 2: After 2m transformations the angle is −m°. Applying the (2m + 1)-th transformation then gives 90° − (−m° + (2m + 1)°) = 89° − m°.\nStep 3: For an even count, −m° ≡ 0° (mod 360°) first holds at m = 360, i.e. after 720 transformations. For an odd count, 89° − m° ≡ 0° (mod 360°) first holds at m = 89, i.e. after 2 · 89 + 1 = 179 transformations; at the earlier odd counts the angle is 89°, 88°, …, 1°, never 0°.\nCheck: The angle first returns to 0° right after the 179th transformation (the first return at an even count is the 720th)."
      },
      "zh-Hans": {
        "prompt": "设某个方向的角为θ（相差360°整数倍的角视为相同）。第j个变换Tⱼ是：先把方向逆时针旋转j°，再关于直线y = x作轴对称。关于y = x的对称把角φ变为90° − φ，所以Tⱼ为θ ↦ 90° − (θ + j°)。从0°出发，依次应用T₁、T₂、T₃、……，在第几次变换之后角首次回到0°？",
        "hint": "先合成连续两个变换Tⱼ与Tⱼ₊₁，看θ如何变化。",
        "working": "第1步：先Tⱼ后Tⱼ₊₁：θ ↦ 90° − (θ + j°) ↦ 90° − (90° − θ − j° + (j + 1)°) = θ − 1°。每连续两个变换使角减小1°。\n第2步：做2m次变换后角为−m°。再做第(2m + 1)次变换，得90° − (−m° + (2m + 1)°) = 89° − m°。\n第3步：偶数次时，−m° ≡ 0° (mod 360°)首次成立于m = 360，即第720次。奇数次时，89° − m° ≡ 0° (mod 360°)首次成立于m = 89，即第2 · 89 + 1 = 179次；在此之前的奇数次，角依次为89°、88°、……、1°，都不是0°。\n检验：角首次回到0°是在第179次变换之后（偶数次的首次返回是第720次）。"
      }
    }
  },
  {
    "number": 19,
    "answer": "1",
    "tags": [
      "modular-arithmetic",
      "least-common-multiple",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "조화수 H₁₁ = 1 + 1/2 + 1/3 + … + 1/11을 공통분모 L = lcm(1, 2, …, 11)로 통분하여 H₁₁ = N/L로 나타냅니다. N을 11로 나눈 나머지를 구하세요.",
        "hint": "L = 11 · 2520입니다. 처음 열 항의 합을 분모 2520으로 나타낸 분자를 M이라 하고, N을 M으로 표현해 보세요.",
        "working": "1단계: 2520 = lcm(1, 2, …, 10)이고 11은 소수이므로 L = 11 · 2520 = 27720입니다. 1부터 10까지의 모든 k는 2520의 약수이므로 H₁₀ = 1 + 1/2 + … + 1/10 = M/2520을 만족하는 정수 M이 있습니다.\n2단계: H₁₁ = H₁₀ + 1/11 = M/2520 + 1/11 = (11M + 2520)/(11 · 2520)이므로 N = 11M + 2520입니다.\n3단계: 11M은 11의 배수이므로 N ≡ 2520 (mod 11)입니다. 11 · 229 = 2519이므로 2520 = 11 · 229 + 1입니다.\n확인: N을 11로 나눈 나머지는 1입니다."
      },
      "en": {
        "prompt": "The harmonic number H₁₁ = 1 + 1/2 + 1/3 + … + 1/11 is written over the common denominator L = lcm(1, 2, …, 11) as H₁₁ = N/L. Find the remainder when N is divided by 11.",
        "hint": "Use L = 11 · 2520. Write the sum of the first ten terms over 2520 with numerator M, and express N in terms of M.",
        "working": "Step 1: 2520 = lcm(1, 2, …, 10) and 11 is prime, so L = 11 · 2520 = 27720. Every k from 1 to 10 divides 2520, so H₁₀ = 1 + 1/2 + … + 1/10 = M/2520 for some integer M.\nStep 2: H₁₁ = H₁₀ + 1/11 = M/2520 + 1/11 = (11M + 2520)/(11 · 2520), so N = 11M + 2520.\nStep 3: Since 11M is a multiple of 11, N ≡ 2520 (mod 11). Because 11 · 229 = 2519, we have 2520 = 11 · 229 + 1.\nCheck: The remainder when N is divided by 11 is 1."
      },
      "zh-Hans": {
        "prompt": "调和数H₁₁ = 1 + 1/2 + 1/3 + … + 1/11，以公分母L = lcm(1, 2, …, 11)通分，写成H₁₁ = N/L。求N除以11的余数。",
        "hint": "利用L = 11 · 2520。把前十项之和写成分母为2520、分子为M的分数，再用M表示N。",
        "working": "第1步：2520 = lcm(1, 2, …, 10)，11是质数，所以L = 11 · 2520 = 27720。1至10中的每个k都整除2520，因此H₁₀ = 1 + 1/2 + … + 1/10 = M/2520，其中M为整数。\n第2步：H₁₁ = H₁₀ + 1/11 = M/2520 + 1/11 = (11M + 2520)/(11 · 2520)，所以N = 11M + 2520。\n第3步：11M是11的倍数，故N ≡ 2520 (mod 11)。因为11 · 229 = 2519，所以2520 = 11 · 229 + 1。\n检验：N除以11的余数为1。"
      }
    }
  },
  {
    "number": 20,
    "answer": "4",
    "tags": [
      "arithmetic-sequence",
      "geometric-sequence",
      "diophantine-equation"
    ],
    "version": {
      "ko": {
        "prompt": "등차수열 Aₙ의 공차는 d이고, Gₙ은 모든 항이 양의 정수이며 공비 r > 1인 등비수열입니다. Sₙ = Aₙ + Gₙ이라 할 때 S₂ − S₁ = 6, S₃ − S₂ = 10, S₄ − S₃ = 18입니다. G₁을 구하세요.",
        "hint": "차이 Dₙ = Sₙ₊₁ − Sₙ을 d와 등비수열 부분으로 나누어 쓰고, 이웃한 차이끼리 빼서 d를 없애 보세요.",
        "working": "1단계: Dₙ = Sₙ₊₁ − Sₙ = d + (Gₙ₊₁ − Gₙ) = d + G₁ r^(n−1)(r − 1)입니다. 주어진 값은 D₁ = 6, D₂ = 10, D₃ = 18입니다.\n2단계: 이웃한 차이를 빼면 d가 사라집니다. D₂ − D₁ = G₁(r − 1)² = 4, D₃ − D₂ = G₁ r (r − 1)² = 8입니다. 두 식을 나누면 r = 8/4 = 2이고, G₁(2 − 1)² = 4에서 G₁ = 4입니다.\n3단계: 등비수열 부분은 4, 8, 16, 32이므로 그 차이는 G₂ − G₁ = 4, G₃ − G₂ = 8, G₄ − G₃ = 16입니다. 이를 D에서 빼면 d = 6 − 4 = 10 − 8 = 18 − 16 = 2로 세 값이 모두 같습니다.\n확인: 4, 8, 16에 공차 d = 2를 더하면 6, 10, 18이 되어 주어진 조건과 일치합니다. 따라서 G₁ = 4입니다."
      },
      "en": {
        "prompt": "Aₙ is an arithmetic sequence with common difference d, and Gₙ is a geometric sequence of positive integers with common ratio r > 1. Let Sₙ = Aₙ + Gₙ. Given S₂ − S₁ = 6, S₃ − S₂ = 10 and S₄ − S₃ = 18, find G₁.",
        "hint": "Write each difference Dₙ = Sₙ₊₁ − Sₙ as d plus a geometric part, then subtract consecutive differences to cancel d.",
        "working": "Step 1: Dₙ = Sₙ₊₁ − Sₙ = d + (Gₙ₊₁ − Gₙ) = d + G₁ r^(n−1)(r − 1). The given values are D₁ = 6, D₂ = 10, D₃ = 18.\nStep 2: Subtracting consecutive differences cancels d: D₂ − D₁ = G₁(r − 1)² = 4 and D₃ − D₂ = G₁ r (r − 1)² = 8. Dividing gives r = 8/4 = 2, and then G₁(2 − 1)² = 4 gives G₁ = 4.\nStep 3: The geometric terms are 4, 8, 16, 32, so the geometric differences are G₂ − G₁ = 4, G₃ − G₂ = 8, G₄ − G₃ = 16. Subtracting them from the D-values gives d = 6 − 4 = 10 − 8 = 18 − 16 = 2, the same value each time.\nCheck: Adding d = 2 to 4, 8, 16 gives 6, 10, 18, matching the given data. So G₁ = 4."
      },
      "zh-Hans": {
        "prompt": "Aₙ是公差为d的等差数列，Gₙ是各项均为正整数、公比r > 1的等比数列。令Sₙ = Aₙ + Gₙ。已知S₂ − S₁ = 6、S₃ − S₂ = 10、S₄ − S₃ = 18，求G₁。",
        "hint": "把相邻差Dₙ = Sₙ₊₁ − Sₙ写成d加上等比部分，再把相邻的差相减以消去d。",
        "working": "第1步：Dₙ = Sₙ₊₁ − Sₙ = d + (Gₙ₊₁ − Gₙ) = d + G₁ r^(n−1)(r − 1)。已知D₁ = 6，D₂ = 10，D₃ = 18。\n第2步：相邻的差相减，d被消去：D₂ − D₁ = G₁(r − 1)² = 4，D₃ − D₂ = G₁ r (r − 1)² = 8。两式相除得r = 8/4 = 2，再由G₁(2 − 1)² = 4得G₁ = 4。\n第3步：等比部分为4、8、16、32，其相邻差为G₂ − G₁ = 4，G₃ − G₂ = 8，G₄ − G₃ = 16。用D的值减去它们，得d = 6 − 4 = 10 − 8 = 18 − 16 = 2，三次结果相同。\n检验：4、8、16各加d = 2得6、10、18，与已知一致，所以G₁ = 4。"
      }
    }
  },
  {
    "number": 21,
    "answer": "12",
    "tags": [
      "3d-geometry",
      "regular-polygon",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "밑면이 한 변의 길이가 2인 정육각형이고 높이가 3인 곧은 육각기둥이 있습니다(여섯 옆면은 모두 밑면에 수직인 직사각형입니다). 전체 겉넓이를 정수 A, B를 사용하여 A + B√3의 꼴로 나타낼 때 B를 구하세요.",
        "hint": "정육각형 밑면을 정삼각형 여섯 개로 나누고, 두 밑면과 여섯 옆면의 넓이를 따로 구해 더하세요.",
        "working": "1단계: 한 변이 2인 정삼각형의 넓이는 (√3/4) · 2² = √3입니다. 정육각형 밑면은 이런 정삼각형 6개로 나뉘므로 넓이가 6√3입니다.\n2단계: 밑면이 두 개이므로 밑면의 넓이의 합은 12√3입니다. 옆면은 가로 2, 세로 3인 직사각형 6개이므로 넓이의 합은 6 · 2 · 3 = 36입니다.\n3단계: 겉넓이는 36 + 12√3입니다. √3은 무리수이므로 A + B√3의 꼴로 나타내는 정수 A, B는 A = 36, B = 12 하나뿐입니다.\n확인: B = 12입니다."
      },
      "en": {
        "prompt": "A right hexagonal prism has regular hexagonal bases of side length 2 and height 3 (its six lateral faces are rectangles perpendicular to the bases). Its total surface area can be written as A + B√3 for integers A and B. Find B.",
        "hint": "Cut each hexagonal base into six equilateral triangles, then add the areas of the two bases and the six lateral faces.",
        "working": "Step 1: An equilateral triangle of side 2 has area (√3/4) · 2² = √3. A regular hexagonal base consists of 6 such triangles, so its area is 6√3.\nStep 2: The two bases together give 12√3. The six lateral faces are 2 × 3 rectangles, giving 6 · 2 · 3 = 36.\nStep 3: The total surface area is 36 + 12√3. Since √3 is irrational, the integers A and B are determined uniquely: A = 36 and B = 12.\nCheck: B = 12."
      },
      "zh-Hans": {
        "prompt": "一个直六棱柱的底面是边长为2的正六边形，高为3（六个侧面都是垂直于底面的长方形）。其总表面积可写成A + B√3，其中A、B为整数。求B。",
        "hint": "把每个底面分成六个等边三角形，再分别求两个底面和六个侧面的面积并相加。",
        "working": "第1步：边长为2的等边三角形面积为(√3/4) · 2² = √3；正六边形底面由6个这样的三角形组成，面积为6√3。\n第2步：两个底面共12√3；六个侧面是2 × 3的长方形，面积共6 · 2 · 3 = 36。\n第3步：总表面积为36 + 12√3。因为√3是无理数，所以整数A、B被唯一确定：A = 36，B = 12。\n检验：B = 12。"
      }
    }
  },
  {
    "number": 22,
    "answer": "247",
    "tags": [
      "combinations",
      "complementary-counting"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 수 1, 2, …, 8을 한 번씩 모두 사용하여 한 줄로 늘어놓습니다. 이웃한 두 수에서 앞의 수가 뒤의 수보다 큰 자리를 '내려가는 자리'라 할 때, 내려가는 자리가 정확히 한 곳인 배열은 몇 개인가요?",
        "hint": "내려가는 자리에서 배열을 앞뒤로 자르면 두 부분이 각각 오름차순입니다. 앞부분에 들어가는 수들의 집합 S가 배열 전체를 정합니다.",
        "working": "1단계(만들기): 부분집합 S ⊆ {1, 2, …, 8}가 주어지면 S의 수를 작은 것부터 차례로 쓰고, 이어서 S에 없는 수를 작은 것부터 차례로 써서 배열 w(S)를 만듭니다. 두 부분이 각각 오름차순이므로 내려가는 자리는 두 부분이 만나는 곳에만 생길 수 있습니다.\n2단계(내려가는 자리가 없는 경우): S의 가장 큰 수가 S 밖의 가장 작은 수보다 작으면 w(S)는 1, 2, …, 8 그대로이므로 내려가는 자리가 없습니다. 이는 S = {1, …, m}(m = 0, 1, …, 8)일 때뿐이며, 공집합(m = 0)과 전체 집합(m = 8)을 포함해 9개입니다. 이 꼴이 아니면 S의 어떤 수가 S 밖의 어떤 수보다 크므로 만나는 곳에서 정확히 한 번 내려갑니다.\n3단계(일대일 대응): 거꾸로 내려가는 자리가 정확히 한 곳인 배열은 앞뒤 부분이 각각 오름차순이므로, 그 자리 앞의 수들을 집합 S로 잡으면 w(S)와 같습니다. 또 S는 내려가는 자리 앞의 수들로 다시 정해지므로 서로 다른 S는 서로 다른 배열을 줍니다. 따라서 위의 9개를 뺀 나머지 S와 구하는 배열이 일대일로 대응합니다.\n확인: 부분집합은 모두 2⁸ = 256개이고 9개를 빼면 256 − 9 = 247개입니다."
      },
      "en": {
        "prompt": "Arrange the distinct numbers 1, 2, …, 8 in a row, using each exactly once. A descent is a place where a number is immediately followed by a smaller number. How many arrangements have exactly one descent?",
        "hint": "Cut the arrangement at its descent: both parts are increasing. The set S of numbers in the first part determines the whole arrangement.",
        "working": "Step 1 (construction): For a subset S ⊆ {1, 2, …, 8}, write the elements of S in increasing order, then the elements not in S in increasing order, to form an arrangement w(S). Each part increases, so a descent can occur only where the two parts meet.\nStep 2 (no descent): If the largest element of S is smaller than the smallest element outside S, then w(S) is 1, 2, …, 8 and has no descent. This happens exactly when S = {1, …, m} for m = 0, 1, …, 8, which gives 9 subsets, including the empty set (m = 0) and the full set (m = 8). For any other S, some element of S exceeds some element outside S, so there is exactly one descent, where the parts meet.\nStep 3 (bijection): Conversely, an arrangement with exactly one descent has two increasing parts, so it equals w(S), where S is the set of entries before the descent. S is recovered from those entries, so different S give different arrangements. Hence the subsets S other than these 9 correspond one-to-one with the arrangements we want.\nCheck: There are 2⁸ = 256 subsets, and 256 − 9 = 247."
      },
      "zh-Hans": {
        "prompt": "把互不相同的数1、2、……、8各用一次排成一行。若某个数后面紧接着一个更小的数，就称这里是一个下降处。恰有一个下降处的排列有多少个？",
        "hint": "在下降处把排列截开，前后两段都是递增的。前一段所含数的集合S决定整个排列。",
        "working": "第1步（构造）：对子集S ⊆ {1, 2, …, 8}，先按从小到大写出S中的数，再按从小到大写出不在S中的数，得到排列w(S)。两段各自递增，所以下降处只可能出现在两段相接的位置。\n第2步（没有下降处的情形）：若S中最大的数小于S外最小的数，则w(S)就是1, 2, …, 8，没有下降处。这恰好发生在S = {1, …, m}（m = 0, 1, …, 8）时，共9个子集，其中包括空集（m = 0）和全集（m = 8）。对其余的S，S中必有一个数大于S外的某个数，因此在两段相接处恰有一个下降处。\n第3步（一一对应）：反过来，恰有一个下降处的排列，前后两段都递增，所以它等于w(S)，其中S是下降处之前各数组成的集合。S可由这些数还原，故不同的S给出不同的排列。因此除去这9个子集后，其余的S与所求排列一一对应。\n检验：共有2⁸ = 256个子集，256 − 9 = 247。"
      }
    }
  },
  {
    "number": 23,
    "answer": "73",
    "tags": [
      "trapezoid",
      "ptolemys-theorem",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "등변사다리꼴 ABCD에서 AD ∥ BC이고 AD = 12, BC = 4이며 두 다리의 길이는 AB = CD = 5입니다. 대각선 AC의 길이를 d라 할 때, d²을 구하세요.",
        "hint": "등변사다리꼴은 한 원에 내접합니다. 두 대각선의 길이가 같다는 것과 톨레미의 정리를 함께 쓰세요.",
        "working": "1단계: 밑변 AD의 양 끝 각 ∠A와 ∠D는 같고(α라 합니다), AD ∥ BC이므로 ∠B와 ∠C는 모두 180° − α입니다. 마주 보는 두 각의 합이 α + (180° − α) = 180°이므로 네 꼭짓점은 한 원 위에 있습니다(원에 내접하는 사각형).\n2단계: 선분 AD와 BC의 공통 수직이등분선에 대한 대칭은 A와 D를, B와 C를 서로 바꾸므로 대각선 AC와 DB도 서로 바꿉니다. 따라서 AC = BD = d입니다.\n3단계: 원에 내접하는 사각형 ABCD에 톨레미의 정리를 쓰면 AC · BD = AB · CD + BC · DA이므로 d² = 5 · 5 + 4 · 12 = 25 + 48 = 73입니다.\n확인: A(0, 0), D(12, 0), B(4, 3), C(8, 3)으로 잡으면 AB = CD = 5이고 AC² = 8² + 3² = 73으로 같은 값이 나옵니다."
      },
      "en": {
        "prompt": "In isosceles trapezoid ABCD, AD ∥ BC with AD = 12 and BC = 4, and the legs are AB = CD = 5. Let d be the length of diagonal AC. Find d².",
        "hint": "An isosceles trapezoid is cyclic. Use the fact that its diagonals are equal together with Ptolemy’s theorem.",
        "working": "Step 1: The angles at A and D are equal, say α, and because AD ∥ BC the angles at B and C are both 180° − α. Opposite angles then sum to α + (180° − α) = 180°, so the four vertices lie on a circle (ABCD is cyclic).\nStep 2: Reflection in the common perpendicular bisector of AD and BC swaps A with D and B with C, so it swaps diagonals AC and DB. Hence AC = BD = d.\nStep 3: Ptolemy’s theorem for the cyclic quadrilateral ABCD gives AC · BD = AB · CD + BC · DA, so d² = 5 · 5 + 4 · 12 = 25 + 48 = 73.\nCheck: With A(0, 0), D(12, 0), B(4, 3), C(8, 3) we get AB = CD = 5 and AC² = 8² + 3² = 73, the same value."
      },
      "zh-Hans": {
        "prompt": "等腰梯形ABCD中，AD ∥ BC，AD = 12，BC = 4，两腰AB = CD = 5。设对角线AC的长为d，求d²。",
        "hint": "等腰梯形是圆内接四边形。把两条对角线相等与托勒密定理结合起来。",
        "working": "第1步：A、D两处的底角相等，设为α；由AD ∥ BC，B、C两处的角都等于180° − α。于是对角之和为α + (180° − α) = 180°，所以四个顶点共圆，ABCD是圆内接四边形。\n第2步：关于AD、BC的公共垂直平分线作轴对称，A与D互换，B与C互换，因此对角线AC与DB互换，所以AC = BD = d。\n第3步：对圆内接四边形ABCD用托勒密定理：AC · BD = AB · CD + BC · DA，故d² = 5 · 5 + 4 · 12 = 25 + 48 = 73。\n检验：取A(0, 0)、D(12, 0)、B(4, 3)、C(8, 3)，则AB = CD = 5，AC² = 8² + 3² = 73，结果相同。"
      }
    }
  },
  {
    "number": 24,
    "answer": "16",
    "tags": [
      "parking-functions",
      "circular-counting",
      "arrangements-with-restrictions"
    ],
    "version": {
      "ko": {
        "prompt": "원형 주차장에 주차 공간 네 곳이 시계 방향으로 1, 2, 3, 4번으로 놓여 있습니다(4번 다음은 다시 1번입니다). 운전자 1, 2, 3번이 차례로 한 대씩 들어오는데, 각자 선호하는 공간을 하나씩 정해 두었습니다(같은 공간을 선호해도 됩니다). 운전자는 선호 공간이 비어 있으면 그곳에 주차하고, 차 있으면 시계 방향으로 돌면서 처음 만나는 빈 공간에 주차합니다. 세 사람의 선호 공간을 차례로 적은 목록은 모두 4³ = 64가지입니다. 세 사람이 모두 주차한 뒤 4번 공간이 비어 있는 목록은 몇 가지인가요?",
        "hint": "모든 선호 번호를 같은 만큼 돌려 쓰면 비는 공간도 같은 만큼 돌아갑니다. 이를 이용해 비는 공간이 1, 2, 3, 4번인 목록의 수가 서로 같음을 보이세요.",
        "working": "1단계: 공간은 4개이고 차는 3대뿐이어서 어느 운전자가 주차하기 전에도 빈 공간이 2개 이상 남아 있으므로 모두 주차할 수 있습니다. 따라서 모든 목록에서 정확히 한 공간만 비게 됩니다. 목록은 모두 64가지입니다.\n2단계: 목록의 모든 선호 번호에 같은 수 r을 더하면(4를 넘으면 4를 뺍니다) 목록 전체가 r칸 회전합니다. 규칙이 시계 방향으로 다음 빈 공간이므로 모든 차가 r칸씩 돌아간 곳에 주차하고, 비는 공간도 r칸 돌아갑니다. 이 회전은 비는 공간이 e번인 목록을 비는 공간이 (e + r)번인 목록으로 옮기는 일대일 대응입니다.\n3단계: 항등이 아닌 회전(r = 1, 2, 3)은 모든 선호 번호를 바꾸므로 어떤 목록도 그대로 두지 않습니다. 그래서 한 목록을 회전시킨 네 목록은 서로 다르고, 그 네 목록에서 비는 공간은 1, 2, 3, 4번이 하나씩입니다. 따라서 64가지 목록은 네 개씩 16묶음으로 나뉘고, 각 묶음에 4번이 비는 목록이 정확히 하나씩 있습니다.\n확인: 4번 공간이 비는 목록은 64/4 = 16가지입니다."
      },
      "en": {
        "prompt": "Four parking spots are placed around a circular lot and numbered 1, 2, 3, 4 clockwise (after 4 comes 1 again). Drivers 1, 2, 3 arrive one at a time, and each has one preferred spot (two drivers may prefer the same spot). A driver parks in the preferred spot if it is empty; otherwise the driver keeps going clockwise and parks in the first empty spot. A preference list records the three preferred spots in driver order, so there are 4³ = 64 lists. For how many lists is spot 4 still empty after all three drivers have parked?",
        "hint": "Add the same number (mod 4) to every preferred spot: the empty spot shifts by the same amount. Use this to show that spots 1, 2, 3 and 4 are each left empty by the same number of lists.",
        "working": "Step 1: With 4 spots and only 3 cars, at least 2 spots are empty before any driver parks, so every driver can park. In every list exactly one spot ends up empty. There are 64 lists.\nStep 2: Rotate a list by adding r to every preferred spot (subtracting 4 when the result exceeds 4). Since the rule is the next empty spot clockwise, every car parks r places further around, so the empty spot also moves r places. This rotation is a one-to-one map from lists whose empty spot is e to lists whose empty spot is e + r.\nStep 3: A nonidentity rotation (r = 1, 2, 3) changes every preferred spot, so it fixes no list. Hence the four rotations of a list are four different lists, and their empty spots are 1, 2, 3, 4, one each. The 64 lists split into 16 groups of four, and each group has exactly one list with spot 4 empty.\nCheck: 64/4 = 16 lists leave spot 4 empty."
      },
      "zh-Hans": {
        "prompt": "圆形停车场有四个车位，顺时针依次编号为1、2、3、4（4号之后又是1号）。司机1、2、3号依次各开一辆车来停，每人事先选定一个首选车位（两人可以选同一个车位）。若首选车位是空的就停在那里；否则顺时针前进，停在遇到的第一个空位。把三人的首选车位按司机顺序写成一个列表，共有4³ = 64种。三辆车都停好后，4号车位仍空着的列表有多少种？",
        "hint": "把每个首选车位都加上同一个数（模4），空着的车位也移动同样的位数。由此说明空着1、2、3、4号车位的列表一样多。",
        "working": "第1步：4个车位只有3辆车，任何司机停车前至少还有2个空位，所以每位司机都能停好，每个列表最终恰好空出一个车位。列表共64种。\n第2步：把列表中每个首选车位都加r（超过4就减4），即整体旋转r格。因为规则是顺时针找下一个空位，每辆车都停在多转r格的位置，所以空着的车位也转r格。这个旋转是从空着e号车位的列表到空着e + r号车位的列表的一一对应。\n第3步：非恒等旋转（r = 1、2、3）改变每一个首选车位，所以不固定任何列表。因此一个列表的四个旋转是四个不同的列表，它们空着的车位恰为1、2、3、4各一个。64种列表分成16组，每组四个，每组中恰有一个列表空着4号车位。\n检验：空着4号车位的列表有64/4 = 16种。"
      }
    }
  },
  {
    "number": 25,
    "answer": "48",
    "tags": [
      "lattice-point",
      "modular-arithmetic",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "변이 좌표축에 평행한 직사각형이 있습니다. 꼭짓점이 모두 격자점이고 가로, 세로의 길이는 정수 a, b입니다. 경계 위의 점을 제외한 직사각형 내부의 격자점이 정확히 72개이고 a + b가 3의 배수일 때, 가능한 둘레의 최솟값을 구하세요.",
        "hint": "내부의 격자점은 x좌표가 a − 1가지, y좌표가 b − 1가지이므로 (a − 1)(b − 1)개입니다. 72의 인수쌍을 모두 살피고 a + b가 3의 배수인지 확인하세요.",
        "working": "1단계: 격자점 이동으로 직사각형을 0 ≤ x ≤ a, 0 ≤ y ≤ b에 놓아도 내부의 격자점 수는 변하지 않습니다. 내부의 격자점은 x = 1, …, a − 1과 y = 1, …, b − 1에서 고르므로 (a − 1)(b − 1)개이고, 따라서 (a − 1)(b − 1) = 72입니다.\n2단계: u = a − 1, v = b − 1이라 하면 uv = 72입니다. u ≤ v인 양의 정수 쌍은 (1, 72), (2, 36), (3, 24), (4, 18), (6, 12), (8, 9)입니다. a + b = u + v + 2이므로 각 쌍의 a + b는 75, 40, 29, 24, 20, 19입니다.\n3단계: 3의 배수는 75와 24뿐이고, 둘레 2(a + b)는 각각 150과 48입니다.\n확인: 둘레의 최솟값은 48입니다(a = 5, b = 19)."
      },
      "en": {
        "prompt": "A rectangle has its sides parallel to the coordinate axes, all four vertices at lattice points, and integer side lengths a and b. Exactly 72 lattice points lie strictly inside the rectangle (not on its boundary), and a + b is divisible by 3. Find the least possible perimeter.",
        "hint": "Strictly inside the rectangle, the x-coordinate has a − 1 choices and the y-coordinate has b − 1 choices, so there are (a − 1)(b − 1) interior lattice points. Check every factor pair of 72 and whether a + b is a multiple of 3.",
        "working": "Step 1: Shifting the rectangle by a lattice vector does not change the number of interior lattice points, so place it at 0 ≤ x ≤ a, 0 ≤ y ≤ b. Interior lattice points have x = 1, …, a − 1 and y = 1, …, b − 1, so there are (a − 1)(b − 1) of them, and (a − 1)(b − 1) = 72.\nStep 2: Let u = a − 1 and v = b − 1, so uv = 72. The positive pairs with u ≤ v are (1, 72), (2, 36), (3, 24), (4, 18), (6, 12), (8, 9). Since a + b = u + v + 2, the sums a + b are 75, 40, 29, 24, 20, 19.\nStep 3: Only 75 and 24 are multiples of 3, and the perimeters 2(a + b) are 150 and 48.\nCheck: The least perimeter is 48 (a = 5, b = 19)."
      },
      "zh-Hans": {
        "prompt": "一个边平行于坐标轴的长方形，四个顶点都是格点，长和宽分别为整数a、b。长方形内部（不含边界）恰有72个格点，且a + b能被3整除。求周长的最小可能值。",
        "hint": "内部格点的横坐标有a − 1种取法，纵坐标有b − 1种取法，所以内部格点共(a − 1)(b − 1)个。检查72的所有因数对，并看a + b是否为3的倍数。",
        "working": "第1步：按格点向量平移长方形不改变内部格点的个数，所以可把它放在0 ≤ x ≤ a、0 ≤ y ≤ b。内部格点的横坐标为1, …, a − 1，纵坐标为1, …, b − 1，共(a − 1)(b − 1)个，所以(a − 1)(b − 1) = 72。\n第2步：令u = a − 1、v = b − 1，则uv = 72。满足u ≤ v的正整数对为(1, 72)、(2, 36)、(3, 24)、(4, 18)、(6, 12)、(8, 9)。因为a + b = u + v + 2，所以a + b依次为75、40、29、24、20、19。\n第3步：只有75和24是3的倍数，对应的周长2(a + b)为150和48。\n检验：最小周长为48（a = 5，b = 19）。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2022 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
