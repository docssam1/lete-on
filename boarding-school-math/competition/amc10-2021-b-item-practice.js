(function(root){
  const previous=root.GFIELDAMCItemPractice;
  const items=[
  {
    "number": 1,
    "answer": "16",
    "tags": [
      "absolute-value",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "정수 n이 |n−3|+|n+4|<17을 만족해요. 이를 만족하는 정수 n은 모두 몇 개인가요?",
        "hint": "두 절댓값의 합을 n의 위치에 따라 나누어 보세요.",
        "working": "1. −4≤n≤3이면 두 절댓값의 합은 항상 7이에요. 이 구간의 정수는 8개예요.\n2. n<−4이면 합은 −2n−1이에요. −2n−1<17을 풀면 n>−9이므로, 이쪽에서 조건을 만족하는 정수는 −8부터 −5까지 4개예요.\n3. n>3이면 합은 2n+1이에요. 2n+1<17을 풀면 n<8이므로, 이쪽에서는 4부터 7까지 4개예요.\n4. 모두 8+4+4=16개예요. 확인하면 n=−9와 n=8에서는 합이 17이라 포함되지 않아요."
      },
      "en": {
        "prompt": "How many integers n satisfy |n−3|+|n+4|<17?",
        "hint": "Break the sum of absolute values into cases based on where n lies.",
        "working": "1. For −4≤n≤3, the sum of the absolute values is always 7. There are 8 integers in this interval.\n2. For n<−4, the sum is −2n−1. Solving −2n−1<17 gives n>−9, so the integers on this side are −8 through −5: 4 integers.\n3. For n>3, the sum is 2n+1. Solving 2n+1<17 gives n<8, so the integers on this side are 4 through 7: 4 integers.\n4. The total is 8+4+4=16. As a check, n=−9 and n=8 each give a sum of 17, so neither is included."
      },
      "zh-Hans": {
        "prompt": "满足 |n−3|+|n+4|<17 的整数 n 有多少个？",
        "hint": "根据 n 所在的位置，分情况处理两个绝对值。",
        "working": "1. 当 −4≤n≤3 时，两个绝对值之和恒为 7。这一段有 8 个整数。\n2. 当 n<−4 时，和为 −2n−1。解 −2n−1<17 得 n>−9，所以这一侧符合条件的整数是 −8 至 −5，共 4 个。\n3. 当 n>3 时，和为 2n+1。解 2n+1<17 得 n<8，所以这一侧符合条件的整数是 4 至 7，共 4 个。\n4. 总数是 8+4+4=16。检验边界，n=−9 和 n=8 时和都等于 17，因此不符合严格不等式。"
      }
    }
  },
  {
    "number": 2,
    "answer": "-10",
    "tags": [
      "radical",
      "absolute-value"
    ],
    "version": {
      "ko": {
        "prompt": "다음 식을 간단히 했을 때 √5의 계수는 얼마인가요? |√125−15|+|√45−7|−|√20−4|",
        "hint": "각 근호가 절댓값 안의 수와 비교해 어느 쪽에 있는지 먼저 판단하세요.",
        "working": "1. 125<225이므로 √125<15이고, 45<49이므로 √45<7이에요. 또 20>16이므로 √20>4예요.\n2. 따라서 식은 (15−√125)+(7−√45)−(√20−4)=26−(√125+√45+√20)이에요.\n3. √125=5√5, √45=3√5, √20=2√5이므로 식은 26−10√5예요.\n4. 부호를 확인하면 앞의 두 절댓값은 각각 15−√125, 7−√45이고 마지막 항은 전체가 빼기예요. 따라서 √5의 계수는 −10이에요."
      },
      "en": {
        "prompt": "What is the coefficient of √5 after simplifying |√125−15|+|√45−7|−|√20−4|?",
        "hint": "First determine which quantity is larger inside each absolute value.",
        "working": "1. Since 125<225, √125<15; since 45<49, √45<7; and since 20>16, √20>4.\n2. The expression is therefore (15−√125)+(7−√45)−(√20−4)=26−(√125+√45+√20).\n3. Rewrite the radicals as √125=5√5, √45=3√5, and √20=2√5. The expression becomes 26−10√5.\n4. Check the signs: the first two absolute values become 15−√125 and 7−√45, while the final absolute-value term is subtracted as a whole. The coefficient of √5 is −10."
      },
      "zh-Hans": {
        "prompt": "化简 |√125−15|+|√45−7|−|√20−4| 后，√5 的系数是多少？",
        "hint": "先判断每个绝对值中两个数的大小。",
        "working": "1. 因为 125<225，所以 √125<15；因为 45<49，所以 √45<7；又因为 20>16，所以 √20>4。\n2. 因此原式等于 (15−√125)+(7−√45)−(√20−4)=26−(√125+√45+√20)。\n3. 将根式改写为 √125=5√5、√45=3√5、√20=2√5，原式化为 26−10√5。\n4. 检查符号：前两个绝对值分别化为 15−√125 和 7−√45，最后一个绝对值项整体被减去。因此 √5 的系数是 −10。"
      }
    }
  },
  {
    "number": 3,
    "answer": "50",
    "tags": [
      "percentage",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "한 가게에서 두 종류의 물건 A와 B를 모두 90개 팔았어요. A는 할인 전 개당 $40에서 15% 할인하고, B는 할인 전 개당 $25에서 20% 할인했어요. 할인 후 매출이 $2,500이라면 A는 몇 개 팔았나요?",
        "hint": "A와 B의 판매 개수를 각각 변수로 두고, 할인 후 가격으로 매출 식을 세우세요.",
        "working": "1. A의 판매 개수를 a, B의 판매 개수를 b라 두면 a+b=90이에요.\n2. 할인 후 가격은 A가 40×0.85=34달러, B가 25×0.80=20달러예요. 따라서 34a+20b=2500이에요.\n3. 매출 식에서 20(a+b)=1800을 빼면 14a=700이므로 a=50이에요.\n4. 그러면 b=40이고, 50×34+40×20=2500, 50+40=90이에요. 조건을 모두 만족하므로 A는 50개 팔았어요."
      },
      "en": {
        "prompt": "A shop sells 90 items of two types, A and B. Each type A item costs $40 before a 15% discount, and each type B item costs $25 before a 20% discount. If the total revenue after the discounts is $2,500, how many type A items were sold?",
        "hint": "Let the numbers sold of types A and B be variables, then use the discounted prices to form a revenue equation.",
        "working": "1. Let a and b be the numbers of type A and type B items sold. Then a+b=90.\n2. After the discounts, the prices are $40×0.85=$34 for A and $25×0.80=$20 for B. Thus 34a+20b=2500.\n3. Subtract 20(a+b)=1800 from the revenue equation to get 14a=700, so a=50.\n4. Then b=40. Check: 50×34+40×20=2500 and 50+40=90. Both conditions hold, so 50 type A items were sold."
      },
      "zh-Hans": {
        "prompt": "一家商店售出 A、B 两种商品共 90 件。A 每件原价 $40，降价 15%；B 每件原价 $25，降价 20%。折扣后总收入是 $2,500。A 售出了多少件？",
        "hint": "分别设 A、B 的售出数量为未知数，再用折后价格列出收入等式。",
        "working": "1. 设售出的 A、B 商品数量分别为 a、b，则 a+b=90。\n2. 折后 A 的单价是 $40×0.85=$34，B 的单价是 $25×0.80=$20。因此 34a+20b=2500。\n3. 从收入等式中减去 20(a+b)=1800，得到 14a=700，所以 a=50。\n4. 此时 b=40。检验：50×34+40×20=2500，且 50+40=90。两个条件都成立，所以 A 售出了 50 件。"
      }
    }
  },
  {
    "number": 4,
    "answer": "49",
    "tags": [
      "counting-pairs"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 30까지의 서로 다른 두 정수 a,b를 고르고 a<b로 둘게요. a+b가 5의 배수이고 ab가 3의 배수인 순서 없는 쌍 {a,b}는 몇 개인가요?",
        "hint": "먼저 합이 5의 배수인 쌍을 나머지별로 세고, 곱이 3의 배수가 아닌 쌍을 빼세요.",
        "working": "1. 5로 나눈 나머지가 (0,0), (1,4), (2,3)인 쌍만 합이 5의 배수예요. 각 나머지 종류에는 6개의 정수가 있어요. 따라서 곱 조건을 보기 전에는 15+36+36=87쌍이에요.\n2. 곱이 3의 배수가 아니려면 두 수 모두 3의 배수가 아니어야 해요. 각 나머지 종류에는 3의 배수가 아닌 정수가 4개씩 있어요.\n3. 조건에 맞지 않는 쌍은 (0,0) 종류에서 6쌍, (1,4)와 (2,3) 종류에서 각각 16쌍이에요. 모두 6+16+16=38쌍이에요.\n4. 조건을 만족하는 쌍은 87−38=49쌍이에요. 다시 세어 보면 나머지 종류별로 15−6=9쌍, 36−16=20쌍, 36−16=20쌍이므로 9+20+20=49로 확인돼요."
      },
      "en": {
        "prompt": "How many unordered pairs of distinct integers {a,b} with 1≤a<b≤30 have a+b divisible by 5 and ab divisible by 3?",
        "hint": "Count the pairs whose sum is divisible by 5 by remainders, then subtract those whose product is not divisible by 3.",
        "working": "1. For the sum to be divisible by 5, the remainders upon division by 5 must be (0,0), (1,4), or (2,3). Each remainder class has 6 integers, giving 15+36+36=87 pairs before applying the product condition.\n2. A product is not divisible by 3 only when neither number is divisible by 3. Each remainder class has 4 integers that are not divisible by 3.\n3. The pairs to exclude number 6 in the (0,0) class and 16 in each of the (1,4) and (2,3) classes. That is 6+16+16=38 pairs.\n4. The desired count is 87−38=49. Check by class: 15−6=9, 36−16=20, and 36−16=20, for a total of 9+20+20=49."
      },
      "zh-Hans": {
        "prompt": "从 1 到 30 中选两个不同的整数 a、b，并令 a<b。满足 a+b 是 5 的倍数且 ab 是 3 的倍数的无序数对 {a,b} 有多少个？",
        "hint": "先按除以 5 的余数统计和为 5 的倍数的数对，再减去乘积不是 3 的倍数的数对。",
        "working": "1. 若 a+b 是 5 的倍数，两数除以 5 的余数只能是 (0,0)、(1,4) 或 (2,3)。每个余数类别有 6 个整数，所以暂不考虑乘积条件时共有 15+36+36=87 对。\n2. 乘积不是 3 的倍数，当且仅当两个数都不是 3 的倍数。每个余数类别中有 4 个不是 3 的倍数的整数。\n3. 需要排除的数对中，(0,0) 类有 6 对，(1,4) 和 (2,3) 类各有 16 对，共 6+16+16=38 对。\n4. 符合条件的数对有 87−38=49 对。按类别复核：15−6=9，36−16=20，36−16=20；总数 9+20+20=49。"
      }
    }
  },
  {
    "number": 5,
    "answer": "30",
    "tags": [
      "factor",
      "ages"
    ],
    "version": {
      "ko": {
        "prompt": "두 사람의 현재 나이는 정수이고, 두 나이의 곱은 360이에요. 6년 뒤에는 나이가 많은 사람이 나이가 적은 사람의 두 배가 된대요. 나이가 많은 사람의 현재 나이는 몇 살인가요?",
        "hint": "어린 사람의 현재 나이를 x로 두고, 나이 사이의 관계를 식으로 나타내 보세요.",
        "working": "1. 나이가 적은 사람의 현재 나이를 x, 많은 사람의 현재 나이를 y라 둘게요.\n2. 6년 뒤의 관계는 y+6=2(x+6)이므로 y=2x+6이에요.\n3. 두 나이의 곱이 360이므로 x(2x+6)=360, 즉 x²+3x−180=0이에요. 인수분해하면 (x+15)(x−12)=0이고, 나이는 양수이므로 x=12예요. 따라서 y=30이에요.\n4. 확인하면 현재 나이의 곱은 12×30=360이고, 6년 뒤 나이는 18살과 36살이라 큰 나이가 작은 나이의 두 배예요. 답은 30살이에요."
      },
      "en": {
        "prompt": "Two people have whole-number ages whose product is 360. In six years, the older person will be twice as old as the younger person. How old is the older person now?",
        "hint": "Let x be the younger person's current age and write an equation for the relationship between their ages.",
        "working": "1. Let x be the younger person's current age and y the older person's current age.\n2. The relationship in six years is y+6=2(x+6), so y=2x+6.\n3. Their age product is 360, so x(2x+6)=360, or x²+3x−180=0. Factoring gives (x+15)(x−12)=0. Since ages are positive, x=12, and thus y=30.\n4. Check: 12×30=360, and in six years their ages will be 18 and 36, with 36 twice 18. The older person is now 30."
      },
      "zh-Hans": {
        "prompt": "两个人现在的年龄都是整数，年龄乘积为 360。六年后，年长者的年龄将是年幼者的两倍。年长者现在多少岁？",
        "hint": "设年幼者现在的年龄为 x，再列出两人年龄之间的关系。",
        "working": "1. 设年幼者现在的年龄为 x，年长者现在的年龄为 y。\n2. 六年后的关系是 y+6=2(x+6)，所以 y=2x+6。\n3. 两人的年龄乘积为 360，因此 x(2x+6)=360，也就是 x²+3x−180=0。因式分解得 (x+15)(x−12)=0。年龄为正数，所以 x=12，进而 y=30。\n4. 检验：12×30=360；六年后两人的年龄分别是 18 岁和 36 岁，36 正好是 18 的两倍。因此年长者现在 30 岁。"
      }
    }
  },
  {
    "number": 6,
    "answer": "12",
    "tags": [
      "mean",
      "ratio-and-proportion"
    ],
    "version": {
      "ko": {
        "prompt": "네 개의 소포 무게의 평균은 15kg이다. 넷째 소포의 무게는 24kg이고, 첫째·둘째·셋째 소포의 무게 비는 2:3:4이다. 둘째 소포의 무게는 몇 kg인가?",
        "hint": "평균으로 네 소포의 전체 무게를 구한 뒤, 비로 나누어 보세요.",
        "working": "1. 네 소포의 전체 무게는 15×4=60kg입니다.\n2. 첫째부터 셋째까지의 무게 합은 60−24=36kg입니다.\n3. 비의 단위 수는 2+3+4=9이므로, 한 단위는 36kg을 9등분한 4kg입니다.\n4. 둘째 소포는 3단위이므로 3×4=12kg입니다. 확인하면 무게는 8kg, 12kg, 16kg, 24kg이고 평균은 15kg입니다."
      },
      "en": {
        "prompt": "The mean mass of four parcels is 15 kg. The fourth parcel has a mass of 24 kg, and the masses of the first three parcels are in the ratio 2:3:4. What is the mass of the second parcel, in kilograms?",
        "hint": "Find the total mass from the mean, then use the ratio to divide the first three parcels' total.",
        "working": "1. The total mass is 4×15=60 kg.\n2. The first three parcels have a total mass of 60−24=36 kg.\n3. The ratio has 2+3+4=9 equal units, so each unit weighs 36 kg split equally into 9 parts, or 4 kg.\n4. The second parcel weighs 3×4=12 kg. Check: the masses are 8 kg, 12 kg, 16 kg, and 24 kg, whose mean is 15 kg."
      },
      "zh-Hans": {
        "prompt": "四个包裹的平均重量是15千克。第四个包裹重24千克，前三个包裹的重量之比是2:3:4。第二个包裹重多少千克？",
        "hint": "先根据平均数求出四个包裹的总重量，再用比来分配前三个包裹的总重量。",
        "working": "1. 四个包裹的总重量是4×15=60千克。\n2. 前三个包裹的总重量是60−24=36千克。\n3. 比中共有2+3+4=9个相同的单位，把36千克平均分成9份，每份是4千克。\n4. 第二个包裹重3×4=12千克。验算：四个包裹分别重8、12、16、24千克，平均重量是15千克。"
      }
    }
  },
  {
    "number": 7,
    "answer": "50",
    "tags": [
      "tangent-circles",
      "circle-area",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "큰 원의 반지름은 10cm이다. 작은 원 두 개의 중심은 큰 원의 한 지름 위에 있고 큰 원의 중심을 기준으로 양쪽에 하나씩 있다. 작은 원은 각각 큰 원에 내접하고, 서로 외접한다. 두 작은 원의 넓이의 합에서 π의 계수의 최솟값은 얼마인가?",
        "hint": "작은 원의 반지름 합을 먼저 구한 뒤, 두 반지름이 같을 때 넓이의 합이 가장 작아지는지 살펴보세요.",
        "working": "1. 두 작은 원의 반지름을 r, s라고 하겠습니다. 큰 원 중심에서 각 작은 원 중심까지의 거리는 10−r, 10−s이므로 두 중심 사이의 거리는 20−r−s입니다. 두 작은 원이 서로 외접하므로 이 거리는 r+s와 같고, 따라서 r+s=10입니다.\n2. (r−s)²≥0이므로 2(r²+s²)≥(r+s)²=100입니다. 따라서 r²+s²≥50입니다.\n3. r=s=5일 때 등호가 성립하므로 넓이의 합은 가장 작습니다. 이때 넓이의 합은 5²π+5²π=50π이고, π의 계수는 50입니다.\n4. 확인하면 반지름이 각각 5cm일 때 두 작은 원은 서로 접하고 큰 원에도 각각 내접하므로 조건을 만족합니다."
      },
      "en": {
        "prompt": "A large circle has radius 10 cm. The centers of two smaller circles lie on a diameter of the large circle, one on each side of its center. Each smaller circle is internally tangent to the large circle, and the two smaller circles are externally tangent to each other. What is the minimum possible coefficient of π in the sum of their areas?",
        "hint": "First find the sum of the smaller radii. Then determine when the sum of their squared radii is smallest.",
        "working": "1. Let the smaller radii be r and s. Their center distances from the large circle's center are 10−r and 10−s, so the distance between their centers is 20−r−s. Since they are externally tangent, that distance is r+s, giving r+s=10.\n2. Since (r−s)²≥0, we have 2(r²+s²)≥(r+s)²=100. Thus r²+s²≥50.\n3. Equality holds when r=s=5, so the sum of the areas is smallest then. The sum is 5²π+5²π=50π, whose coefficient of π is 50.\n4. Check: with both radii equal to 5 cm, the smaller circles touch each other and each is internally tangent to the large circle, so the configuration is possible."
      },
      "zh-Hans": {
        "prompt": "大圆的半径是10厘米。两个小圆的圆心都在大圆的一条直径上，并分别位于大圆圆心两侧。每个小圆都与大圆内切，两个小圆彼此外切。两个小圆面积之和中，π的系数最小是多少？",
        "hint": "先求两个小圆半径之和，再看什么时候半径平方之和最小。",
        "working": "1. 设两个小圆的半径分别为r和s。它们的圆心到大圆圆心的距离分别是10−r和10−s，因此两个小圆圆心之间的距离是20−r−s。由于两个小圆外切，这个距离等于r+s，所以r+s=10。\n2. 因为(r−s)²≥0，所以2(r²+s²)≥(r+s)²=100。因此r²+s²≥50。\n3. 当r=s=5时等号成立，面积之和最小。此时面积之和是5²π+5²π=50π，π的系数是50。\n4. 验算：两个小圆的半径都为5厘米时，它们彼此外切，并且都与大圆内切，所以符合条件。"
      }
    }
  },
  {
    "number": 8,
    "answer": "42",
    "tags": [
      "pattern-recognition",
      "perfect-square"
    ],
    "version": {
      "ko": {
        "prompt": "수열 1, 5, 11, 19, 29, ...에서 연속한 두 항의 차이는 매번 2씩 커진다. 40번째 항에 더해 완전제곱수가 되게 하는 가장 작은 양의 정수는 얼마인가?",
        "hint": "차이의 규칙으로 n번째 항을 나타낸 뒤, 40번째 항보다 큰 가장 가까운 제곱수를 찾으세요.",
        "working": "1. 연속한 항의 차이는 4, 6, 8, 10, ...입니다. 이 규칙을 적용하면 n번째 항은 1+(4+6+...+2n)=n²+n−1입니다.\n2. 40번째 항은 40²+40−1=1639입니다.\n3. 40²=1600<1639<1681=41²이므로, 1639보다 큰 가장 가까운 완전제곱수는 1681입니다.\n4. 1681−1639=42입니다. 확인하면 1639+42=1681=41²이므로 답은 42입니다."
      },
      "en": {
        "prompt": "In the sequence 1, 5, 11, 19, 29, ..., the difference between consecutive terms increases by 2 each time. What is the least positive integer that must be added to the 40th term to make a perfect square?",
        "hint": "Use the difference pattern to find a formula for the nth term, then find the next square above the 40th term.",
        "working": "1. The consecutive differences are 4, 6, 8, 10, ... . This pattern gives the nth term as 1+(4+6+...+2n)=n²+n−1.\n2. The 40th term is 40²+40−1=1639.\n3. Since 40²=1600<1639<1681=41², the next perfect square is 1681.\n4. The required integer is 1681−1639=42. Check: 1639+42=1681=41²."
      },
      "zh-Hans": {
        "prompt": "数列1，5，11，19，29，……中，相邻两项的差每次增加2。要使第40项加上一个数后成为完全平方数，所加的最小正整数是多少？",
        "hint": "先根据差的规律写出第n项，再找出大于第40项的最近一个平方数。",
        "working": "1. 相邻两项的差是4、6、8、10、……。按照这个规律，第n项是1+(4+6+……+2n)=n²+n−1。\n2. 第40项是40²+40−1=1639。\n3. 因为40²=1600<1639<1681=41²，所以大于1639的最近一个完全平方数是1681。\n4. 1681−1639=42。验算：1639+42=1681=41²，所以答案是42。"
      }
    }
  },
  {
    "number": 9,
    "answer": "4",
    "tags": [
      "transformation",
      "coordinate-geometry",
      "work-backwards"
    ],
    "version": {
      "ko": {
        "prompt": "점 P를 먼저 x축에 대하여 대칭 이동하고, 원점을 중심으로 90° 반시계 방향 회전한 다음, 평행이동 벡터 (4, −3)을 적용했더니 점 Q=(12,1)이 되었다. 점 P의 x좌표는 얼마인가?",
        "hint": "Q에서 시작해 평행이동, 회전, 대칭 이동을 차례로 거꾸로 되돌리세요.",
        "working": "1. 평행이동을 되돌리면 (12,1)−(4,−3)=(8,4)입니다.\n2. 90° 반시계 방향 회전을 되돌리려면 시계 방향으로 90° 회전합니다. (8,4)는 (4,−8)이 됩니다.\n3. x축 대칭을 되돌리면 P=(4,8)이므로 P의 x좌표는 4입니다.\n4. 확인하면 (4,8)은 x축 대칭 후 (4,−8), 반시계 방향 90° 회전 후 (8,4), 평행이동 후 (12,1)이 됩니다."
      },
      "en": {
        "prompt": "Point P is reflected across the x-axis, then rotated 90° counterclockwise about the origin, and finally translated by the vector (4, −3) to point Q=(12,1). What is the x-coordinate of P?",
        "hint": "Start at Q and undo the translation, rotation, and reflection in reverse order.",
        "working": "1. Undo the translation: (12,1)−(4,−3)=(8,4).\n2. Undo the 90° counterclockwise rotation by rotating 90° clockwise. The point (8,4) becomes (4,−8).\n3. Undo the reflection across the x-axis to get P=(4,8), so the x-coordinate of P is 4.\n4. Check forward: (4,8) reflects to (4,−8), rotates to (8,4), and translates to (12,1)."
      },
      "zh-Hans": {
        "prompt": "点P先关于x轴对称，再绕原点逆时针旋转90°，最后平移向量（4，−3），到达点Q=(12,1)。求点P的横坐标。",
        "hint": "从Q开始，按平移、旋转、对称的相反顺序逐步还原。",
        "working": "1. 还原平移：(12,1)−(4,−3)=(8,4)。\n2. 还原逆时针旋转90°，就是顺时针旋转90°。(8,4)变成(4,−8)。\n3. 还原关于x轴的对称，得到P=(4,8)，所以P的横坐标是4。\n4. 验算：(4,8)关于x轴对称后是(4,−8)，逆时针旋转90°后是(8,4)，再平移后是(12,1)。"
      }
    }
  },
  {
    "number": 10,
    "answer": "112",
    "tags": [
      "volume",
      "cone",
      "cylinder"
    ],
    "version": {
      "ko": {
        "prompt": "밑면 반지름이 4cm이고 높이가 9cm인 원기둥이 있다. 밑면 반지름이 같고 높이가 6cm인 원뿔의 부피를 원기둥의 부피에서 뺀 값에서 π의 계수는 얼마인가?",
        "hint": "두 입체의 부피에서 π의 계수를 각각 구한 뒤 뺄셈하세요.",
        "working": "1. 밑면 넓이에서 π의 계수는 4²=16이므로, 원기둥 부피에서 π의 계수는 16×9=144입니다.\n2. 원뿔 부피에서 π의 계수는 16×6의 3분의 1인 32입니다.\n3. 원기둥 부피에서 원뿔 부피를 빼면 π의 계수는 144−32=112입니다.\n4. 확인하면 두 부피는 각각 144π와 32π이므로 그 차는 112π입니다."
      },
      "en": {
        "prompt": "A cylinder has base radius 4 cm and height 9 cm. A cone has the same base radius and height 6 cm. What is the coefficient of π in the cylinder's volume minus the cone's volume?",
        "hint": "Find the coefficient of π in each volume, then subtract.",
        "working": "1. The coefficient of π in the base area is 4²=16, so the cylinder's volume has coefficient 16×9=144.\n2. The cone's volume has coefficient one third of 16×6, which is 32.\n3. Subtracting the cone's volume from the cylinder's gives coefficient 144−32=112.\n4. Check: the volumes are 144π and 32π, so their difference is 112π."
      },
      "zh-Hans": {
        "prompt": "一个圆柱的底面半径是4厘米，高是9厘米。一个圆锥的底面半径相同，高是6厘米。圆柱体积减去圆锥体积所得结果中，π的系数是多少？",
        "hint": "分别求出两个体积中π的系数，再相减。",
        "working": "1. 底面积中π的系数是4²=16，所以圆柱体积中π的系数是16×9=144。\n2. 圆锥体积中π的系数是16×6的三分之一，也就是32。\n3. 圆柱体积减去圆锥体积，π的系数是144−32=112。\n4. 验算：两个体积分别是144π和32π，差是112π。"
      }
    }
  },
  {
    "number": 11,
    "answer": "255",
    "tags": [
      "simons-favorite-factoring-trick",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 x, y가 x+y=30을 만족한다. xy+x+y의 최댓값을 구하라.",
        "hint": "xy+x+y+1을 곱으로 묶어 보세요. x+y가 고정되어 있으므로 두 곱해지는 수의 합도 고정됩니다.",
        "working": "1. xy+x+y+1=(x+1)(y+1)이므로 구하는 식은 (x+1)(y+1)−1입니다.\n2. x+y=30이므로 (x+1)+(y+1)=32입니다.\n3. 합이 32인 두 양의 정수의 곱은 두 수가 같을 때 가장 큽니다. 따라서 x+1=y+1=16이고 x=y=15입니다.\n4. 최댓값은 16×16−1=255입니다. 확인하면 15×15+15+15=255입니다."
      },
      "en": {
        "prompt": "Positive integers x and y satisfy x+y=30. Find the maximum value of xy+x+y.",
        "hint": "Factor xy+x+y+1. Since x+y is fixed, the sum of the two factors is fixed too.",
        "working": "1. Since xy+x+y+1=(x+1)(y+1), the expression to maximize is (x+1)(y+1)−1.\n2. Because x+y=30, we have (x+1)+(y+1)=32.\n3. The product of two positive integers with sum 32 is largest when they are equal. Thus x+1=y+1=16, so x=y=15.\n4. The maximum is 16×16−1=255. Check: 15×15+15+15=255."
      },
      "zh-Hans": {
        "prompt": "正整数 x、y 满足 x+y=30。求 xy+x+y 的最大值。",
        "hint": "把 xy+x+y+1 因式分解。因为 x+y 固定，所以两个因子的和也固定。",
        "working": "1. 因为 xy+x+y+1=(x+1)(y+1)，所以要最大化的式子是 (x+1)(y+1)−1。\n2. 由 x+y=30 可得 (x+1)+(y+1)=32。\n3. 和为32的两个正整数在相等时乘积最大。因此 x+1=y+1=16，也就是 x=y=15。\n4. 最大值为16×16−1=255。检验：15×15+15+15=255。"
      }
    }
  },
  {
    "number": 12,
    "answer": "200",
    "tags": [
      "sum-of-factors",
      "prime-factorization",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "음이 아닌 정수 a,b에 대하여 N=2ᵃ×3ᵇ×5²라 하자. N>100이고 N의 양의 약수의 합이 홀수일 때, 가능한 가장 작은 N을 구하라.",
        "hint": "서로소인 소인수 거듭제곱의 약수 합을 곱으로 나타내고, 각 인수의 홀짝을 살펴보세요.",
        "working": "1. N=2ᵃ×3ᵇ×5²이므로 약수의 합은 (1+2+⋯+2ᵃ)(1+3+⋯+3ᵇ)(1+5+25)입니다.\n2. 첫 번째 합은 홀수 항 1개와 짝수 항들로 이루어져 항상 홀수이고, 세 번째 합은 31로 홀수입니다. 두 번째 합은 홀수인 항이 b+1개이므로 b가 짝수일 때, 그리고 그때에만 홀수입니다.\n3. 따라서 b는 짝수여야 합니다. b=0일 때 N=25×2ᵃ>100을 만족하는 가장 작은 a는 3이며 N=200입니다. b≥2이면 N≥25×3²=225이므로 더 작을 수 없습니다.\n4. 확인하면 N=200의 약수 합은 (1+2+4+8)(1+5+25)=15×31=465로 홀수입니다. 따라서 최솟값은 200입니다."
      },
      "en": {
        "prompt": "Let a and b be nonnegative integers and let N=2ᵃ×3ᵇ×5². Given that N>100 and the sum of its positive divisors is odd, find the smallest possible N.",
        "hint": "Factor the divisor sum into geometric sums for the prime powers, then check the parity of each factor.",
        "working": "1. Since N=2ᵃ×3ᵇ×5², its divisor sum is (1+2+⋯+2ᵃ)(1+3+⋯+3ᵇ)(1+5+25).\n2. The first sum has one odd term and all other terms even, so it is always odd. The third sum is 31, also odd. The middle sum has b+1 odd terms, so it is odd exactly when b is even.\n3. Thus b must be even. If b=0, the smallest a for which N=25×2ᵃ>100 is a=3, giving N=200. If b≥2, then N≥25×3²=225, which is larger.\n4. Check: for N=200=2³×5², the divisor sum is (1+2+4+8)(1+5+25)=15×31=465, which is odd. Therefore the minimum is 200."
      },
      "zh-Hans": {
        "prompt": "设 a、b 为非负整数，且 N=2ᵃ×3ᵇ×5²。已知 N>100，且 N 的正因数之和是奇数，求 N 的最小可能值。",
        "hint": "把各个素数幂的因数和写成等比数列之和，再分别判断奇偶性。",
        "working": "1. 因为 N=2ᵃ×3ᵇ×5²，所以因数和为 (1+2+⋯+2ᵃ)(1+3+⋯+3ᵇ)(1+5+25)。\n2. 第一项和中只有一个奇数项，其余项都是偶数，因此它总是奇数；第三项和为31，也是奇数。第二项和有 b+1 个奇数项，所以当且仅当 b 为偶数时它是奇数。\n3. 因此 b 必须为偶数。若 b=0，则满足 N=25×2ᵃ>100 的最小 a 是3，得到 N=200。若 b≥2，则 N≥25×3²=225，更大。\n4. 检验：200=2³×5² 的因数和为 (1+2+4+8)(1+5+25)=15×31=465，是奇数。因此最小值为200。"
      }
    }
  },
  {
    "number": 13,
    "answer": "8",
    "tags": [
      "number-base",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "b≥3인 진법 b에서 숫자 M,N을 사용한 두 자리 수 MN의 십진수 값은 28이고, 자리 순서를 바꾼 NM의 십진수 값은 35이다. 진법 b를 구하여라.",
        "hint": "MN은 Mb+N이고 NM은 Nb+M입니다. 두 식을 빼서 b−1이 어떤 정수를 나누는지 알아내세요.",
        "working": "1. 진법 b의 두 자리 수 MN은 Mb+N이므로 Mb+N=28이고, NM은 Nb+M이므로 Nb+M=35이다.\n2. 두 식을 빼면 (N−M)(b−1)=7이다. b≥3이므로 b−1≥2이고, 양의 정수 7의 약수 중 2 이상인 값은 7뿐이다. 따라서 b−1=7, b=8이다.\n3. 첫 식과 둘째 식에 b=8을 넣으면 8M+N=28, 8N+M=35가 되고 M=3, N=4를 얻는다. 두 숫자는 8보다 작고 0이 아니므로 진법의 숫자로 허용된다.\n4. 확인하면 (34)₈=3×8+4=28, (43)₈=4×8+3=35이다. 조건을 모두 만족하는 진법은 8이다."
      },
      "en": {
        "prompt": "In base b, the two-digit numeral MN has decimal value 28, and the reversed numeral NM has decimal value 35. Given b≥3, find b.",
        "hint": "Write MN as Mb+N and NM as Nb+M. Subtract the equations to find a divisor condition on b−1.",
        "working": "1. In base b, MN has value Mb+N, so Mb+N=28; the reversed numeral gives Nb+M=35.\n2. Subtracting the equations yields (N−M)(b−1)=7. Since b≥3, b−1≥2. The only positive divisor of 7 that is at least 2 is 7, so b−1=7 and b=8.\n3. Substituting b=8 gives 8M+N=28 and 8N+M=35, whose solution is M=3 and N=4. Both are nonzero digits less than 8, as required.\n4. Check: (34)₈=3·8+4=28 and (43)₈=4·8+3=35. Thus the base is 8."
      },
      "zh-Hans": {
        "prompt": "在b进制中，数字MN组成的两位数换算成十进制是28，交换数位后的NM换算成十进制是35。已知b≥3，求b。",
        "hint": "MN表示Mb+N，NM表示Nb+M。将两个等式相减，利用b−1的因数条件求底数。",
        "working": "1. b进制的MN表示Mb+N，因此Mb+N=28；交换数位后得到Nb+M=35。\n2. 两式相减得(N−M)(b−1)=7。由于b≥3，b−1≥2。7大于等于2的正因数只有7，所以b−1=7，b=8。\n3. 代入b=8，得到8M+N=28和8N+M=35，解得M=3、N=4。两个数字均非零且小于8，符合进制要求。\n4. 验算：(34)₈=3×8+4=28，(43)₈=4×8+3=35。因此底数是8。"
      }
    }
  },
  {
    "number": 14,
    "answer": "8",
    "tags": [
      "chord",
      "circle",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "반지름이 25인 원에 두 현이 평행하게 그어져 있고, 두 현은 원의 중심과 같은 쪽에 있다. 중심에서 두 현까지의 수직 거리는 각각 7과 15이다. 중심에 더 가까운 현은 다른 현보다 몇 단위 더 긴가?",
        "hint": "원의 중심에서 현에 내린 수선은 현을 이등분합니다. 각 현의 반쪽과 중심까지의 거리로 직각삼각형을 만들어 보세요.",
        "working": "1. 중심에서 현의 중점까지 이은 선분은 현에 수직입니다. 따라서 반지름 25가 빗변인 직각삼각형을 이용할 수 있습니다.\n2. 중심에서 7만큼 떨어진 현의 반쪽 길이는 피타고라스 정리에 따라 제곱이 25²−7²=576이므로 24입니다. 현 전체의 길이는 48입니다.\n3. 중심에서 15만큼 떨어진 현의 반쪽 길이는 제곱이 25²−15²=400이므로 20입니다. 현 전체의 길이는 40입니다.\n4. 두 현의 길이 차는 48−40=8입니다. 더 가까운 현이 더 길다는 것도 확인됩니다."
      },
      "en": {
        "prompt": "Two parallel chords are drawn in a circle of radius 25, on the same side of the center. Their perpendicular distances from the center are 7 and 15. How many units longer is the chord closer to the center?",
        "hint": "A perpendicular from the center to a chord bisects it. Use the half-chord and the distance from the center as the legs of a right triangle.",
        "working": "1. The segment from the center to the midpoint of a chord is perpendicular to the chord. This gives a right triangle with hypotenuse 25.\n2. For the chord 7 units from the center, the square of the half-length is 25²−7²=576, so the half-length is 24. The full chord is 48 units long.\n3. For the chord 15 units from the center, the square of the half-length is 25²−15²=400, so the half-length is 20. The full chord is 40 units long.\n4. The difference is 48−40=8 units. This also confirms that the closer chord is longer."
      },
      "zh-Hans": {
        "prompt": "一个半径为25的圆内有两条平行弦，它们位于圆心的同一侧。圆心到两条弦的垂直距离分别为7和15。较靠近圆心的弦比另一条弦长多少个单位？",
        "hint": "圆心到弦的垂线会平分这条弦。把半条弦和圆心到弦的距离看作直角三角形的两条直角边。",
        "working": "1. 圆心与弦中点的连线垂直于弦，因此可以得到一个斜边为25的直角三角形。\n2. 对于距圆心7个单位的弦，半弦长的平方为 25²−7²=576，所以半弦长为24，整条弦长为48。\n3. 对于距圆心15个单位的弦，半弦长的平方为 25²−15²=400，所以半弦长为20，整条弦长为40。\n4. 两条弦的长度相差48−40=8个单位。这也验证了较靠近圆心的弦更长。"
      }
    }
  },
  {
    "number": 15,
    "answer": "7414",
    "tags": [
      "algebraic-manipulation",
      "symmetry-algebra"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y가 x+y=6, xy=7을 만족한다. x⁶+y⁶의 값을 구하라.",
        "hint": "x와 y의 거듭제곱 합을 Sₖ로 두고, x와 y가 만족하는 이차방정식을 이용해 앞의 거듭제곱 합에서 다음 값을 만들어 보세요.",
        "working": "1. x, y는 t²−6t+7=0의 두 근이므로 각각 x²=6x−7, y²=6y−7을 만족합니다. Sₖ=xᵏ+yᵏ로 두겠습니다.\n2. S₀=2, S₁=6이고 S₂=(x+y)²−2xy=36−14=22입니다.\n3. 이차방정식에 거듭제곱을 곱한 뒤 더하면 Sₖ=6Sₖ₋₁−7Sₖ₋₂입니다. 이를 반복하면 S₃=90, S₄=386, S₅=1686, S₆=7414입니다.\n4. 확인하면 x, y는 3+√2와 3−√2입니다. 세제곱은 각각 45+29√2와 45−29√2이므로 여섯제곱의 합은 2(45²+2×29²)=7414입니다."
      },
      "en": {
        "prompt": "Real numbers x and y satisfy x+y=6 and xy=7. Find the value of x⁶+y⁶.",
        "hint": "Let Sₖ be the sum of the kth powers of x and y. Use the quadratic equation satisfied by x and y to build each power sum from the previous ones.",
        "working": "1. Since x and y are roots of t²−6t+7=0, they satisfy x²=6x−7 and y²=6y−7. Let Sₖ=xᵏ+yᵏ.\n2. We have S₀=2, S₁=6, and S₂=(x+y)²−2xy=36−14=22.\n3. Multiplying the quadratic relation by powers of each root and adding gives Sₖ=6Sₖ₋₁−7Sₖ₋₂. Repeating this gives S₃=90, S₄=386, S₅=1686, and S₆=7414.\n4. Check: x and y are 3+√2 and 3−√2. Their cubes are 45+29√2 and 45−29√2, so the sum of their sixth powers is 2(45²+2×29²)=7414."
      },
      "zh-Hans": {
        "prompt": "实数 x、y 满足 x+y=6 且 xy=7。求 x⁶+y⁶ 的值。",
        "hint": "设 Sₖ 为 x 和 y 的 k 次幂之和。利用 x、y 满足的二次方程，从前面的幂和逐步求出后面的幂和。",
        "working": "1. x、y 是方程 t²−6t+7=0 的两个根，所以 x²=6x−7，y²=6y−7。令 Sₖ=xᵏ+yᵏ。\n2. S₀=2，S₁=6，且 S₂=(x+y)²−2xy=36−14=22。\n3. 将二次方程分别乘以根的相应次幂后相加，得到 Sₖ=6Sₖ₋₁−7Sₖ₋₂。重复计算可得 S₃=90、S₄=386、S₅=1686、S₆=7414。\n4. 检验：x、y 分别为 3+√2 和 3−√2。它们的立方分别为45+29√2和45−29√2，因此六次幂之和为 2(45²+2×29²)=7414。"
      }
    }
  },
  {
    "number": 16,
    "answer": "64",
    "tags": [
      "subsets",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "집합 S={1,2,3,4,5,6,7,8}에서 원소를 골라 부분집합을 만든다. 공집합도 허용한다. 원소의 합이 4의 배수인 부분집합은 모두 몇 개인가?",
        "hint": "원소를 4로 나눈 나머지에 따라 묶고, 각 묶음에서 고르는 방법이 합의 나머지에 어떻게 영향을 주는지 세어 보세요.",
        "working": "1. {4,8}에서 고른 원소들의 합은 항상 4의 배수입니다. 이 두 원소를 고르는 방법은 4가지이므로, 나머지 원소의 합만 살펴보면 됩니다.\n2. {1,5}에서 고른 원소들의 합을 4로 나눈 나머지는 0, 1, 2가 각각 1, 2, 1가지 방법으로 나옵니다. {3,7}에서는 나머지 0, 2, 3이 각각 1, 1, 2가지 방법으로 나옵니다.\n3. 두 묶음 {1,5}와 {3,7}을 함께 고르면 합의 나머지가 0, 1, 2, 3인 방법의 수는 각각 6, 4, 2, 4입니다. {2,6}에서는 나머지 0인 방법이 2가지, 나머지 2인 방법이 2가지이므로 전체 나머지가 0인 방법은 6×2+2×2=16가지입니다.\n4. {4,8}을 고르는 4가지 방법을 곱하면 16×4=64입니다. 확인하면 나머지 0, 1, 2, 3인 부분집합은 각각 64개여서 모두 256개이며, 이는 8개 원소의 부분집합 전체 수와 같습니다."
      },
      "en": {
        "prompt": "Choose a subset of S={1,2,3,4,5,6,7,8}. The empty subset is allowed. How many subsets have a sum divisible by 4?",
        "hint": "Group the elements by their remainders upon division by 4, and count how each choice affects the remainder of the sum.",
        "working": "1. Any chosen elements from {4,8} contribute a multiple of 4. There are 4 ways to choose from these two elements, so first count choices from the others.\n2. For {1,5}, subset sums have remainders 0, 1, and 2 in 1, 2, and 1 ways, respectively. For {3,7}, remainders 0, 2, and 3 occur in 1, 1, and 2 ways, respectively.\n3. Combining {1,5} and {3,7} gives 6, 4, 2, and 4 ways to get remainders 0, 1, 2, and 3. From {2,6}, remainder 0 occurs in 2 ways and remainder 2 occurs in 2 ways. Thus the combined sum has remainder 0 in 6×2+2×2=16 ways.\n4. Including the 4 choices from {4,8} gives 16×4=64 subsets. Check: each of the four possible remainders occurs for 64 subsets, totaling 256, which equals the number of all subsets of an eight-element set."
      },
      "zh-Hans": {
        "prompt": "从集合 S={1,2,3,4,5,6,7,8} 中选取若干元素组成子集，允许空集。元素和能被4整除的子集共有多少个？",
        "hint": "按元素除以4所得的余数分类，统计每种选择对总和余数的影响。",
        "working": "1. 从{4,8}中选出的元素之和总是4的倍数。这两个元素有4种选法，所以先统计其他元素的选法。\n2. 从{1,5}中选取元素时，子集和除以4的余数为0、1、2的选法数依次是1、2、1。从{3,7}中选取时，余数为0、2、3的选法数依次是1、1、2。\n3. 合并{1,5}和{3,7}的选法后，余数为0、1、2、3的数量依次是6、4、2、4。从{2,6}中选取时，余数为0有2种，余数为2也有2种。因此总余数为0的选法有6×2+2×2=16种。\n4. 再乘上从{4,8}中选取的4种方法，得到16×4=64个子集。检验：四种余数各对应64个子集，总数为256，正好等于8个元素的全部子集数。"
      }
    }
  },
  {
    "number": 17,
    "answer": "2",
    "tags": [
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "구슬 하나가 1번부터 4번까지의 상자 중 정확히 하나에 들어 있다. 각 상자에는 다음 문장이 적혀 있다. 1번: “구슬은 2번 또는 3번 상자에 있다.” 2번: “구슬은 1번 또는 4번 상자에 있다.” 3번: “구슬은 3번 상자에 있지 않다.” 4번: “1번 상자에 적힌 문장은 거짓이다.” 네 문장 중 참인 것은 정확히 두 개다. 구슬이 들어 있는 상자 번호를 구하여라.",
        "hint": "구슬이 각 상자에 있다고 차례로 가정하고, 네 문장의 참·거짓을 모두 확인하세요.",
        "working": "1. 구슬이 1번 상자에 있다고 가정하면 네 문장의 참·거짓은 거짓, 참, 참, 참입니다. 참인 문장이 세 개이므로 조건에 맞지 않습니다.\n2. 구슬이 4번 상자에 있어도 1번 문장은 거짓이고, 2번과 3번 문장은 참이며, 4번 문장도 참입니다. 역시 참인 문장이 세 개입니다.\n3. 구슬이 3번 상자에 있으면 참인 문장은 1번 문장뿐이므로 조건에 맞지 않습니다.\n4. 구슬이 2번 상자에 있으면 1번과 3번 문장만 참입니다. 따라서 답은 2번입니다. 확인하면 참인 문장이 정확히 두 개입니다."
      },
      "en": {
        "prompt": "A token is in exactly one of four boxes numbered 1 through 4. Each box has a statement: Box 1: “The token is in Box 2 or Box 3.” Box 2: “The token is in Box 1 or Box 4.” Box 3: “The token is not in Box 3.” Box 4: “The statement on Box 1 is false.” Exactly two of the four statements are true. Find the number of the box containing the token.",
        "hint": "Assume in turn that the token is in each box, then check the truth of all four statements.",
        "working": "1. If the token is in Box 1, the statements are false, true, true, true. That gives three true statements, so this case fails.\n2. If the token is in Box 4, Statement 1 is false, Statements 2 and 3 are true, and Statement 4 is also true. Again there are three true statements.\n3. If the token is in Box 3, only Statement 1 is true, so this case fails.\n4. If the token is in Box 2, only Statements 1 and 3 are true. Therefore the answer is 2. Checking this location confirms that exactly two statements are true."
      },
      "zh-Hans": {
        "prompt": "一个小球恰好放在1号到4号盒子中的一个。每个盒子上写着一句话：1号：“小球在2号或3号盒子里。”2号：“小球在1号或4号盒子里。”3号：“小球不在3号盒子里。”4号：“1号盒子上的话是假的。”四句话中恰好有两句为真。求小球所在盒子的编号。",
        "hint": "依次假设小球在每个盒子里，再检查四句话各自的真假。",
        "working": "1. 假设小球在1号盒子里，四句话依次为假、真、真、真，共有三句真话，不符合条件。\n2. 假设小球在4号盒子里，第一句话为假，第二、三句话为真，第四句话也为真，仍有三句真话。\n3. 假设小球在3号盒子里，只有第一句话为真，因此不符合条件。\n4. 假设小球在2号盒子里，只有第一和第三句话为真。所以答案是2。代回检查，确实恰好有两句话为真。"
      }
    }
  },
  {
    "number": 18,
    "answer": "5",
    "tags": [
      "dice-probability",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 육면체 주사위 두 개를 던지고, 첫째 주사위와 둘째 주사위의 결과를 순서쌍으로 기록한다. 가능한 36가지 결과는 모두 같은 확률이다. 사건 E는 두 눈의 합이 짝수이고 적어도 한 주사위에서 5가 나오는 것이다. 사건 E의 확률에 36을 곱한 값을 구하여라.",
        "hint": "한 주사위에서 5가 나오면 합이 짝수가 되려면 다른 주사위의 눈은 홀수여야 합니다. 순서가 있는 결과를 빠짐없이 세어 보세요.",
        "working": "1. 한 주사위에서 5가 나오면 그 눈은 홀수입니다. 합이 짝수가 되려면 다른 주사위도 홀수 눈을 내야 하므로 1, 3, 5 중 하나입니다.\n2. 조건을 만족하는 순서쌍은 (5,1), (5,3), (5,5), (1,5), (3,5)입니다. 따라서 해당 결과는 5가지입니다.\n3. 전체 결과가 36가지이고 모두 같은 확률이므로 사건 E의 확률은 36가지 중 5가지입니다. 여기에 36을 곱하면 5입니다.\n4. 확인하면 (5,5)는 두 주사위가 모두 5인 한 가지 결과로만 세었고, 나머지 네 결과는 순서가 서로 다르므로 총 5가지입니다."
      },
      "en": {
        "prompt": "Roll two fair six-sided dice and record the results as an ordered pair: first die, then second die. All 36 outcomes are equally likely. Event E is that the sum is even and at least one die shows 5. Find 36 times the probability of E.",
        "hint": "If one die shows 5, the other must show an odd number for the sum to be even. Count the ordered outcomes carefully.",
        "working": "1. A die showing 5 is odd. For the sum to be even, the other die must also show an odd number, so it must show 1, 3, or 5.\n2. The ordered outcomes that work are (5,1), (5,3), (5,5), (1,5), and (3,5). There are 5 such outcomes.\n3. Since all 36 outcomes are equally likely, the probability of E is 5 out of 36. Multiplying this probability by 36 gives 5.\n4. Check: (5,5) is counted once, while the other four outcomes are distinct ordered pairs, so the count is exactly 5."
      },
      "zh-Hans": {
        "prompt": "掷两枚公平的六面骰子，并按“第一枚骰子、第二枚骰子”的顺序记录结果。36种结果等可能。事件E表示两枚骰子的点数和为偶数，且至少有一枚骰子掷出5。求事件E的概率乘以36所得的数值。",
        "hint": "如果一枚骰子掷出5，为使点数和为偶数，另一枚必须掷出奇数。仔细统计有顺序的结果。",
        "working": "1. 掷出5的骰子是奇数。要使点数和为偶数，另一枚也必须是奇数，因此只能是1、3或5。\n2. 符合条件的有序结果是(5,1)、(5,3)、(5,5)、(1,5)、(3,5)，共5种。\n3. 36种结果等可能，所以事件E的概率是36种结果中的5种。将这个概率乘以36，得到5。\n4. 检验：(5,5)只算作一种结果，其余四种是不同的有序结果，因此总数确为5。"
      }
    }
  },
  {
    "number": 19,
    "answer": "33",
    "tags": [
      "mean",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "어떤 여섯 수의 평균은 15이다. 이 여섯 수에 새 수 p와 q를 더하면 여덟 수의 평균은 18이 된다. 그 뒤 p를 q와 값이 같은 수로 바꾸면 여덟 수의 평균이 19.5가 된다. q의 값을 구하여라.",
        "hint": "평균으로 각 경우의 전체 합을 구하세요. 새 두 수의 합과 p를 q로 바꿀 때 생기는 합의 변화를 각각 방정식으로 나타내면 됩니다.",
        "working": "1. 처음 여섯 수의 합은 6×15=90입니다.\n2. p와 q를 더한 뒤의 합은 8×18=144이므로 p+q=144−90=54입니다.\n3. p를 q와 같은 값으로 바꾼 뒤의 합은 8×19.5=156입니다. 합이 156−144=12만큼 늘었으므로 q−p=12입니다.\n4. 두 식 p+q=54와 q−p=12를 더하면 2q=66이므로 q=33입니다. 확인하면 p=21이고, p+q=54이며 p를 33으로 바꾸면 합이 12 늘어 평균이 19.5가 됩니다."
      },
      "en": {
        "prompt": "Six numbers have a mean of 15. Adding two new numbers p and q makes the mean of all eight numbers 18. Then p is replaced by another number equal to q, and the mean of the eight numbers becomes 19.5. Find q.",
        "hint": "Use each mean to find the corresponding total sum. These give one equation for the sum of p and q and another for the change when p is replaced.",
        "working": "1. The original sum of the six numbers is 6×15=90.\n2. After adding p and q, the total is 8×18=144, so p+q=144−90=54.\n3. After replacing p with a number equal to q, the total is 8×19.5=156. The increase is 156−144=12, so q−p=12.\n4. Add p+q=54 and q−p=12 to get 2q=66, hence q=33. Check: p=21, so p+q=54; replacing 21 by 33 raises the total by 12 and gives mean 19.5."
      },
      "zh-Hans": {
        "prompt": "有六个数，它们的平均数是15。再加入两个新数p和q后，八个数的平均数变为18。随后把p替换成另一个数值等于q的数，八个数的平均数变为19.5。求q。",
        "hint": "根据每次的平均数求出对应的总和。这样可以分别列出p与q的和，以及替换p后总和变化的方程。",
        "working": "1. 原来六个数的总和是6×15=90。\n2. 加入p和q后，总和为8×18=144，因此p+q=144−90=54。\n3. 把p替换成一个数值等于q的数后，总和为8×19.5=156。总和增加了156−144=12，所以q−p=12。\n4. 将p+q=54与q−p=12相加，得到2q=66，因此q=33。检验：p=21，p+q=54；把21换成33后总和增加12，平均数变为19.5。"
      }
    }
  },
  {
    "number": 20,
    "answer": "27",
    "tags": [
      "area-decomposition",
      "equilateral-triangle",
      "special-right-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 12인 정삼각형 ABC에서 AB를 수평으로 놓고 C가 AB 위쪽에 있다. D는 BC의 중점이고, E는 D에서 AB에 내린 수선의 발이다. E는 선분 AB 위에 있다. 삼각형 ACE의 넓이에서 √3의 계수를 구하여라.",
        "hint": "정삼각형의 높이를 30°-60°-90° 직각삼각형으로 구하세요. 이어서 삼각형 ABC에서 삼각형 BEC의 넓이를 빼면 됩니다.",
        "working": "1. C에서 AB에 내린 수선의 발을 F라 하면 F는 AB의 중점입니다. AF=6이고, 직각삼각형 ACF는 30°-60°-90° 삼각형이므로 CF=6√3입니다.\n2. D는 BC의 중점이므로 BD=6입니다. 직각삼각형 BDE의 빗변은 6이고 ∠DBE=60°이므로 30°-60°-90° 삼각형의 변의 비에 따라 BE=3, DE=3√3입니다. 따라서 AE=12−3=9입니다.\n3. 삼각형 ABC의 넓이는 ½×12×6√3=36√3이고, 삼각형 BEC의 넓이는 ½×3×6√3=9√3입니다. 그러므로 삼각형 ACE의 넓이는 36√3−9√3=27√3입니다.\n4. 확인하면 삼각형 ACE의 밑변 AE는 9이고 높이는 CF=6√3이므로 넓이는 ½×9×6√3=27√3입니다. 따라서 √3의 계수는 27입니다."
      },
      "en": {
        "prompt": "In equilateral triangle ABC with side length 12, place AB horizontally with C above AB. Let D be the midpoint of BC, and let E be the foot of the perpendicular from D to AB. E lies on segment AB. Find the coefficient of √3 in the area of triangle ACE.",
        "hint": "Find the altitude of the equilateral triangle using a 30°-60°-90° right triangle. Then subtract the area of triangle BEC from the area of triangle ABC.",
        "working": "1. Let F be the foot of the perpendicular from C to AB. Since F is the midpoint of AB, AF=6. Right triangle ACF is a 30°-60°-90° triangle, so CF=6√3.\n2. Since D is the midpoint of BC, BD=6. Right triangle BDE has hypotenuse 6 and angle DBE equal to 60°, so its 30°-60°-90° side lengths give BE=3 and DE=3√3. Thus AE=12−3=9.\n3. The area of ABC is ½×12×6√3=36√3, and the area of BEC is ½×3×6√3=9√3. Therefore the area of ACE is 36√3−9√3=27√3.\n4. Check directly: triangle ACE has base AE=9 and altitude CF=6√3, so its area is ½×9×6√3=27√3. The coefficient of √3 is 27."
      },
      "zh-Hans": {
        "prompt": "在边长为12的正三角形ABC中，令AB水平且C位于AB上方。D是BC的中点，E是从D向AB作垂线的垂足，且E在线段AB上。求三角形ACE面积中√3的系数。",
        "hint": "先用30°-60°-90°直角三角形求正三角形的高，再用三角形ABC的面积减去三角形BEC的面积。",
        "working": "1. 设C向AB作垂线的垂足为F。F是AB的中点，所以AF=6。直角三角形ACF是30°-60°-90°三角形，因此CF=6√3。\n2. D是BC的中点，所以BD=6。直角三角形BDE的斜边为6，且∠DBE=60°。根据30°-60°-90°三角形的边长关系，BE=3、DE=3√3，因此AE=12−3=9。\n3. 三角形ABC的面积为½×12×6√3=36√3，三角形BEC的面积为½×3×6√3=9√3。因此三角形ACE的面积为36√3−9√3=27√3。\n4. 直接检验：三角形ACE的底边AE=9，高CF=6√3，所以面积为½×9×6√3=27√3。因此√3的系数是27。"
      }
    }
  },
  {
    "number": 21,
    "answer": "25",
    "tags": [
      "paper-folding",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 꼭짓점이 A=(0,0), B=(10,0), C=(10,8), D=(0,8)인 직사각형 종이가 있다. 왼쪽 아래 꼭짓점 A를 위쪽 변의 점 P=(6,8)에 포개도록 접는다. 접힌 자국이 아래쪽 변과 만나는 점을 X라 할 때, X의 x좌표의 3배를 구하라.",
        "hint": "접힌 자국 위의 점은 접기 전의 A와 접힌 뒤의 P까지 거리가 같다. 따라서 자국은 선분 AP의 수직이등분선이다.",
        "working": "1. A가 P로 포개지므로 접힌 자국 위의 점은 A와 P에서 같은 거리에 있습니다. 따라서 접힌 자국은 선분 AP의 수직이등분선입니다.\n2. AP의 중점은 M=(3,4)이고, AP의 기울기는 8/6=4/3입니다. 그러므로 접힌 자국의 기울기는 −3/4입니다.\n3. 접힌 자국의 방정식은 y−4=−(3/4)(x−3)입니다. 아래쪽 변에서는 y=0이므로 −4=−(3/4)(x−3), 따라서 x=25/3입니다. 문제에서 묻는 값은 3x이므로 3x=25입니다.\n4. 확인하면 X=(25/3,0)에서 XA²=625/9이고 XP²=(7/3)²+8²=625/9입니다. 두 거리가 같고 0≤25/3≤10이므로 X는 아래쪽 변 위에 있습니다."
      },
      "en": {
        "prompt": "A rectangular sheet has vertices A=(0,0), B=(10,0), C=(10,8), and D=(0,8), in that order. It is folded so the lower-left corner A lands on P=(6,8) on the top edge. The crease meets the bottom edge at X. Find three times the x-coordinate of X.",
        "hint": "Every point on the crease is equally distant from A and its image P. Thus the crease is the perpendicular bisector of segment AP.",
        "working": "1. Folding A onto P makes every point on the crease equally distant from A and P. Therefore the crease is the perpendicular bisector of AP.\n2. The midpoint of AP is M=(3,4), and the slope of AP is 8/6=4/3. The crease has perpendicular slope −3/4.\n3. Its equation is y−4=−(3/4)(x−3). On the bottom edge y=0, so −4=−(3/4)(x−3), giving x=25/3.\n4. Check: at X=(25/3,0), XA²=625/9 and XP²=(7/3)²+8²=625/9. The distances agree, and 0≤25/3≤10, so X lies on the bottom edge."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，一张长方形纸的顶点依次为 A=(0,0)、B=(10,0)、C=(10,8)、D=(0,8)。把左下角 A 折到上边上的点 P=(6,8)。折痕与下边交于 X。求 X 横坐标的3倍。",
        "hint": "折痕上的点到折叠前的 A 和折叠后的 P 距离相等，所以折痕是线段 AP 的垂直平分线。",
        "working": "1. 把 A 折到 P 后，折痕上的每一点到 A、P 的距离相等。因此折痕是 AP 的垂直平分线。\n2. AP 的中点是 M=(3,4)，AP 的斜率为 8/6=4/3，所以折痕的斜率为 −3/4。\n3. 折痕方程为 y−4=−(3/4)(x−3)。在下边上 y=0，因此 −4=−(3/4)(x−3)，解得 x=25/3。题目所求为 3x=25。\n4. 检验：X=(25/3,0) 时，XA²=625/9，XP²=(7/3)²+8²=625/9。两段距离相等，且 0≤25/3≤10，所以 X 确实在下边上。"
      }
    }
  },
  {
    "number": 22,
    "answer": "22",
    "tags": [
      "inclusion-exclusion",
      "permutations",
      "basic-probability"
    ],
    "version": {
      "ko": {
        "prompt": "다섯 명의 학생에게 1번부터 5번까지 표시된 서로 다른 봉투를 무작위로 하나씩 나누어 준다. 모든 배정 순서는 똑같이 가능하다. 미리 정한 세 학생 가운데 적어도 한 명이 자기 번호와 같은 봉투를 받을 확률을 기약분수 p/q로 나타낼 때, p+q를 구하라.",
        "hint": "전체 배정은 순열로 세고, 지정한 학생들 중 정확히 어떤 k명이 자기 봉투를 받는지의 사건을 포함배제로 합치세요.",
        "working": "1. 다섯 봉투의 배정은 모두 5!=120가지 순열이며, 모두 같은 확률입니다.\n2. 지정한 학생 중 정해진 k명이 자기 봉투를 받도록 하면, 나머지 5−k개 봉투는 (5−k)!가지로 배정됩니다. 그런 k명을 고르는 방법은 C(3,k)가지입니다.\n3. 포함배제 원리에 따라 적어도 한 명이 맞는 배정 수는 C(3,1)4!−C(3,2)3!+C(3,3)2!=72−18+2=56입니다.\n4. 따라서 확률은 56/120=7/15이므로 p=7, q=15입니다. 따라서 p+q=22입니다. 확인하면 이 사건의 여사건은 120−56=64가지이고, 56+64=120으로 전체 순열 수와 맞습니다."
      },
      "en": {
        "prompt": "Five students are randomly assigned the five distinct envelopes labeled 1 through 5, one each, with all assignments equally likely. What is p+q if the probability that at least one of three specified students receives the envelope with their own number is p/q in lowest terms?",
        "hint": "Count all assignments as permutations, then use inclusion-exclusion for the events that specified students receive their own envelopes.",
        "working": "1. The five envelopes can be assigned in 5!=120 permutations, all equally likely.\n2. If a specified set of k designated students each receives their own envelope, the remaining 5−k envelopes can be assigned in (5−k)! ways. There are C(3,k) ways to choose those k students.\n3. By inclusion-exclusion, the number with at least one correct match is C(3,1)4!−C(3,2)3!+C(3,3)2!=72−18+2=56.\n4. The probability is 56/120=7/15, so p=7 and q=15. Thus p+q=22. Check: the complementary assignments number 120−56=64, and 56+64=120, the total number of permutations."
      },
      "zh-Hans": {
        "prompt": "将标有1至5的五个不同信封随机各分给一名学生，每人恰好一个，且所有分配方式等可能。事先指定其中三名学生，至少有一人拿到与自己编号相同的信封的概率写成最简分数 p/q，求 p+q。",
        "hint": "把全部分配看作排列，再对指定学生拿到自己信封的事件使用容斥原理。",
        "working": "1. 五个信封的分配共有 5!=120 种排列，且每种等可能。\n2. 若指定的 k 名学生都拿到自己的信封，剩下的 5−k 个信封可分配为 (5−k)! 种；选出这 k 名学生有 C(3,k) 种方法。\n3. 由容斥原理，至少有一人拿对的分配数为 C(3,1)4!−C(3,2)3!+C(3,3)2!=72−18+2=56。\n4. 所求概率为 56/120=7/15，因此 p=7、q=15，p+q=22。检验：其余分配有 120−56=64 种，且 56+64=120，正好是全部排列数。"
      }
    }
  },
  {
    "number": 23,
    "answer": "36",
    "tags": [
      "geometric-probability",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "0≤x≤10, 0≤y≤10인 정사각형 안에서 점 하나를 균일하게 무작위로 고른다. |x−y|≤2일 확률을 백분율로 나타내라.",
        "hint": "확률은 조건을 만족하는 영역의 넓이를 정사각형 전체 넓이로 나눈 값입니다. 먼저 반대 조건이 만드는 두 모서리 삼각형을 살펴보세요.",
        "working": "1. 점을 균일하게 고르므로 구하는 확률은 조건을 만족하는 넓이를 전체 정사각형 넓이 10×10=100으로 나눈 값입니다.\n2. 조건을 만족하지 않는 곳은 x−y>2 또는 y−x>2인 두 모서리 영역입니다. 각 영역은 직각변 길이가 8인 직각삼각형입니다.\n3. 각 삼각형의 넓이는 8×8/2=32이므로 조건을 만족하는 넓이는 100−2×32=36입니다. 확률은 36/100=9/25=36%입니다.\n4. 확인하면 제외 영역의 넓이는 64이므로 두 영역의 확률을 합치면 64/100이고, 36/100+64/100=1입니다."
      },
      "en": {
        "prompt": "Choose a point uniformly at random from the square 0≤x≤10, 0≤y≤10. Express the probability that |x−y|≤2 as a percentage.",
        "hint": "For a uniform point, probability is favorable area divided by the whole square's area. First examine the two corner triangles where the opposite inequality holds.",
        "working": "1. A uniform point is selected, so the probability is the favorable area divided by the square's total area, 10×10=100.\n2. The unfavorable region is where x−y>2 or y−x>2. These are two corner right triangles, each with legs of length 8.\n3. Each triangle has area 8×8/2=32, so the favorable area is 100−2×32=36. The probability is 36/100=9/25=36%.\n4. Check: the excluded area is 64, so the favorable and excluded probabilities add to 36/100+64/100=1."
      },
      "zh-Hans": {
        "prompt": "在满足 0≤x≤10、0≤y≤10 的正方形内均匀随机选取一点。求 |x−y|≤2 的概率，并用百分数表示。",
        "hint": "均匀选点的概率等于符合条件的面积除以整个正方形的面积。先看不满足条件时形成的两个角落三角形。",
        "working": "1. 点在正方形内均匀选取，所以所求概率是符合条件的面积除以正方形总面积 10×10=100。\n2. 不符合条件的区域满足 x−y>2 或 y−x>2，是两个角落里的直角三角形，每个三角形的直角边长都是8。\n3. 每个三角形的面积为 8×8/2=32，因此符合条件的面积为 100−2×32=36。概率为 36/100=9/25=36%。\n4. 检验：排除区域面积为64，所以符合与不符合的概率相加为 36/100+64/100=1。"
      }
    }
  },
  {
    "number": 24,
    "answer": "7",
    "tags": [
      "combinatorial-game"
    ],
    "version": {
      "ko": {
        "prompt": "세 더미에 각각 7개, 12개, 18개의 돌이 있다. 두 사람이 번갈아 한 더미에서만 돌을 하나 이상 가져가며, 마지막 돌을 가져간 사람이 이긴다. 첫 사람이 이길 수 있도록 첫 수에 가장 큰 더미에서 가져가야 하는 돌은 몇 개인가?",
        "hint": "님 게임에서는 더미 크기의 비트별 XOR이 0이 되도록 상대에게 넘기는 것이 핵심입니다. 현재 XOR을 구한 뒤 한 더미의 크기를 바꾸어 보세요.",
        "working": "1. 이 규칙은 보통 님 게임입니다. 더미 크기의 XOR이 0인 상태에서는 어느 한 더미를 바꾸면 XOR이 0이 아니게 되고, 0이 아닌 상태에서는 한 더미를 줄여 XOR을 0으로 만들 수 있습니다. 따라서 첫 수로 XOR 0을 만들어야 합니다.\n2. 현재 XOR은 7⊕12⊕18=25입니다. 한 더미의 크기를 h⊕25로 바꾸면 전체 XOR이 0이 됩니다. 7⊕25=30과 12⊕25=21은 원래 더미보다 크지만, 18⊕25=11은 더 작습니다.\n3. 그러므로 18개 더미를 11개로 줄여야 하며, 가져갈 돌은 18−11=7개입니다.\n4. 확인하면 남은 더미는 7, 12, 11이고 7⊕12⊕11=0입니다. 첫 사람은 이 수를 둔 뒤 상대가 어떻게 움직여도 다시 XOR 0을 만들 수 있어 이길 수 있습니다."
      },
      "en": {
        "prompt": "Three piles contain 7, 12, and 18 stones. Two players take turns removing one or more stones from exactly one pile, and the player who takes the last stone wins. How many stones should the first player remove from the largest pile to make a winning opening move?",
        "hint": "In normal Nim, the key is to leave a position whose pile sizes have bitwise XOR 0. Find the current XOR and test changing one pile.",
        "working": "1. This is normal Nim. From a position with XOR 0, any move changes one pile and makes the XOR nonzero; from a nonzero position, a pile can be reduced to make the XOR 0. So the opening move should leave XOR 0.\n2. The current XOR is 7⊕12⊕18=25. Replacing a pile h by h⊕25 makes the total XOR 0. The targets 7⊕25=30 and 12⊕25=21 are too large, but 18⊕25=11 is smaller than 18.\n3. Reduce the largest pile from 18 stones to 11 stones, removing 18−11=7 stones.\n4. Check: the piles become 7, 12, and 11, and 7⊕12⊕11=0. From there, whatever the other player does, the first player can restore XOR 0 and force a win."
      },
      "zh-Hans": {
        "prompt": "三个石子堆分别有7、12、18颗石子。两人轮流从其中一堆拿走至少一颗石子，每次只能选一堆；拿走最后一颗石子的人获胜。为了让先手的开局能够保证获胜，他应从最大的一堆拿走多少颗？",
        "hint": "在普通尼姆游戏中，关键是把各堆数量的按位异或变成0留给对手。先求当前异或值，再尝试改变一堆的数量。",
        "working": "1. 这是普通尼姆游戏。若各堆数量的异或为0，任何一步只改变一堆都会使异或不为0；若异或不为0，则可以减少某一堆使异或变成0。因此先手应把异或变成0。\n2. 当前异或值为 7⊕12⊕18=25。把某堆 h 改为 h⊕25 后，总异或就会变成0。7⊕25=30 和 12⊕25=21 都比原堆大，但 18⊕25=11 小于18。\n3. 所以要把最大的一堆从18颗减到11颗，拿走 18−11=7 颗。\n4. 检验：剩下的三堆为7、12、11，且 7⊕12⊕11=0。之后无论对手怎样走，先手都能再把异或变为0并保证获胜。"
      }
    }
  },
  {
    "number": 25,
    "answer": "127",
    "tags": [
      "lattice-point",
      "floor-and-ceiling-functions"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 x,y에 대하여 1≤x≤100, 5y>2x, 7y<3x를 만족하는 순서쌍 (x,y)는 모두 몇 개인가?",
        "hint": "x를 고정하면 가능한 y의 처음과 끝은 바닥 함수와 천장 함수로 나타낼 수 있습니다. 분모 5와 7의 최소공배수인 35를 기준으로 x를 묶어 보세요.",
        "working": "1. x를 고정하면 y는 2x/5보다 큰 첫 정수부터 3x/7보다 작은 마지막 정수까지입니다. 따라서 개수는 ⌈3x/7⌉−⌊2x/5⌋−1입니다. 두 끝의 부등식이 모두 엄격하므로 이 식이 맞습니다.\n2. x=35k+r (r=1,…,35)로 쓰면 개수는 k+cᵣ이고, cᵣ=⌈3r/7⌉−⌊2r/5⌋−1입니다. 3r/7−2r/5=r/35≤1이므로 cᵣ는 0 또는 1입니다. cᵣ=1인 r은 12, 17, 19, 22, 24, 26, 27, 29, 31, 32, 33, 34이므로 한 묶음의 개수 합은 35k+12입니다.\n3. x=1부터 70까지는 k=0,1인 두 묶음이므로 합은 12+47=59입니다. x=71부터 100까지는 k=2이고 r=1,…,30입니다. 이 범위에서 cᵣ=1인 r은 12, 17, 19, 22, 24, 26, 27, 29의 8개이므로 합은 2×30+8=68입니다.\n4. 전체 개수는 59+68=127입니다. 확인하면 x=100일 때 y는 41 또는 42이고 둘 다 조건을 만족하며, y=43은 위쪽 부등식을 만족하지 않습니다."
      },
      "en": {
        "prompt": "How many ordered pairs of positive integers (x,y) satisfy 1≤x≤100, 5y>2x, and 7y<3x?",
        "hint": "For fixed x, floor and ceiling functions give the first and last allowable integers y. Group x-values using 35, the least common multiple of 5 and 7.",
        "working": "1. Fix x. The first integer y above 2x/5 and the last integer below 3x/7 show that the count is ⌈3x/7⌉−⌊2x/5⌋−1. Both inequalities are strict, so neither boundary integer is included.\n2. Write x=35k+r, where r=1,…,35. The count becomes k+cᵣ, where cᵣ=⌈3r/7⌉−⌊2r/5⌋−1. Since 3r/7−2r/5=r/35≤1, cᵣ is 0 or 1. It is 1 for r=12, 17, 19, 22, 24, 26, 27, 29, 31, 32, 33, 34, so a complete block sums to 35k+12.\n3. The blocks x=1 through 70 have k=0 and 1, contributing 12+47=59. For x=71 through 100, k=2 and r=1,…,30; eight of those residues give cᵣ=1, so this partial block contributes 2×30+8=68.\n4. The total is 59+68=127. Check: when x=100, y can be 41 or 42, and both satisfy the inequalities; y=43 fails the upper bound."
      },
      "zh-Hans": {
        "prompt": "满足 1≤x≤100、5y>2x 且 7y<3x 的正整数有序对 (x,y) 有多少个？",
        "hint": "固定 x 后，可用向下取整函数和向上取整函数表示最小、最大的可取 y。按 35 分组 x，因为 35 是 5 和 7 的最小公倍数。",
        "working": "1. 固定 x。大于 2x/5 的第一个整数 y，以及小于 3x/7 的最后一个整数 y，给出个数 ⌈3x/7⌉−⌊2x/5⌋−1。两个不等式都是严格的，所以边界整数都不计入。\n2. 令 x=35k+r，其中 r=1,…,35。个数变成 k+cᵣ，其中 cᵣ=⌈3r/7⌉−⌊2r/5⌋−1。因为 3r/7−2r/5=r/35≤1，cᵣ只能是0或1。cᵣ=1的 r 为12、17、19、22、24、26、27、29、31、32、33、34，所以完整一组的总数是35k+12。\n3. x=1到70对应 k=0、1两组，合计12+47=59。x=71到100对应 k=2、r=1,…,30；其中有8个 r 使 cᵣ=1，所以这一组剩余部分有 2×30+8=68 个。\n4. 总数是59+68=127。检验：x=100时 y可取41或42，二者都满足不等式；y=43则不满足上界。"
      }
    }
  }
];
  const bank=Object.freeze(Object.fromEntries(items.map(item=>[item.number,Object.freeze(item)])));
  function forPaper(program,year,form){
    if(program==='amc10'&&Number(year)===2021&&String(form||'').toUpperCase()==='B') return bank;
    return previous?.forPaper(program,year,form)||null;
  }
  const api=Object.freeze({forPaper});
  root.GFIELDAMCItemPractice=api;
  if(typeof module==='object'&&module.exports) module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
