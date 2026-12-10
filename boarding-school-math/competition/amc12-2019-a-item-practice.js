// GFIELD-authored, item-specific analogous practice linked to 2019 AMC 12A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "225/4",
    "tags": [
      "circle-area",
      "percentage"
    ],
    "version": {
      "ko": {
        "prompt": "원형 화단의 반지름을 12m에서 15m로 늘렸다. 화단의 넓이는 원래보다 몇 퍼센트 증가했는가? 답은 퍼센트로 쓰시오.",
        "hint": "원의 넓이는 반지름의 제곱에 비례합니다.",
        "working": "1. 원의 넓이는 πr²이므로 처음 넓이는 144π m², 바뀐 넓이는 225π m²이다.\n2. 넓이의 증가량은 81π m²이다.\n3. 증가율은 (81π ÷ 144π) × 100% = 56.25%이다."
      },
      "en": {
        "prompt": "A circular flower bed's radius is increased from 12 m to 15 m. By what percent does its area increase? Give the numerical value in percent.",
        "hint": "The area of a circle is proportional to the square of its radius.",
        "working": "1. The area of a circle is πr², so the original area is 144π m² and the new area is 225π m².\n2. The area increases by 81π m².\n3. The percent increase is (81π ÷ 144π) × 100% = 56.25%."
      },
      "zh-Hans": {
        "prompt": "一个圆形花坛的半径从12米增加到15米。花坛的面积增加了百分之几？答案用百分数表示。",
        "hint": "圆的面积与半径的平方成正比。",
        "working": "1. 圆的面积是πr²，所以原来的面积是144π平方米，增加后的面积是225π平方米。\n2. 面积增加了81π平方米。\n3. 面积的增加百分比为（81π ÷ 144π）× 100% = 56.25%。"
      }
    }
  },
  {
    "number": 2,
    "answer": "48",
    "tags": [
      "percentage",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "처음 혼합물에서 빨간색 페인트와 파란색 페인트의 부피의 비는 3:5이다. 여기에 파란색 페인트 12L를 더했더니, 새 혼합물에서 빨간색 페인트가 전체 부피의 30%를 차지한다. 처음 혼합물의 부피는 몇 L인가?",
        "hint": "처음 두 페인트의 부피를 3k와 5k로 놓아 보세요.",
        "working": "1. 처음 빨간색과 파란색 페인트의 부피를 각각 3k L, 5k L라 하면 처음 전체 부피는 8k L이다.\n2. 파란색 페인트를 더해도 빨간색 페인트의 양은 그대로이므로 3k는 새 전체 부피 8k + 12의 30%이다.\n3. 따라서 3k = 0.3(8k + 12), 즉 10k = 8k + 12이므로 k = 6이다.\n4. 처음 혼합물의 부피는 8k = 48 L이다."
      },
      "en": {
        "prompt": "In a paint mixture, the volume ratio of red paint to blue paint is 3:5. After 12 L of blue paint is added, red paint makes up 30% of the new mixture's total volume. What was the initial volume of the mixture, in liters?",
        "hint": "Let the initial volumes of red and blue paint be 3k and 5k.",
        "working": "1. Let the initial volumes of red and blue paint be 3k L and 5k L, so the initial total is 8k L.\n2. Adding blue paint does not change the amount of red paint, so 3k is 30% of the new total, 8k + 12.\n3. Thus 3k = 0.3(8k + 12), or 10k = 8k + 12, giving k = 6.\n4. The initial volume was 8k = 48 L."
      },
      "zh-Hans": {
        "prompt": "一种颜料混合物中，红色颜料与蓝色颜料的体积比为3:5。加入12升蓝色颜料后，红色颜料占新混合物总体积的30%。原来混合物的体积是多少升？",
        "hint": "设原来红色和蓝色颜料的体积分别为3k和5k。",
        "working": "1. 设原来红色和蓝色颜料的体积分别为3k升和5k升，那么原混合物的总体积为8k升。\n2. 加入蓝色颜料不会改变红色颜料的体积，因此3k等于新总体积8k + 12的30%。\n3. 所以3k = 0.3(8k + 12)，即10k = 8k + 12，解得k = 6。\n4. 原混合物的体积为8k = 48升。"
      }
    }
  },
  {
    "number": 3,
    "answer": "7",
    "tags": [
      "pigeonhole-principle"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 40까지의 정수가 적힌 카드가 한 장씩 있다. 몇 장을 뽑아야 뽑힌 두 수의 합이나 차가 반드시 11의 배수가 되는가? 필요한 최소 장수를 구하여라.",
        "hint": "11로 나눈 나머지가 같거나 서로 더해 11이 되는 나머지끼리 묶어 보자.",
        "working": "1. 11로 나눈 나머지를 {0}, {1,10}, {2,9}, {3,8}, {4,7}, {5,6}의 여섯 묶음으로 나눈다.\n2. 같은 묶음에서 뽑힌 두 수는 나머지가 같으면 차가, 나머지의 합이 11이면 합이 11의 배수가 된다. 7장을 뽑으면 비둘기집 원리에 따라 같은 묶음에서 적어도 두 장을 뽑게 된다.\n3. 11, 1, 2, 3, 4, 5가 적힌 여섯 장은 서로 다른 묶음에 속해 두 수의 합과 차 중 어느 것도 11로 나누어떨어지지 않는다. 따라서 필요한 최소 장수는 7장이다."
      },
      "en": {
        "prompt": "There is one card for each integer from 1 to 40. What is the fewest cards you must draw to guarantee two drawn numbers whose sum or difference is divisible by 11?",
        "hint": "Group the remainders modulo 11 so that complementary remainders belong together.",
        "working": "1. Group the remainders upon division by 11 into {0}, {1,10}, {2,9}, {3,8}, {4,7}, and {5,6}.\n2. Two cards in the same group have either equal remainders, so their difference is divisible by 11, or complementary remainders, so their sum is divisible by 11. By the pigeonhole principle, drawing seven cards puts two in the same group.\n3. Drawing the six cards numbered 11, 1, 2, 3, 4, and 5 chooses one from each group, and no pair satisfies the condition. Thus seven is the minimum."
      },
      "zh-Hans": {
        "prompt": "从 1 到 40 的每个整数各写在一张卡片上。至少要抽出多少张卡片，才能保证其中有两个数的和或差能被 11 整除？",
        "hint": "把除以 11 的余数按互补关系分组。",
        "working": "1. 将除以 11 的余数分为 {0}、{1,10}、{2,9}、{3,8}、{4,7}、{5,6} 六组。\n2. 同组的两个数若余数相同，则差能被 11 整除；若余数之和为 11，则和能被 11 整除。根据鸽巢原理，抽出 7 张时，至少有两张同组。\n3. 若抽出号码为 11、1、2、3、4、5 的六张卡片，则每组只取一张，任意两数都不符合条件。因此最少要抽出 7 张。"
      }
    }
  },
  {
    "number": 4,
    "answer": "43/7",
    "tags": [
      "arithmetic-sequence",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "13항 등차수열에서 첫째 항부터 여섯째 항까지의 합은 54이고, 여덟째 항부터 열셋째 항까지의 합은 102이다. 첫째 항을 구하시오. 답은 기약분수로 쓰시오.",
        "hint": "가운데 항을 기준으로 대칭인 항들을 묶어 보세요.",
        "working": "1. 가운데 항을 a₇, 공차를 d라 하자.\n2. 대칭인 쌍 (a₁, a₁₃), …, (a₆, a₈)은 각각 합이 2a₇이므로 54 + 102 = 12a₇이다. 따라서 a₇ = 13이다.\n3. 뒷부분의 여섯 항을 앞부분의 여섯 항과 순서대로 대응시키면, a₈−a₁부터 a₁₃−a₆까지 각 차가 7d이다. 따라서 102−54=6×7d=48이므로 d=8/7이다.\n4. a₁ = a₇ − 6d = 13 − 48/7 = 43/7이다."
      },
      "en": {
        "prompt": "In a 13-term arithmetic sequence, the sum of the first six terms is 54, and the sum of terms 8 through 13 is 102. Find the first term. Give your answer as a reduced fraction.",
        "hint": "Pair terms that are symmetric about the middle term.",
        "working": "1. Let the middle term be a₇ and the common difference be d.\n2. The symmetric pairs (a₁, a₁₃), …, (a₆, a₈) each sum to 2a₇, so 54 + 102 = 12a₇. Hence a₇ = 13.\n3. Compare the later six terms to the earlier six in order. Each difference from a₈−a₁ through a₁₃−a₆ is 7d, so 102−54=6×7d=48 and d=8/7.\n4. Therefore a₁ = a₇ − 6d = 13 − 48/7 = 43/7."
      },
      "zh-Hans": {
        "prompt": "一个有13项的等差数列中，前六项的和是54，第8项到第13项的和是102。求首项。答案用最简分数表示。",
        "hint": "把关于中间项对称的项配成一对。",
        "working": "1. 设中间项为a₇，公差为d。\n2. 对称的数对(a₁, a₁₃)、…、(a₆, a₈)每对的和都是2a₇，所以54 + 102 = 12a₇，得到a₇ = 13。\n3. 把后六项与前六项按顺序对应，从 a₈−a₁ 到 a₁₃−a₆ 的每个差都是 7d。因此 102−54=6×7d=48，得 d=8/7。\n4. 所以首项a₁ = a₇ − 6d = 13 − 48/7 = 43/7。"
      }
    }
  },
  {
    "number": 5,
    "answer": "21/2",
    "tags": [
      "coordinate-geometry",
      "triangle-area",
      "shoelace-formula"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 A = (−2, 1), B = (4, 2)이고, C는 직선 y = x + 4와 y = −2x + 7의 교점이다. 삼각형 ABC의 넓이를 구하시오. 답은 기약분수와 제곱 단위로 쓰시오.",
        "hint": "먼저 교점 C의 좌표를 구한 뒤, 꼭짓점 좌표를 순서대로 신발끈 공식에 넣으세요.",
        "working": "1. 교점에서는 x + 4 = −2x + 7이므로 x = 1, y = 5이다. 따라서 C = (1, 5)이다.\n2. 꼭짓점을 A, B, C 순서로 놓는다.\n3. 삼각형의 넓이는 |(x_B − x_A)(y_C − y_A) − (y_B − y_A)(x_C − x_A)| ÷ 2이다. 이를 전개하면 |x_Ay_B + x_By_C + x_Cy_A − y_Ax_B − y_Bx_C − y_Cx_A| ÷ 2가 되어 신발끈 공식이 나온다.\n4. 앞의 곱들의 합은 (−2)(2) + (4)(5) + (1)(1) = 17이고, 뒤의 곱들의 합은 (1)(4) + (2)(1) + (5)(−2) = −4이다.\n5. 넓이는 |17 − (−4)| ÷ 2 = 21/2 제곱 단위이다."
      },
      "en": {
        "prompt": "In the coordinate plane, A = (−2, 1) and B = (4, 2). Point C is the intersection of the lines y = x + 4 and y = −2x + 7. Find the area of triangle ABC. Give your answer as a reduced fraction in square units.",
        "hint": "First find the coordinates of C, then apply the shoelace formula to the vertices in order.",
        "working": "1. At the intersection, x + 4 = −2x + 7, so x = 1 and y = 5. Thus C = (1, 5).\n2. List the vertices in the order A, B, C.\n3. The area of a triangle is |(x_B − x_A)(y_C − y_A) − (y_B − y_A)(x_C − x_A)| ÷ 2. Expanding gives |x_Ay_B + x_By_C + x_Cy_A − y_Ax_B − y_Bx_C − y_Cx_A| ÷ 2, the shoelace formula.\n4. The first sum of products is (−2)(2) + (4)(5) + (1)(1) = 17, and the second is (1)(4) + (2)(1) + (5)(−2) = −4.\n5. The area is |17 − (−4)| ÷ 2 = 21/2 square units."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，A = (−2, 1)，B = (4, 2)。点C是直线y = x + 4与y = −2x + 7的交点。求三角形ABC的面积。答案用最简分数表示，单位为平方单位。",
        "hint": "先求出交点C的坐标，再按顺序对各顶点使用鞋带公式。",
        "working": "1. 在交点处，x + 4 = −2x + 7，所以x = 1，y = 5。因此C = (1, 5)。\n2. 按A、B、C的顺序列出顶点。\n3. 三角形面积为|(x_B − x_A)(y_C − y_A) − (y_B − y_A)(x_C − x_A)| ÷ 2。展开后得到|x_Ay_B + x_By_C + x_Cy_A − y_Ax_B − y_Bx_C − y_Cx_A| ÷ 2，这就是鞋带公式。\n4. 第一组乘积之和为(−2)(2) + (4)(5) + (1)(1) = 17，第二组乘积之和为(1)(4) + (2)(1) + (5)(−2) = −4。\n5. 面积为|17 − (−4)| ÷ 2 = 21/2平方单位。"
      }
    }
  },
  {
    "number": 6,
    "answer": "3",
    "tags": [
      "transformation",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 원점이고 변이 좌표축과 평행하며 한 변의 길이가 12인 정사각형을 생각하자. 점 P=(2,3)을 정사각형의 중심을 기준으로 반시계 방향으로 90° 회전한 점을 P₁이라 하고, 대각선 y=x에 대하여 대칭이동한 점을 P₂라 하자. 삼각형 PP₁P₂의 넓이를 구하여라.",
        "hint": "정사각형의 중심을 원점으로 한 좌표를 사용하자.",
        "working": "1. 중심이 원점이므로 90° 반시계 회전은 (x,y)를 (-y,x)로 보내고, y=x에 대한 대칭이동은 (x,y)를 (y,x)로 보낸다.\n2. 따라서 P₁=(-3,2), P₂=(3,2)이다.\n3. P를 기준으로 한 두 변의 벡터는 (-5,-1), (1,-1)이므로 삼각형의 넓이는 두 벡터의 행렬식 절댓값의 절반, 즉 |(-5)(-1)-(-1)(1)|÷2=3이다."
      },
      "en": {
        "prompt": "A square of side length 12 is centered at the origin, with its sides parallel to the coordinate axes. Let P=(2,3). Let P₁ be the image of P under a 90° counterclockwise rotation about the square's center, and let P₂ be the image of P under reflection across the diagonal y=x. Find the area of triangle PP₁P₂.",
        "hint": "Use coordinates centered at the square's center.",
        "working": "1. A 90° counterclockwise rotation sends (x,y) to (-y,x), while reflection across y=x sends (x,y) to (y,x).\n2. Hence P₁=(-3,2) and P₂=(3,2).\n3. The vectors from P to P₁ and P₂ are (-5,-1) and (1,-1). The triangle's area is half the absolute determinant: |(-5)(-1)-(-1)(1)|÷2=3."
      },
      "zh-Hans": {
        "prompt": "有一个边长为 12 的正方形，中心在原点，边平行于坐标轴。设 P=(2,3)。将 P 绕正方形中心逆时针旋转 90° 得到 P₁；将 P 关于对角线 y=x 对称得到 P₂。求三角形 PP₁P₂ 的面积。",
        "hint": "以正方形中心为原点使用坐标。",
        "working": "1. 逆时针旋转 90° 把 (x,y) 变为 (-y,x)；关于 y=x 对称把 (x,y) 变为 (y,x)。\n2. 因此 P₁=(-3,2)，P₂=(3,2)。\n3. 从 P 到 P₁、P₂ 的向量分别为 (-5,-1) 和 (1,-1)。三角形面积是行列式绝对值的一半，即 |(-5)(-1)-(-1)(1)|÷2=3。"
      }
    }
  },
  {
    "number": 7,
    "answer": "14",
    "tags": [
      "mean",
      "median-data",
      "mode"
    ],
    "version": {
      "ko": {
        "prompt": "자료의 일곱 관측값은 1, 4, 4, 9, 11, x, y이다. x와 y는 서로 다른 양의 정수이고 x<y이다. 자료의 평균은 7, 중앙값은 6이며, 최빈값은 유일하게 4이다. y의 값을 구하여라.",
        "hint": "중앙값은 순서대로 나열했을 때 네 번째 값이다.",
        "working": "1. 평균이 7이므로 일곱 값의 합은 49이다. 알려진 다섯 값의 합은 29이므로 x+y=20이다.\n2. 중앙값이 6이려면 네 번째 값이 6이어야 한다. 1, 4, 4는 6보다 작고 9, 11은 6보다 크므로, x=6이어야 한다. x<y이므로 y>6이다.\n3. x+y=20에서 y=14를 얻는다.\n4. 값들을 정렬하면 1, 4, 4, 6, 9, 11, 14이다. 평균은 7, 중앙값은 6이고, 4만 두 번 나타나므로 최빈값은 유일하게 4이다."
      },
      "en": {
        "prompt": "The seven observations in a data set are 1, 4, 4, 9, 11, x, y. The distinct positive integers x and y satisfy x<y. The mean is 7, the median is 6, and the unique mode is 4. Find y.",
        "hint": "For seven observations, the median is the fourth value when they are ordered.",
        "working": "1. A mean of 7 gives a total of 49. The five known values sum to 29, so x+y=20.\n2. The fourth ordered value must be 6. Since 1, 4, 4 are below 6 and 9, 11 are above 6, this requires x=6; then x<y gives y>6.\n3. From x+y=20, we get y=14.\n4. The ordered data are 1, 4, 4, 6, 9, 11, 14. Their mean is 7 and median is 6, and 4 is the only value occurring twice, so it is the unique mode."
      },
      "zh-Hans": {
        "prompt": "一组数据有七个观测值：1、4、4、9、11、x、y。x 和 y 是不同的正整数，且 x<y。数据的平均数是 7，中位数是 6，唯一的众数是 4。求 y。",
        "hint": "七个观测值按大小排列后，中位数是第四个值。",
        "working": "1. 平均数为 7，所以七个值的总和是 49。五个已知值的和是 29，因此 x+y=20。\n2. 排序后的第四个值必须是 6。由于 1、4、4 小于 6，而 9、11 大于 6，所以必须有 x=6；又因 x<y，故 y>6。\n3. 由 x+y=20 得 y=14。\n4. 排序后数据为 1、4、4、6、9、11、14。平均数是 7，中位数是 6；只有 4 出现两次，因此唯一的众数确为 4。"
      }
    }
  },
  {
    "number": 8,
    "answer": "7",
    "tags": [
      "counting-intersections",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 다섯 직선 x=0, y=0, y=x, y=2x+1, y=2x+2가 주어진다. 두 직선 이상이 만나는 서로 다른 점의 개수를 구하여라.",
        "hint": "세 직선이 만나는 점과 평행한 두 직선을 따로 살펴보자.",
        "working": "1. x=0, y=0, y=x는 모두 (0,0)에서 만나므로 이 세 직선은 교점 하나를 만든다.\n2. 나머지 두 직선 y=2x+1, y=2x+2는 기울기가 같고 서로 달라 평행하므로 서로 만나지 않는다.\n3. 나머지 교점을 경우별로 구하면, x=0과 두 직선의 교점은 (0,1), (0,2)이고, y=0과 두 직선의 교점은 (-1/2,0), (-1,0)이다. y=x와 두 직선의 교점은 (-1,-1), (-2,-2)이다.\n4. 이 여섯 점은 서로 다르고 (0,0)과도 다르다. 모든 직선 쌍을 이 경우들로 분류했으므로 서로 다른 교점은 모두 1+6=7개이다."
      },
      "en": {
        "prompt": "In the coordinate plane, consider the five lines x=0, y=0, y=x, y=2x+1, and y=2x+2. How many distinct points lie on at least two of the lines?",
        "hint": "Treat the three concurrent lines and the parallel pair separately.",
        "working": "1. The lines x=0, y=0, and y=x all meet at (0,0), giving one distinct point.\n2. The other two lines, y=2x+1 and y=2x+2, have the same slope and different intercepts, so they are parallel and do not meet each other.\n3. The remaining intersections are: with x=0, (0,1) and (0,2); with y=0, (-1/2,0) and (-1,0); with y=x, (-1,-1) and (-2,-2).\n4. These six points are distinct from one another and from (0,0). These cases account for every possible pair of lines, so there are 1+6=7 distinct intersection points."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，考虑五条直线 x=0、y=0、y=x、y=2x+1 和 y=2x+2。至少位于两条直线上的不同点共有多少个？",
        "hint": "把三线共点的情况和那一对平行线分开处理。",
        "working": "1. x=0、y=0、y=x 三条直线都经过 (0,0)，因此它们只贡献一个不同的交点。\n2. 另外两条直线 y=2x+1 和 y=2x+2 斜率相同、截距不同，所以互相平行，没有交点。\n3. 其余交点分情况为：与 x=0 的交点是 (0,1)、(0,2)；与 y=0 的交点是 (-1/2,0)、(-1,0)；与 y=x 的交点是 (-1,-1)、(-2,-2)。\n4. 这六个点彼此不同，也都不同于 (0,0)。以上情况涵盖了所有直线对，所以不同交点共有 1+6=7 个。"
      }
    }
  },
  {
    "number": 9,
    "answer": "50",
    "tags": [
      "recursion",
      "substitution",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "수열을 a₁=⅓로 시작하고, 모든 양의 정수 n에 대하여 aₙ₊₁ = aₙ ÷ (1+2aₙ)으로 정의한다. aₙ이 101의 역수 이하가 되는 가장 작은 양의 정수 n을 구하여라.",
        "hint": "aₙ의 역수를 새로운 수열로 두어 보자.",
        "working": "1. 모든 항은 양수이므로 bₙ을 aₙ의 역수로 놓을 수 있다.\n2. bₙ₊₁ = 1 ÷ aₙ₊₁ = (1+2aₙ) ÷ aₙ = bₙ+2이다.\n3. b₁=3이고 공차가 2이므로 bₙ=3+2(n-1)=2n+1이다. 따라서 aₙ은 2n+1의 역수이다.\n4. 양수의 역수를 비교하면 aₙ이 101의 역수 이하일 조건은 2n+1≥101, 즉 n≥50이다. 조건을 만족하는 가장 작은 양의 정수는 50이다."
      },
      "en": {
        "prompt": "Define a sequence by a₁=⅓ and, for every positive integer n, aₙ₊₁ = aₙ ÷ (1+2aₙ). Find the least positive integer n for which aₙ is no greater than the reciprocal of 101.",
        "hint": "Take the reciprocal of each term to form a new sequence.",
        "working": "1. Every term is positive, so define bₙ to be the reciprocal of aₙ.\n2. Then bₙ₊₁ = 1 ÷ aₙ₊₁ = (1+2aₙ) ÷ aₙ = bₙ+2.\n3. Since b₁=3, the bₙ form an arithmetic sequence with common difference 2: bₙ=3+2(n-1)=2n+1. Thus aₙ is the reciprocal of 2n+1.\n4. Comparing positive reciprocals, aₙ is no greater than the reciprocal of 101 exactly when 2n+1≥101, or n≥50. The least such positive integer is 50."
      },
      "zh-Hans": {
        "prompt": "定义数列：a₁=⅓，且对每个正整数 n，aₙ₊₁ = aₙ ÷ (1+2aₙ)。求使 aₙ 不大于 101 的倒数的最小正整数 n。",
        "hint": "把每一项的倒数作为一个新数列。",
        "working": "1. 每一项都为正数，因此可设 bₙ 为 aₙ 的倒数。\n2. 于是 bₙ₊₁ = 1 ÷ aₙ₊₁ = (1+2aₙ) ÷ aₙ = bₙ+2。\n3. 因为 b₁=3，bₙ 是公差为 2 的等差数列：bₙ=3+2(n-1)=2n+1。因此 aₙ 是 2n+1 的倒数。\n4. 比较正数的倒数可知，aₙ 不大于 101 的倒数，当且仅当 2n+1≥101，即 n≥50。最小的正整数 n 是 50。"
      }
    }
  },
  {
    "number": 10,
    "answer": "50",
    "tags": [
      "circle-area",
      "tangent-circles",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 10인 큰 원판 안에 서로 합동인 두 작은 원판이 있다. 각 작은 원판은 한 지름의 서로 반대쪽 끝점에서 큰 원에 내접하고, 두 작은 원은 서로 외접한다. 큰 원판에서 두 작은 원판을 제외한 부분의 넓이에서 π의 계수를 구하여라.",
        "hint": "작은 원의 중심은 지름 위에 놓인다.",
        "working": "1. 작은 원의 반지름을 r이라 하자. 내접점이 지름의 반대쪽 끝점이므로 각 작은 원의 중심은 큰 원의 중심에서 10-r만큼 떨어져 있다.\n2. 두 작은 원의 중심 사이 거리는 2(10-r)이다. 두 작은 원이 서로 외접하므로 이 거리는 2r과 같아, 2(10-r)=2r이다. 따라서 r=5이다.\n3. 큰 원판의 넓이는 100π이고, 각 작은 원판의 넓이는 25π이다. 두 작은 원판의 내부는 겹치지 않으므로 남은 넓이는 100π-2·25π=50π이다.\n4. 따라서 그 넓이에서 π의 계수는 50이다."
      },
      "en": {
        "prompt": "A disk of radius 10 contains two congruent smaller disks. Each smaller disk is internally tangent to the large circle at one of the opposite endpoints of a diameter, and the two smaller circles are externally tangent to each other. Find the coefficient of π in the area inside the large disk but outside both smaller disks.",
        "hint": "The centers of the smaller circles lie on the diameter.",
        "working": "1. Let r be the radius of each smaller circle. Since its tangency point is an endpoint of the diameter, its center is 10-r units from the large circle's center.\n2. The distance between the smaller centers is 2(10-r). Their external tangency makes this distance 2r, so 2(10-r)=2r and r=5.\n3. The large disk has area 100π, and each smaller disk has area 25π. Their interiors do not overlap, so the area left is 100π-2·25π=50π.\n4. The coefficient of π is 50."
      },
      "zh-Hans": {
        "prompt": "一个半径为 10 的大圆盘内有两个全等的小圆盘。每个小圆盘都在一条直径的两个相对端点之一与大圆内切，两个小圆彼此外切。求大圆盘中不属于任一小圆盘的部分的面积里，π 的系数。",
        "hint": "两个小圆的圆心都在这条直径上。",
        "working": "1. 设每个小圆的半径为 r。内切点是直径的一个端点，所以每个小圆的圆心到大圆圆心的距离为 10-r。\n2. 两个小圆圆心之间的距离是 2(10-r)。它们彼此外切，因此圆心距也等于 2r。由 2(10-r)=2r，得 r=5。\n3. 大圆盘面积为 100π，每个小圆盘面积为 25π。两个小圆盘的内部不重叠，所以剩余面积为 100π-2·25π=50π。\n4. 因此，π 的系数是 50。"
      }
    }
  },
  {
    "number": 11,
    "answer": "18",
    "tags": [
      "number-base",
      "repeating-decimal",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "정수 b가 4≤b≤9를 만족한다. 숫자 b−2와 3을 이 순서대로 반복마디로 하는 10진 순환소수는 1을 b−2로 나눈 값과 같다. 밑 b에서 숫자 b−2와 3으로 이루어진 두 자리 수의 10진법 값은 얼마인가?",
        "hint": "두 자리 반복마디의 값은 그 마디를 나타내는 두 자리 정수를 99로 나눈 값이다.",
        "working": "1. 반복마디를 나타내는 10진 정수를 D라 하면 D=10(b−2)+3=10b−17이다. 순환소수의 값은 D÷99이므로 (10b−17)÷99=1÷(b−2)이다.\n2. 양변을 정리하면 (10b−17)(b−2)=99, 즉 10b²−37b−65=0이고, 이를 인수분해하면 (b−5)(10b+13)=0이다.\n3. 4≤b≤9인 정수 조건을 만족하는 해는 b=5뿐이다.\n4. 밑 5에서 두 자리 수 33의 10진법 값은 3×5+3=18이다."
      },
      "en": {
        "prompt": "Let b be an integer with 4≤b≤9. The base-ten repeating decimal whose repeating block consists, in order, of the digits b−2 and 3 equals 1 divided by b−2. What is the base-ten value of the two-digit base-b numeral whose digits are b−2 and 3, in that order?",
        "hint": "A two-digit repeating block with value D gives a repeating decimal equal to D divided by 99.",
        "working": "1. The block has base-ten value D=10(b−2)+3=10b−17, so the repeating decimal equals D÷99. Thus (10b−17)÷99=1÷(b−2).\n2. Cross-multiplying gives (10b−17)(b−2)=99, or 10b²−37b−65=0. Factoring gives (b−5)(10b+13)=0.\n3. The only integer solution with 4≤b≤9 is b=5.\n4. The base-ten value of the base-5 numeral 33 is 3×5+3=18."
      },
      "zh-Hans": {
        "prompt": "设整数 b 满足 4≤b≤9。以数字 b−2、3（依此顺序）为循环节的十进制循环小数，等于 1 除以 b−2。求在 b 进制中由数字 b−2、3（依此顺序）组成的两位数的十进制值。",
        "hint": "两位循环节对应的循环小数，等于该循环节表示的整数除以 99。",
        "working": "1. 循环节表示的十进制整数为 D=10(b−2)+3=10b−17，因此循环小数的值是 D÷99。于是 (10b−17)÷99=1÷(b−2)。\n2. 交叉相乘得 (10b−17)(b−2)=99，即 10b²−37b−65=0。因式分解得 (b−5)(10b+13)=0。\n3. 满足 4≤b≤9 的整数解只有 b=5。\n4. 五进制数 33 的十进制值为 3×5+3=18。"
      }
    }
  },
  {
    "number": 12,
    "answer": "12",
    "tags": [
      "logarithm",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "양의 실수 x, y가 log₂(x)+log₂(y)=5, log₄(x)−log₈(y)=⅚을 만족한다. x+y의 값을 구하여라.",
        "hint": "두 식의 로그를 모두 밑 2인 로그로 나타내어라.",
        "working": "1. u=log₂(x), v=log₂(y)라 두면 log₄(x)=u÷2, log₈(y)=v÷3이다.\n2. 따라서 u+v=5, u÷2−v÷3=⅚이다. 두 번째 식에 6을 곱하면 3u−2v=5이다.\n3. u+v=5에서 v=5−u이므로 3u−2(5−u)=5, 따라서 u=3, v=2이다.\n4. 그러므로 x=2³=8, y=2²=4이고 x+y=12이다."
      },
      "en": {
        "prompt": "Positive real numbers x and y satisfy log₂(x)+log₂(y)=5 and log₄(x)−log₈(y)=⅚. Find x+y.",
        "hint": "Rewrite both equations using logarithms with base 2.",
        "working": "1. Let u=log₂(x) and v=log₂(y). Then log₄(x)=u÷2 and log₈(y)=v÷3.\n2. The system becomes u+v=5 and u÷2−v÷3=⅚. Multiplying the second equation by 6 gives 3u−2v=5.\n3. Since v=5−u, we get 3u−2(5−u)=5, so u=3 and v=2.\n4. Hence x=2³=8 and y=2²=4, giving x+y=12."
      },
      "zh-Hans": {
        "prompt": "正实数 x、y 满足 log₂(x)+log₂(y)=5，且 log₄(x)−log₈(y)=⅚。求 x+y。",
        "hint": "把两个方程中的对数都改写成以 2 为底的对数。",
        "working": "1. 设 u=log₂(x)，v=log₂(y)，则 log₄(x)=u÷2，log₈(y)=v÷3。\n2. 方程组变为 u+v=5，u÷2−v÷3=⅚。第二个方程两边乘以 6，得 3u−2v=5。\n3. 由 v=5−u，得 3u−2(5−u)=5，因此 u=3，v=2。\n4. 所以 x=2³=8，y=2²=4，x+y=12。"
      }
    }
  },
  {
    "number": 13,
    "answer": "7",
    "tags": [
      "graph-theory",
      "divisibility",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "정점이 2부터 16까지의 정수인 무방향 그래프를 생각하자. 서로 다른 두 정점은 작은 수가 큰 수를 나눌 때, 그리고 그때에만 변으로 연결한다. 세 정점 사이의 세 변이 모두 있는 삼각형은 몇 개 있는가?",
        "hint": "삼각형의 정점을 a<b<c 순으로 놓고 가운데 정점 b를 기준으로 세어라.",
        "working": "1. 삼각형의 정점을 a<b<c라 하면 a가 b를 나누고 b가 c를 나눈다. 이 두 조건이면 a가 c도 나누므로, 삼각형은 이런 나눗셈 사슬과 정확히 대응한다.\n2. 가운데 수 b는 2 이상의 진약수를 가져야 하고 16 이하의 더 큰 배수도 가져야 한다. b≥9이면 더 큰 배수는 최소 2b>16이므로 불가능하다. 2부터 8까지 확인하면 진약수가 2 이상인 수는 4, 6, 8뿐이다.\n3. b=4일 때 a∈{2}, c∈{8,12,16}이므로 3개이다. b=6일 때 a∈{2,3}, c∈{12}이므로 2개이다. b=8일 때 a∈{2,4}, c∈{16}이므로 2개이다.\n4. 각 삼각형은 가운데 정점이 하나로 정해져 한 번씩만 세어지므로 전체 개수는 3+2+2=7이다."
      },
      "en": {
        "prompt": "Consider an undirected graph whose vertices are the integers from 2 through 16. Two distinct vertices are joined by an edge exactly when the smaller number divides the larger. How many triangles, meaning sets of three vertices with all three edges present, are in the graph?",
        "hint": "Sort a triangle as a<b<c and count by its middle vertex b.",
        "working": "1. For a triangle with vertices a<b<c, a must divide b and b must divide c. These two conditions also imply that a divides c, so triangles correspond exactly to such divisibility chains.\n2. The middle number b must have a proper divisor at least 2 and a larger multiple no greater than 16. If b≥9, its next multiple is at least 2b>16, so this is impossible. Among 2 through 8, only 4, 6, and 8 have a proper divisor at least 2.\n3. For b=4, a∈{2} and c∈{8,12,16}, giving 3 triangles. For b=6, a∈{2,3} and c∈{12}, giving 2. For b=8, a∈{2,4} and c∈{16}, giving 2.\n4. Each triangle has exactly one middle vertex, so the total is 3+2+2=7."
      },
      "zh-Hans": {
        "prompt": "考虑一个无向图，其顶点是从 2 到 16 的整数。两个不同顶点相连，当且仅当较小的数能整除较大的数。图中有多少个三角形？这里三角形指三个顶点之间的三条边都存在。",
        "hint": "把三角形的三个顶点按 a<b<c 排列，并按中间顶点 b 分类计数。",
        "working": "1. 若三角形的顶点为 a<b<c，则 a 必须整除 b，且 b 必须整除 c。这两个条件也保证 a 整除 c，因此三角形恰好对应这样的整除链。\n2. 中间数 b 必须有一个至少为 2 的真因数，并且有一个不超过 16 的更大倍数。若 b≥9，下一个更大倍数至少是 2b>16，不可能。检查 2 到 8，只有 4、6、8 有至少为 2 的真因数。\n3. b=4 时，a∈{2}，c∈{8,12,16}，有 3 个。b=6 时，a∈{2,3}，c∈{12}，有 2 个。b=8 时，a∈{2,4}，c∈{16}，有 2 个。\n4. 每个三角形只有一个中间顶点，所以总数为 3+2+2=7。"
      }
    }
  },
  {
    "number": 14,
    "answer": "11",
    "tags": [
      "complex-number",
      "polynomial",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "P(z)=z³−(2+i)z²+(5+2i)z−5i라 하자. α, β, γ가 P의 세 복소수 근(중복도 포함)일 때, |α|²+|β|²+|γ|²의 값을 구하여라.",
        "hint": "먼저 P(i)를 계산한 뒤 나머지 이차식에 비에타 정리를 적용하여라.",
        "working": "1. P(i)=0이고 다항식 나눗셈을 하면 P(z)=(z−i)(z²−2z+5)이다.\n2. 이차식의 두 근을 r, s라 하자. 비에타 정리에 따라 r+s=2, rs=5이다. 판별식은 2²−4·5=−16<0이고 계수는 실수이므로 r과 s는 켤레복소수이다.\n3. 따라서 rs=r·켤레 r=|r|²=5이며 |s|²도 5이다.\n4. 나머지 근 i의 절댓값 제곱은 |i|²=1이므로 구하는 합은 5+5+1=11이다."
      },
      "en": {
        "prompt": "Let P(z)=z³−(2+i)z²+(5+2i)z−5i. If α, β, and γ are its three complex zeros, counted with multiplicity, find |α|²+|β|²+|γ|².",
        "hint": "Evaluate P(i), then apply Vieta’s formulas to the remaining quadratic.",
        "working": "1. P(i)=0, and polynomial division gives P(z)=(z−i)(z²−2z+5).\n2. Let r and s be the zeros of the quadratic. By Vieta’s formulas, r+s=2 and rs=5. Its discriminant is 2²−4·5=−16<0, so its real-coefficient roots are complex conjugates.\n3. Thus rs=r·conjugate(r)=|r|²=5, and |s|² is also 5.\n4. The remaining zero is i, with |i|²=1. The requested sum is 5+5+1=11."
      },
      "zh-Hans": {
        "prompt": "设 P(z)=z³−(2+i)z²+(5+2i)z−5i。若 α、β、γ 是 P 的三个复根（按重数计），求 |α|²+|β|²+|γ|²。",
        "hint": "先计算 P(i)，再对剩下的二次式使用韦达定理。",
        "working": "1. P(i)=0，作多项式除法得 P(z)=(z−i)(z²−2z+5)。\n2. 设二次式的两个根为 r、s。由韦达定理，r+s=2，rs=5。它的判别式为 2²−4·5=−16<0；由于系数为实数，两个根互为共轭复数。\n3. 因此 rs=r·共轭 r=|r|²=5，且 |s|² 也等于 5。\n4. 另一个根是 i，|i|²=1。所求和为 5+5+1=11。"
      }
    }
  },
  {
    "number": 15,
    "answer": "3",
    "tags": [
      "logarithm",
      "diophantine-equation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "log₂(x)+log₂(y)=log₂(x+y)+1을 만족하는 순서 있는 양의 정수쌍 (x,y)은 몇 개인가?",
        "hint": "먼저 로그를 합친 뒤 얻는 정수 방정식을 인수분해하여라.",
        "working": "1. x,y가 양의 정수이므로 로그 법칙에 따라 log₂(xy)=log₂(2(x+y))이고, 따라서 xy=2(x+y)이다.\n2. 정리하면 (x−2)(y−2)=4이다.\n3. 곱이 양수이므로 두 인수는 같은 부호이다. 둘 다 음수라면 양의 정수 x,y는 모두 1이어야 하고 곱은 1이 되어 모순이므로 두 인수는 모두 양수이다.\n4. 4의 양의 순서쌍 인수분해는 (1,4), (2,2), (4,1)뿐이다. 이에 대응하는 (x,y)는 (3,6), (4,4), (6,3)이며 모두 원래 식을 만족하므로 개수는 3이다."
      },
      "en": {
        "prompt": "How many ordered pairs of positive integers (x,y) satisfy log₂(x)+log₂(y)=log₂(x+y)+1?",
        "hint": "Combine the logarithms first, then factor the resulting integer equation.",
        "working": "1. Since x and y are positive, the logarithm rules give log₂(xy)=log₂(2(x+y)), so xy=2(x+y).\n2. Rearranging gives (x−2)(y−2)=4.\n3. The product is positive, so the two factors have the same sign. They cannot both be negative: positive integers x and y below 2 would both equal 1, giving a product of 1, not 4. Thus both factors are positive.\n4. The positive ordered factor pairs of 4 are (1,4), (2,2), and (4,1). They give (x,y)=(3,6), (4,4), and (6,3), all of which satisfy the original equation. The count is 3."
      },
      "zh-Hans": {
        "prompt": "满足 log₂(x)+log₂(y)=log₂(x+y)+1 的正整数有序数对 (x,y) 有多少个？",
        "hint": "先合并对数，再把得到的整数方程因式分解。",
        "working": "1. 因为 x、y 是正整数，由对数运算法则可得 log₂(xy)=log₂(2(x+y))，所以 xy=2(x+y)。\n2. 整理得 (x−2)(y−2)=4。\n3. 两个因数的乘积为正，所以它们同号。若二者都为负数，则正整数 x、y 都只能是 1，因数乘积为 1 而不是 4，矛盾。因此两个因数都为正数。\n4. 4 的正整数有序因数对只有 (1,4)、(2,2)、(4,1)，对应 (x,y)=(3,6)、(4,4)、(6,3)，且它们都满足原方程。因此共有 3 个数对。"
      }
    }
  },
  {
    "number": 16,
    "answer": "25/126",
    "tags": [
      "parity",
      "basic-probability",
      "permutations"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 10까지의 수를 모두 한 번씩 나열한 순열 중 하나를 균등한 확률로 고른다. 순열에서 앞 항이 뒤 항보다 큰 두 항의 쌍을 역전이라 할 때, 역전의 개수가 짝수이고 홀수 번째 위치에 놓인 짝수가 정확히 두 개인 순열을 고를 확률을 구하여라.",
        "hint": "먼저 짝수들이 놓일 위치 패턴을 세고, 각 패턴 안에서 두 짝수를 맞바꾸어 순열의 짝홀성을 짝지어라.",
        "working": "1. 홀수 번째 위치 다섯 곳 중 짝수가 놓일 두 곳을 고르고, 짝수 번째 위치 다섯 곳 중 나머지 짝수 세 개가 놓일 세 곳을 고르는 위치 패턴은 C(5,2)·C(5,3)=100가지이다. 가능한 전체 위치 패턴은 C(10,5)=252가지이며, 각 패턴마다 수를 배치하는 방법 수가 같으므로 이 조건의 확률은 100/252=25/63이다.\n2. 각 패턴에서 홀수 번째 위치에 놓인 두 짝수의 자리를 맞바꾸면 그 패턴은 유지되고 순열의 짝홀성은 바뀐다. 두 항을 맞바꾸는 것은 역전 수의 홀짝성을 바꾸므로, 각 패턴에서 정확히 절반의 순열만 역전 수가 짝수이다.\n3. 따라서 구하는 확률은 (25/63)·(1/2)=25/126이다."
      },
      "en": {
        "prompt": "Choose uniformly at random from all permutations of 1 through 10. An inversion is a pair of entries in which the earlier entry is larger than the later one. Find the probability that the permutation has an even number of inversions and exactly two even numbers occupy odd-numbered positions.",
        "hint": "First count the position patterns for the even numbers; within each pattern, pair permutations by swapping the two even entries in odd-numbered positions.",
        "working": "1. Choose two of the five odd-numbered positions for even entries, then three of the five even-numbered positions for the remaining even entries. This gives C(5,2)·C(5,3)=100 patterns, out of C(10,5)=252 possible patterns. Each pattern admits the same number of label arrangements, so its probability is 100/252=25/63.\n2. In any such pattern, swapping the two even entries in odd-numbered positions preserves the pattern and changes the permutation's parity. A transposition changes inversion parity, so exactly half the permutations in each pattern have an even number of inversions.\n3. The required probability is therefore (25/63)·(1/2)=25/126."
      },
      "zh-Hans": {
        "prompt": "从 1 到 10 的所有排列中等概率选取一个。若一对数中靠前的数大于靠后的数，就称它为一个逆序。求所选排列的逆序数为偶数，且恰有两个偶数位于编号为奇数的位置的概率。",
        "hint": "先计算偶数所占位置的模式数，再在每种模式中交换奇数编号位置上的两个偶数来配对排列。",
        "working": "1. 从五个奇数编号的位置中选两个放偶数，再从五个偶数编号的位置中选三个放其余偶数，共有 C(5,2)·C(5,3)=100 种位置模式。所有 C(10,5)=252 种模式的排列数相同，因此满足位置条件的概率为 100/252=25/63。\n2. 对每种模式，交换位于奇数编号位置上的两个偶数，位置模式不变，但排列的奇偶性改变。交换两个项会改变逆序数的奇偶性，所以每种模式中恰有一半排列的逆序数为偶数。\n3. 所求概率为 (25/63)·(1/2)=25/126。"
      }
    }
  },
  {
    "number": 17,
    "answer": "3590",
    "tags": [
      "newtons-sums",
      "polynomial",
      "recursion"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 x³−2x²−3x+1의 세 복소근을 중복도를 포함하여 α, β, γ라 하자. (α+1)⁶+(β+1)⁶+(γ+1)⁶의 값을 구하여라.",
        "hint": "근의 방정식에서 뉴턴 합의 점화식을 만든 뒤, 이항정리를 적용하여라.",
        "working": "1. pₖ=αᵏ+βᵏ+γᵏ라 두자. 근과 계수의 관계로 p₁=2, αβ+βγ+γα=−3이므로 p₂=p₁²−2(αβ+βγ+γα)=10이며, p₀=3이다.\n2. 각 근 t는 t³=2t²+3t−1을 만족한다. 양변에 tᵏ⁻³을 곱해 세 근에 대해 더하면 k≥3일 때 pₖ=2pₖ₋₁+3pₖ₋₂−pₖ₋₃이다. 따라서 p₃=23이다.\n3. 이 점화식으로 p₄=74, p₅=207, p₆=613을 얻는다.\n4. 이항정리에 의해 구하는 값은 p₆+6p₅+15p₄+20p₃+15p₂+6p₁+p₀=3590이다."
      },
      "en": {
        "prompt": "Let α, β, and γ be the three complex roots of x³−2x²−3x+1, counted with multiplicity. Find (α+1)⁶+(β+1)⁶+(γ+1)⁶.",
        "hint": "Derive a recurrence for the Newton sums from the root equation, then use the binomial theorem.",
        "working": "1. Let pₖ=αᵏ+βᵏ+γᵏ. By Vieta's formulas, p₁=2 and αβ+βγ+γα=−3, so p₂=p₁²−2(αβ+βγ+γα)=10; also p₀=3.\n2. Each root t satisfies t³=2t²+3t−1. Multiply by tᵏ⁻³ and sum over the three roots to get pₖ=2pₖ₋₁+3pₖ₋₂−pₖ₋₃ for k≥3. In particular, p₃=23.\n3. The recurrence gives p₄=74, p₅=207, and p₆=613.\n4. By the binomial theorem, the requested sum is p₆+6p₅+15p₄+20p₃+15p₂+6p₁+p₀=3590."
      },
      "zh-Hans": {
        "prompt": "设多项式 x³−2x²−3x+1 的三个复根为 α、β、γ，按重数计。求 (α+1)⁶+(β+1)⁶+(γ+1)⁶。",
        "hint": "从根满足的方程推出牛顿和的递推式，再用二项式定理。",
        "working": "1. 设 pₖ=αᵏ+βᵏ+γᵏ。由韦达定理，p₁=2 且 αβ+βγ+γα=−3，因此 p₂=p₁²−2(αβ+βγ+γα)=10；另外 p₀=3。\n2. 每个根 t 都满足 t³=2t²+3t−1。两边乘以 tᵏ⁻³，再对三个根求和，得到 k≥3 时 pₖ=2pₖ₋₁+3pₖ₋₂−pₖ₋₃，特别是 p₃=23。\n3. 由递推式得到 p₄=74、p₅=207、p₆=613。\n4. 根据二项式定理，所求值为 p₆+6p₅+15p₄+20p₃+15p₂+6p₁+p₀=3590。"
      }
    }
  },
  {
    "number": 18,
    "answer": "20/3",
    "tags": [
      "sphere",
      "incircle-incenter-and-inradius",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "밑면의 반지름이 10이고 높이가 24인 직원뿔에 구 하나가 내접하여 밑면과 옆면에 모두 접한다. 이 구의 반지름을 구하여라.",
        "hint": "원뿔의 축을 지나는 단면을 보고, 그 단면 삼각형의 내접원 반지름을 구하여라.",
        "working": "1. 원뿔의 축을 지나는 단면은 밑변이 20이고 높이가 24인 이등변삼각형이다. 피타고라스 정리로 두 빗변의 길이는 √(10²+24²)=26이다.\n2. 이 단면에서 구의 단면은 삼각형의 내접원이다. 삼각형의 넓이는 (20·24)/2=240이고 반둘레는 (20+26+26)/2=36이다.\n3. 내접원의 반지름은 넓이를 반둘레로 나눈 값이므로 구의 반지름은 240/36=20/3이다."
      },
      "en": {
        "prompt": "A sphere is inscribed in a right circular cone with base radius 10 and height 24, tangent to both the base and the lateral surface. Find the sphere's radius.",
        "hint": "Take a cross-section through the cone's axis and find the inradius of the resulting triangle.",
        "working": "1. An axial cross-section of the cone is an isosceles triangle with base 20 and altitude 24. By the Pythagorean theorem, each of its equal sides has length √(10²+24²)=26.\n2. The sphere's cross-section in this plane is the triangle's incircle. The triangle has area (20·24)/2=240 and semiperimeter (20+26+26)/2=36.\n3. The inradius is the area divided by the semiperimeter, so the sphere's radius is 240/36=20/3."
      },
      "zh-Hans": {
        "prompt": "一个底面半径为 10、高为 24 的直圆锥内切有一个球；该球同时与底面和侧面相切。求球的半径。",
        "hint": "取经过圆锥轴的截面，求所得三角形的内切圆半径。",
        "working": "1. 圆锥的轴截面是底边长为 20、高为 24 的等腰三角形。由勾股定理，它的两条腰长为 √(10²+24²)=26。\n2. 球在此平面上的截面是该三角形的内切圆。三角形面积为 (20·24)/2=240，半周长为 (20+26+26)/2=36。\n3. 内切圆半径等于三角形面积除以半周长，因此球的半径为 240/36=20/3。"
      }
    }
  },
  {
    "number": 19,
    "answer": "5",
    "tags": [
      "law-of-sines",
      "ratio-and-proportion",
      "triangle-inequality"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 각 A, B, C의 맞은편 변의 길이가 각각 x²−6x+14, x+4, 12이다. sin A : sin B = 1 : 1일 때 x의 값을 구하여라.",
        "hint": "사인 법칙으로 변의 길이에 관한 방정식을 세운 다음, 나온 모든 후보를 엄격한 삼각형 부등식으로 확인하여라.",
        "working": "1. 사인 법칙에 의해 각 A, B의 맞은편 변의 비는 sin A : sin B와 같으므로 x²−6x+14=x+4이다.\n2. 정리하면 x²−7x+10=0, 즉 (x−2)(x−5)=0이다. 따라서 가능한 대수적 후보는 x=2와 x=5뿐이다.\n3. x=2이면 변의 길이는 6, 6, 12여서 6+6=12이고 엄격한 삼각형 부등식을 만족하지 않는다. x=5이면 변의 길이는 9, 9, 12이며 9+9=18>12, 9+12=21>9이므로 삼각형을 이룬다. 따라서 x=5이다."
      },
      "en": {
        "prompt": "In triangle ABC, the side lengths opposite angles A, B, and C are x²−6x+14, x+4, and 12, respectively. If sin A : sin B = 1 : 1, find x.",
        "hint": "Use the Law of Sines to form an equation in the side lengths, then test every candidate using the strict triangle inequalities.",
        "working": "1. By the Law of Sines, the ratio of the sides opposite A and B equals sin A : sin B, so x²−6x+14=x+4.\n2. This gives x²−7x+10=0, or (x−2)(x−5)=0. Thus the only algebraic candidates are x=2 and x=5.\n3. For x=2, the side lengths are 6, 6, and 12, and 6+6=12, so the strict triangle inequality fails. For x=5, they are 9, 9, and 12; 9+9=18>12 and 9+12=21>9, so they form a triangle. Therefore x=5."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中，角 A、B、C 的对边长分别为 x²−6x+14、x+4 和 12。若 sin A : sin B = 1 : 1，求 x。",
        "hint": "先用正弦定理建立边长方程，再用严格的三角形不等式检验所有候选值。",
        "working": "1. 由正弦定理，角 A、B 的对边之比等于 sin A : sin B，因此 x²−6x+14=x+4。\n2. 整理得 x²−7x+10=0，即 (x−2)(x−5)=0。所以代数候选只有 x=2 和 x=5。\n3. 若 x=2，三边为 6、6、12，且 6+6=12，不满足严格的三角形不等式。若 x=5，三边为 9、9、12；9+9=18>12，且 9+12=21>9，因此能构成三角形。故 x=5。"
      }
    }
  },
  {
    "number": 20,
    "answer": "3/5",
    "tags": [
      "geometric-probability",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형 R={(x,y): 0≤x≤10, 0≤y≤8}에서 넓이에 대해 균등하게 점 (x,y) 하나를 고른다. 점에서 R의 네 꼭짓점 중 적어도 하나까지의 맨해튼 거리가 5 이하이면 성공이다. 점 (x,y)와 꼭짓점 (a,b) 사이의 맨해튼 거리는 |x−a|+|y−b|로 정의한다. 성공할 확률을 구하여라.",
        "hint": "x=5와 y=4를 기준으로 직사각형을 나누고, 각 부분에서 가장 가까운 꼭짓점까지의 거리를 살펴라.",
        "working": "1. x=5, y=4로 직사각형을 5×4인 네 부분으로 나눈다. 각 부분에서 가장 가까운 꼭짓점까지의 거리를 u+v라 두면 0≤u≤5, 0≤v≤4이고, 성공 조건은 u+v≤5이다. 경계에서는 가장 가까운 꼭짓점이 여러 개일 수 있지만 경계의 넓이는 0이다.\n2. 0≤u≤1이면 모든 0≤v≤4가 조건을 만족하므로 넓이는 4이다. 1≤u≤5이면 0≤v≤5−u인 직각삼각형이므로 넓이는 (4·4)/2=8이다. 따라서 각 부분에서 성공 영역의 넓이는 4+8=12이다.\n3. 네 부분은 내부가 겹치지 않고 직사각형 전체를 덮으므로 성공 영역의 넓이는 4·12=48이다. 전체 넓이는 10·8=80이므로 성공 확률은 48/80=3/5이다."
      },
      "en": {
        "prompt": "A point (x,y) is chosen uniformly by area from the rectangle R={(x,y): 0≤x≤10, 0≤y≤8}. The point is a success if its Manhattan distance to at least one of the four corners of R is at most 5. Define the Manhattan distance between (x,y) and a corner (a,b) to be |x−a|+|y−b|. Find the probability of success.",
        "hint": "Partition the rectangle along x=5 and y=4, then measure the distance to the nearest corner in each part.",
        "working": "1. The lines x=5 and y=4 divide the rectangle into four 5-by-4 parts. In each part, let u and v be the distances from its nearest corner, so 0≤u≤5 and 0≤v≤4. The success condition there is u+v≤5. Along shared boundaries there may be ties for the nearest corner, but those boundaries have area zero.\n2. For 0≤u≤1, every v from 0 to 4 qualifies, giving area 4. For 1≤u≤5, the qualifying region has 0≤v≤5−u and is a right triangle with legs 4 and 4, so its area is (4·4)/2=8. Each part therefore contributes area 4+8=12.\n3. The four parts have disjoint interiors and cover the rectangle, so the successful area is 4·12=48. The total area is 10·8=80, giving probability 48/80=3/5."
      },
      "zh-Hans": {
        "prompt": "在矩形 R={(x,y): 0≤x≤10，0≤y≤8} 内按面积均匀随机选取一点 (x,y)。若该点到 R 的至少一个顶点的曼哈顿距离不超过 5，则称为成功。点 (x,y) 到顶点 (a,b) 的曼哈顿距离定义为 |x−a|+|y−b|。求成功的概率。",
        "hint": "沿 x=5 和 y=4 将矩形分成四部分，再分别计算点到最近顶点的距离。",
        "working": "1. 直线 x=5 和 y=4 将矩形分成四个 5×4 的部分。在每一部分中，设 u、v 分别为点到最近顶点的水平和竖直距离，则 0≤u≤5、0≤v≤4，成功条件为 u+v≤5。分界线上可能有多个最近顶点，但分界线面积为零。\n2. 当 0≤u≤1 时，所有 0≤v≤4 都符合条件，面积为 4。当 1≤u≤5 时，符合条件的区域满足 0≤v≤5−u，是两条直角边均为 4 的直角三角形，面积为 (4·4)/2=8。因此每一部分的成功区域面积为 4+8=12。\n3. 四部分的内部互不重叠，且覆盖整个矩形，所以成功区域面积为 4·12=48。矩形总面积为 10·8=80，故成功概率为 48/80=3/5。"
      }
    }
  },
  {
    "number": 21,
    "answer": "13",
    "tags": [
      "roots-of-unity",
      "complex-number",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "ζ가 13차 원시 단위근일 때, 복소수의 절댓값 |1 + ζ¹ + ζ⁴ + ζ⁹ + ζ¹⁶ + ζ²⁵ + ζ³⁶ + ζ⁴⁹ + ζ⁶⁴ + ζ⁸¹ + ζ¹⁰⁰ + ζ¹²¹ + ζ¹⁴⁴|의 제곱을 구하여라.",
        "hint": "절댓값의 제곱을 이중합으로 쓰고, 지수를 두 나머지의 곱으로 바꾸어 보아라.",
        "working": "1. S = Σₖ₌₀¹² ζ^(k²)라 두면, |S|² = Σₖ₌₀¹² Σₗ₌₀¹² ζ^(k²−l²)이다.\n2. u ≡ k−l, v ≡ k+l (mod 13)으로 두면 k²−l² ≡ uv (mod 13)이다. 2는 13을 법으로 역원이 있으므로 (k,l)에서 (u,v)로의 대응은 모든 나머지쌍을 한 번씩 돈다.\n3. 따라서 |S|² = Σᵤ₌₀¹² Σᵥ₌₀¹² ζ^(uv)이다. u=0일 때 안쪽 합은 13이고, u≠0일 때 v를 곱한 나머지가 모든 나머지를 한 번씩 돌므로 안쪽 합은 Σᵥ₌₀¹² ζᵛ = 0이다.\n4. 그러므로 |S|² = 13이다."
      },
      "en": {
        "prompt": "Let ζ be a primitive 13th root of unity. Find the square of the complex modulus |1 + ζ¹ + ζ⁴ + ζ⁹ + ζ¹⁶ + ζ²⁵ + ζ³⁶ + ζ⁴⁹ + ζ⁶⁴ + ζ⁸¹ + ζ¹⁰⁰ + ζ¹²¹ + ζ¹⁴⁴|.",
        "hint": "Write the squared modulus as a double sum, then express the exponent as a product of two residues.",
        "working": "1. Let S = Σₖ₌₀¹² ζ^(k²). Then |S|² = Σₖ₌₀¹² Σₗ₌₀¹² ζ^(k²−l²).\n2. Set u ≡ k−l and v ≡ k+l (mod 13). Then k²−l² ≡ uv (mod 13). Since 2 is invertible modulo 13, this change of variables runs through every pair of residues exactly once.\n3. Thus |S|² = Σᵤ₌₀¹² Σᵥ₌₀¹² ζ^(uv). For u=0 the inner sum is 13. For u≠0, multiplying v by u permutes all residues, so the inner sum is Σᵥ₌₀¹² ζᵛ = 0.\n4. Therefore |S|² = 13."
      },
      "zh-Hans": {
        "prompt": "设 ζ 是一个 13 次本原单位根。求复数的模 |1 + ζ¹ + ζ⁴ + ζ⁹ + ζ¹⁶ + ζ²⁵ + ζ³⁶ + ζ⁴⁹ + ζ⁶⁴ + ζ⁸¹ + ζ¹⁰⁰ + ζ¹²¹ + ζ¹⁴⁴| 的平方。",
        "hint": "把模的平方写成双重求和，再把指数改写成两个余数的乘积。",
        "working": "1. 令 S = Σₖ₌₀¹² ζ^(k²)，则 |S|² = Σₖ₌₀¹² Σₗ₌₀¹² ζ^(k²−l²)。\n2. 设 u ≡ k−l、v ≡ k+l（模 13），则 k²−l² ≡ uv（模 13）。由于 2 在模 13 下有逆元，这个变量替换恰好遍历每一对余数一次。\n3. 因此 |S|² = Σᵤ₌₀¹² Σᵥ₌₀¹² ζ^(uv)。当 u=0 时，内层和为 13；当 u≠0 时，v 乘以 u 会遍历所有余数一次，所以内层和为 Σᵥ₌₀¹² ζᵛ = 0。\n4. 所以 |S|² = 13。"
      }
    }
  },
  {
    "number": 22,
    "answer": "100/3",
    "tags": [
      "coordinate-geometry",
      "equilateral-triangle",
      "tangent-line"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 x² + y² = 25 위의 점 P=(3,4)에서 그은 접선을 ℓ이라 하자. 한 변이 ℓ 위에 있고, 그 변의 맞은편 꼭짓점이 원점 O=(0,0)인 정삼각형을 생각한다. 이 정삼각형의 한 변의 길이의 제곱을 구하여라.",
        "hint": "접선과 원점 사이의 거리가 정삼각형의 높이이다.",
        "working": "1. 원 x²+y²=25에서 P=(3,4)의 접선은 3x+4y=25이다.\n2. 원점에서 이 직선까지의 거리는 25/√(3²+4²)=5이다. 이는 정삼각형의 높이이다.\n3. 한 변의 길이를 s라 하면 높이는 밑변을 이등분하므로 5²=s²−(s/2)²=3s²/4이다.\n4. 따라서 s²=100/3이다."
      },
      "en": {
        "prompt": "In the coordinate plane, let ℓ be the tangent to the circle x² + y² = 25 at P=(3,4). An equilateral triangle has one side on ℓ and its opposite vertex at the origin O=(0,0). Find the square of its side length.",
        "hint": "The distance from the origin to the tangent line is the triangle’s altitude.",
        "working": "1. The tangent to x²+y²=25 at P=(3,4) is 3x+4y=25.\n2. The distance from the origin to this line is 25/√(3²+4²)=5. This is the altitude of the equilateral triangle.\n3. If the side length is s, the altitude bisects the base, so 5²=s²−(s/2)²=3s²/4.\n4. Hence s²=100/3."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，设 ℓ 是圆 x² + y² = 25 在点 P=(3,4) 处的切线。一个等边三角形的一边在 ℓ 上，且与这一边相对的顶点是原点 O=(0,0)。求这个等边三角形边长的平方。",
        "hint": "原点到切线的距离就是等边三角形的高。",
        "working": "1. 圆 x²+y²=25 在 P=(3,4) 处的切线是 3x+4y=25。\n2. 原点到这条直线的距离为 25/√(3²+4²)=5，这就是等边三角形的高。\n3. 设边长为 s。高平分底边，所以 5²=s²−(s/2)²=3s²/4。\n4. 因此 s²=100/3。"
      }
    }
  },
  {
    "number": 23,
    "answer": "10",
    "tags": [
      "custom-operation",
      "logarithm",
      "telescoping"
    ],
    "version": {
      "ko": {
        "prompt": "양수 a,b에 대하여 a ☆ b = log₂((a+b)/a)로 정의한다. Σₖ₌₁³¹ (k² ☆ (2k+1))의 값을 구하여라.",
        "hint": "각 로그의 진수를 인접한 두 제곱수의 비로 나타내어 보아라.",
        "working": "1. 정의에 따라 k² ☆ (2k+1) = log₂((k²+2k+1)/k²) = log₂(((k+1)/k)²)이다.\n2. 로그의 합을 곱으로 바꾸면 주어진 합은 log₂(∏ₖ₌₁³¹ ((k+1)/k)²)이다.\n3. 곱에서 연속된 분자와 분모가 약분되어 ∏ₖ₌₁³¹ ((k+1)/k)² = (32/1)² = 32²이다.\n4. 따라서 구하는 값은 log₂(32²)=10이다."
      },
      "en": {
        "prompt": "For positive numbers a and b, define a ☆ b = log₂((a+b)/a). Evaluate Σₖ₌₁³¹ (k² ☆ (2k+1)).",
        "hint": "Rewrite each logarithm’s argument as a ratio of consecutive squares.",
        "working": "1. By definition, k² ☆ (2k+1) = log₂((k²+2k+1)/k²) = log₂(((k+1)/k)²).\n2. Combining the logarithms turns the sum into log₂(∏ₖ₌₁³¹ ((k+1)/k)²).\n3. Consecutive numerator and denominator factors cancel, giving ∏ₖ₌₁³¹ ((k+1)/k)² = (32/1)² = 32².\n4. The requested value is log₂(32²)=10."
      },
      "zh-Hans": {
        "prompt": "对于正数 a、b，定义 a ☆ b = log₂((a+b)/a)。求 Σₖ₌₁³¹ (k² ☆ (2k+1))。",
        "hint": "把每个对数的真数改写成相邻两个平方数的比。",
        "working": "1. 根据定义，k² ☆ (2k+1) = log₂((k²+2k+1)/k²) = log₂(((k+1)/k)²)。\n2. 把对数相加合并后，原和为 log₂(∏ₖ₌₁³¹ ((k+1)/k)²)。\n3. 连续的分子和分母逐项约去，得到 ∏ₖ₌₁³¹ ((k+1)/k)² = (32/1)² = 32²。\n4. 所求值为 log₂(32²)=10。"
      }
    }
  },
  {
    "number": 24,
    "answer": "103",
    "tags": [
      "legendres-formula",
      "prime",
      "digits"
    ],
    "version": {
      "ko": {
        "prompt": "N의 5진법 표기가 (3142)₅이다. N!의 소인수분해에서 소수 5의 지수를 구하여라.",
        "hint": "르장드르 공식에 5진법 자릿수의 합으로 나타내는 식을 적용하여라.",
        "working": "1. N = 3·5³ + 1·5² + 4·5 + 2 = 422이고, 5진법 자릿수의 합은 3+1+4+2=10이다.\n2. 르장드르 공식에 따라 v₅(N!) = Σⱼ≥₁ ⌊N/5ʲ⌋이다. 일반적으로 N=Σᵢ dᵢ5ⁱ이면 이 합은 Σᵢ dᵢ(1+5+⋯+5ⁱ⁻¹)이다.\n3. 등비합을 계산하면 v₅(N!) = (N−Σᵢdᵢ)/(5−1)이 된다. 이는 5ʲ>N인 항의 바닥값이 모두 0이므로 유한합이다.\n4. 따라서 v₅(422!)=(422−10)/4=103이다."
      },
      "en": {
        "prompt": "The base-5 representation of N is (3142)₅. Find the exponent of the prime 5 in the prime factorization of N!.",
        "hint": "Use Legendre’s formula in its form involving the sum of the base-5 digits.",
        "working": "1. N = 3·5³ + 1·5² + 4·5 + 2 = 422, and its base-5 digit sum is 3+1+4+2=10.\n2. Legendre’s formula gives v₅(N!) = Σⱼ≥₁ ⌊N/5ʲ⌋. In general, if N=Σᵢ dᵢ5ⁱ, this sum is Σᵢ dᵢ(1+5+⋯+5ⁱ⁻¹).\n3. Evaluating the geometric sums gives v₅(N!) = (N−Σᵢdᵢ)/(5−1). The sum is finite because every floor term with 5ʲ>N is zero.\n4. Therefore v₅(422!)=(422−10)/4=103."
      },
      "zh-Hans": {
        "prompt": "N 的五进制表示为 (3142)₅。求 N! 的质因数分解中质数 5 的指数。",
        "hint": "使用勒让德公式，并把它改写成涉及五进制各位数字之和的形式。",
        "working": "1. N = 3·5³ + 1·5² + 4·5 + 2 = 422，五进制各位数字之和为 3+1+4+2=10。\n2. 根据勒让德公式，v₅(N!) = Σⱼ≥₁ ⌊N/5ʲ⌋。一般地，若 N=Σᵢ dᵢ5ⁱ，这个和可写成 Σᵢ dᵢ(1+5+⋯+5ⁱ⁻¹)。\n3. 计算等比和可得 v₅(N!) = (N−Σᵢdᵢ)/(5−1)。当 5ʲ>N 时，取整项为 0，因此这是有限和。\n4. 所以 v₅(422!)=(422−10)/4=103。"
      }
    }
  },
  {
    "number": 25,
    "answer": "8232/125",
    "tags": [
      "altitude",
      "recursion",
      "angle-chasing"
    ],
    "version": {
      "ko": {
        "prompt": "종이 모형 제작자가 두 직각변의 길이가 6과 8인 직각삼각형으로 시작한다. 매 단계마다 현재의 각 직각삼각형에서 직각 꼭짓점으로부터 빗변에 내린 높이를 긋고, 생기는 두 삼각형으로 그 삼각형을 대체한다. 세 단계를 마친 뒤 생긴 모든 삼각형의 둘레의 합을 구하여라.",
        "hint": "높이를 그어 생긴 두 삼각형은 각을 쫓아 원래 삼각형과 닮음임을 보여라.",
        "working": "1. 빗변의 길이가 c이고 두 직각변의 길이가 a,b인 직각삼각형에서 빗변에 높이를 내리면 두 직각삼각형이 생긴다. 각각 원래 삼각형과 예각 하나와 직각이 같으므로 닮음이다.\n2. 두 작은 삼각형의 빗변은 각각 a,b이므로 원래 삼각형에 대한 닮음비는 각각 a/c, b/c이다. 따라서 두 작은 삼각형 둘레의 합은 원래 둘레의 (a+b)/c배이다.\n3. 모든 후속 삼각형은 처음의 6-8-10 삼각형과 닮음이므로 매 단계 둘레의 합은 14/10=7/5배가 된다. 처음 둘레는 24이다.\n4. 세 단계 뒤 둘레의 합은 24·(7/5)³=8232/125이다."
      },
      "en": {
        "prompt": "A paper modeler starts with a right triangle whose legs have lengths 6 and 8. At each stage, in every current right triangle, an altitude is drawn from the right-angle vertex to the hypotenuse, and that triangle is replaced by the two triangles formed. Find the sum of the perimeters of all triangles after three stages.",
        "hint": "Use angle-chasing to show that each of the two triangles formed by the altitude is similar to the original.",
        "working": "1. In a right triangle with hypotenuse c and legs a and b, the altitude to the hypotenuse forms two right triangles. Each has a right angle and one acute angle in common with the original, so both are similar to it.\n2. The two smaller triangles have hypotenuses a and b, respectively, so their scale factors relative to the original are a/c and b/c. Their perimeters therefore sum to (a+b)/c times the original perimeter.\n3. Every later triangle is similar to the original 6-8-10 triangle, so the total perimeter is multiplied by (6+8)/10=7/5 at each stage. The initial perimeter is 24.\n4. After three stages, the sum of the perimeters is 24·(7/5)³=8232/125."
      },
      "zh-Hans": {
        "prompt": "一位纸模型制作者从一条直角边长分别为 6 和 8 的直角三角形开始。每一阶段，对每个当前的直角三角形，从直角顶点向斜边作高，并用由此形成的两个三角形替换原三角形。求经过三个阶段后所有三角形的周长总和。",
        "hint": "通过追角证明，高线形成的两个三角形都与原三角形相似。",
        "working": "1. 设一个直角三角形的斜边长为 c，两条直角边长为 a、b。向斜边作高会形成两个直角三角形；它们各自与原三角形有一个相同的锐角和一个直角，因此都与原三角形相似。\n2. 两个小三角形的斜边分别为 a、b，所以它们与原三角形的相似比依次为 a/c、b/c。两个小三角形的周长总和因此是原三角形周长的 (a+b)/c 倍。\n3. 后续的每个三角形都与最初的 6-8-10 三角形相似，所以每一阶段的周长总和都乘以 (6+8)/10=7/5。初始周长为 24。\n4. 三个阶段后，所有三角形的周长总和为 24·(7/5)³=8232/125。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2019 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
