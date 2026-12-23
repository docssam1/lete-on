// GFIELD-authored, item-specific analogous practice linked to 2021 AMC 12A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "65",
    "tags": [
      "exponent",
      "order-of-operations"
    ],
    "version": {
      "ko": {
        "prompt": "3² + 2³ × (5 − 2)² − 4²의 값을 구하여라.",
        "hint": "거듭제곱과 괄호를 먼저 계산한 뒤, 곱셈과 덧셈·뺄셈을 차례로 하세요.",
        "working": "1. 거듭제곱과 괄호를 계산하면 9 + 8 × 9 − 16이다.\n2. 곱셈을 하면 9 + 72 − 16이다.\n3. 덧셈과 뺄셈을 왼쪽부터 계산하면 65이다."
      },
      "en": {
        "prompt": "Evaluate 3² + 2³ × (5 − 2)² − 4².",
        "hint": "Evaluate the powers and parentheses first, then do multiplication before addition and subtraction.",
        "working": "1. Evaluating the powers and parentheses gives 9 + 8 × 9 − 16.\n2. Multiplying gives 9 + 72 − 16.\n3. Evaluating addition and subtraction from left to right gives 65."
      },
      "zh-Hans": {
        "prompt": "求 3² + 2³ × (5 − 2)² − 4² 的值。",
        "hint": "先计算乘方和括号内的部分，再做乘法，最后做加减。",
        "working": "1. 先计算乘方和括号内的部分，得到 9 + 8 × 9 − 16。\n2. 先做乘法，得到 9 + 72 − 16。\n3. 从左到右做加减，结果是 65。"
      }
    }
  },
  {
    "number": 2,
    "answer": "6",
    "tags": [
      "radical",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "√(14 + 6√5) + √(14 − 6√5)의 값을 구하여라.",
        "hint": "각 근호 안의 식을 (a + b)² 또는 (a − b)² 꼴로 나타내어 보세요.",
        "working": "1. 14 + 6√5 = (3 + √5)²이고, 14 − 6√5 = (3 − √5)²이다.\n2. 3 − √5 > 0이므로 두 제곱근의 값은 각각 3 + √5와 3 − √5이다.\n3. 두 값을 더하면 (3 + √5) + (3 − √5) = 6이다."
      },
      "en": {
        "prompt": "Find the value of √(14 + 6√5) + √(14 − 6√5).",
        "hint": "Try writing each expression under a radical as a square of the form (a + b)² or (a − b)².",
        "working": "1. We have 14 + 6√5 = (3 + √5)² and 14 − 6√5 = (3 − √5)².\n2. Since 3 − √5 > 0, the two principal square roots are 3 + √5 and 3 − √5.\n3. Their sum is (3 + √5) + (3 − √5) = 6."
      },
      "zh-Hans": {
        "prompt": "求 √(14 + 6√5) + √(14 − 6√5) 的值。",
        "hint": "试着把每个根号内的式子写成 (a + b)² 或 (a − b)² 的形式。",
        "working": "1. 14 + 6√5 = (3 + √5)²，14 − 6√5 = (3 − √5)²。\n2. 因为 3 − √5 > 0，所以两个算术平方根分别是 3 + √5 和 3 − √5。\n3. 两者之和为 (3 + √5) + (3 − √5) = 6。"
      }
    }
  },
  {
    "number": 3,
    "answer": "74",
    "tags": [
      "place-value",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "두 자리 양의 정수의 십의 자리 숫자와 일의 자리 숫자의 합은 11이다. 두 자리 숫자를 맞바꾸어 만든 수는 원래 수보다 27 작다. 원래 정수를 구하여라.",
        "hint": "십의 자리 숫자를 t, 일의 자리 숫자를 u라 하고 두 수를 각각 10t + u, 10u + t로 나타내세요.",
        "working": "1. 십의 자리 숫자를 t, 일의 자리 숫자를 u라 하면 t + u = 11이다.\n2. 원래 수와 숫자를 맞바꾼 수의 차는 (10t + u) − (10u + t) = 27이므로 9(t − u) = 27, 즉 t − u = 3이다.\n3. 두 식을 풀면 t = 7, u = 4이다.\n4. 원래 수는 10t + u = 74이다."
      },
      "en": {
        "prompt": "The tens digit and ones digit of a two-digit positive integer sum to 11. Interchanging the digits gives a number 27 less than the original. Find the original integer.",
        "hint": "Let t be the tens digit and u the ones digit, and write the two numbers as 10t + u and 10u + t.",
        "working": "1. Let t be the tens digit and u the ones digit. Then t + u = 11.\n2. The original number minus the number with its digits interchanged is (10t + u) − (10u + t) = 27, so 9(t − u) = 27 and t − u = 3.\n3. Solving the two equations gives t = 7 and u = 4.\n4. The original integer is 10t + u = 74."
      },
      "zh-Hans": {
        "prompt": "一个两位正整数的十位数字与个位数字之和是 11。交换这两个数字后得到的数比原数小 27。求原数。",
        "hint": "设十位数字为 t，个位数字为 u，把两个数分别写成 10t + u 和 10u + t。",
        "working": "1. 设十位数字为 t，个位数字为 u，则 t + u = 11。\n2. 原数减去交换数字后得到的数为 (10t + u) − (10u + t) = 27，因此 9(t − u) = 27，即 t − u = 3。\n3. 解这两个方程，得到 t = 7、u = 4。\n4. 原数为 10t + u = 74。"
      }
    }
  },
  {
    "number": 4,
    "answer": "14",
    "tags": [
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "학생 Mira, Noah, Lina의 사물함 번호는 각각 14, 27, 35이다. 셋 중 정확히 한 명이 표식을 가져갔고, 다음 세 문장 중 정확히 하나만 참이다.\nMira: “Noah가 표식을 가져갔다.”\nNoah: “나는 표식을 가져가지 않았다.”\nLina: “Mira는 표식을 가져가지 않았다.”\n표식을 가져간 학생의 사물함 번호를 구하여라.",
        "hint": "표식을 가져간 사람이 각 학생이라고 가정하고, 참인 문장의 수를 세어 보세요.",
        "working": "1. Mira가 가져갔다고 하면 Mira의 문장은 거짓, Noah의 문장은 참, Lina의 문장은 거짓이므로 참인 문장은 하나이다.\n2. Noah가 가져갔다고 하면 세 문장의 진릿값은 참, 거짓, 참이므로 참인 문장은 둘이다.\n3. Lina가 가져갔다고 하면 세 문장의 진릿값은 거짓, 참, 참이므로 참인 문장은 둘이다.\n4. 조건을 만족하는 사람은 Mira뿐이므로 사물함 번호는 14이다."
      },
      "en": {
        "prompt": "Mira, Noah, and Lina have locker numbers 14, 27, and 35, respectively. Exactly one of them took a token, and exactly one of the following statements is true.\nMira: “Noah took the token.”\nNoah: “I did not take the token.”\nLina: “Mira did not take the token.”\nFind the locker number of the student who took the token.",
        "hint": "Consider each student in turn as the one who took the token, and count the true statements.",
        "working": "1. If Mira took it, Mira’s statement is false, Noah’s is true, and Lina’s is false, so exactly one statement is true.\n2. If Noah took it, the statements are true, false, true, so two are true.\n3. If Lina took it, the statements are false, true, true, so two are true.\n4. Only Mira satisfies the condition, so her locker number is 14."
      },
      "zh-Hans": {
        "prompt": "学生 Mira、Noah 和 Lina 的储物柜号码分别是 14、27 和 35。三人中恰有一人拿走了标记物，并且以下三句话中恰有一句为真。\nMira：“Noah 拿走了标记物。”\nNoah：“我没有拿走标记物。”\nLina：“Mira 没有拿走标记物。”\n求拿走标记物的学生的储物柜号码。",
        "hint": "依次假设每一名学生拿走了标记物，并数一数有几句话为真。",
        "working": "1. 若是 Mira 拿走的，那么 Mira 的话为假、Noah 的话为真、Lina 的话为假，恰有一句为真。\n2. 若是 Noah 拿走的，三句话依次为真、假、真，共有两句为真。\n3. 若是 Lina 拿走的，三句话依次为假、真、真，也有两句为真。\n4. 只有 Mira 符合条件，所以她的储物柜号码是 14。"
      }
    }
  },
  {
    "number": 5,
    "answer": "2",
    "tags": [
      "repeating-decimal",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "x가 다음 방정식을 만족한다.\n0.272727… × x + 0.181818… = 0.727272…\n각 소수에서 반복되는 숫자 묶음은 각각 27, 18, 72이다. x의 값을 구하여라.",
        "hint": "각 순환소수를 100배 한 값에서 원래 값을 빼 보세요.",
        "working": "1. a = 0.272727…이라 하면 100a = 27.272727…이므로 99a = 27, 따라서 a = 3/11이다.\n2. 같은 방법으로 0.181818… = 2/11, 0.727272… = 8/11이다.\n3. 이를 방정식에 대입하면 (3/11)x + 2/11 = 8/11이다.\n4. 양변에 11을 곱해 3x + 2 = 8을 얻으므로 x = 2이다."
      },
      "en": {
        "prompt": "Let x satisfy the equation\n0.272727… × x + 0.181818… = 0.727272…\nThe repeating blocks in the decimals are 27, 18, and 72, respectively. Find x.",
        "hint": "Subtract each repeating decimal from the value obtained by multiplying it by 100.",
        "working": "1. Let a = 0.272727… . Then 100a = 27.272727…, so 99a = 27 and a = 3/11.\n2. By the same method, 0.181818… = 2/11 and 0.727272… = 8/11.\n3. Substituting into the equation gives (3/11)x + 2/11 = 8/11.\n4. Multiplying by 11 gives 3x + 2 = 8, so x = 2."
      },
      "zh-Hans": {
        "prompt": "设 x 满足方程\n0.272727… × x + 0.181818… = 0.727272…\n这三个小数的循环节依次是 27、18、72。求 x。",
        "hint": "把每个循环小数乘以 100，再用所得的数减去原数。",
        "working": "1. 设 a = 0.272727…。那么 100a = 27.272727…，所以 99a = 27，得到 a = 3/11。\n2. 用同样的方法可得 0.181818… = 2/11，0.727272… = 8/11。\n3. 代入方程，得到 (3/11)x + 2/11 = 8/11。\n4. 两边乘以 11，得到 3x + 2 = 8，所以 x = 2。"
      }
    }
  },
  {
    "number": 6,
    "answer": "7/15",
    "tags": [
      "basic-probability",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "상자에는 빨간색과 파란색 바둑돌만 들어 있다. 빨간 돌의 개수를 r, 파란 돌의 개수를 b라 할 때, 2r+b=14이고 r+2b=16이다. 돌 두 개를 비복원으로 무작위 선택한다. 두 돌의 색이 같을 확률을 기약분수로 구하시오.",
        "hint": "먼저 연립방정식을 풀어 각 색의 돌 개수를 구하세요.",
        "working": "1. 연립방정식 2r+b=14, r+2b=16을 풀면 r=4, b=6이다.\n2. 같은 색 돌 두 개를 고르는 경우는 빨간 돌에서 2개를 고르는 6가지와 파란 돌에서 2개를 고르는 15가지, 모두 21가지이다.\n3. 전체 돌 10개에서 2개를 고르는 경우는 45가지이다.\n4. 구하는 확률은 21/45=7/15이다."
      },
      "en": {
        "prompt": "A box contains only red and blue counters. If r is the number of red counters and b is the number of blue counters, then 2r+b=14 and r+2b=16. Two counters are selected uniformly at random without replacement. Find the probability that they have the same color, as a reduced fraction.",
        "hint": "First solve the system to find the number of counters of each color.",
        "working": "1. Solving 2r+b=14 and r+2b=16 gives r=4 and b=6.\n2. There are 6 ways to choose two red counters and 15 ways to choose two blue counters, for 21 same-color pairs.\n3. There are 45 ways to choose any two of the 10 counters.\n4. The probability is 21/45=7/15."
      },
      "zh-Hans": {
        "prompt": "盒子里只有红色和蓝色棋子。设红色棋子有 r 个，蓝色棋子有 b 个，已知 2r+b=14 且 r+2b=16。随机不放回地取出两枚棋子。求两枚棋子颜色相同的概率，并将答案写成最简分数。",
        "hint": "先解方程组，求出两种颜色棋子的数量。",
        "working": "1. 解方程组 2r+b=14 和 r+2b=16，得 r=4，b=6。\n2. 选出两枚红色棋子有 6 种方法，选出两枚蓝色棋子有 15 种方法，因此同色的选法共 21 种。\n3. 从 10 枚棋子中任取两枚共有 45 种方法。\n4. 所求概率为 21/45=7/15。"
      }
    }
  },
  {
    "number": 7,
    "answer": "541/5",
    "tags": [
      "algebraic-manipulation",
      "factoring",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "모든 실수 x에 대하여 E=3x(12-x)-2(x-4)²+5의 최댓값을 구하시오. 답은 기약분수 또는 정수로 쓰시오.",
        "hint": "t=x-6으로 두고 E를 완전제곱식으로 정리하세요.",
        "working": "1. t=x-6으로 두면 x(12-x)=36-t²이고 x-4=t+2이다.\n2. 따라서 E=3(36-t²)-2(t+2)²+5=105-5t²-8t이다.\n3. 이차항과 일차항에서 −5를 묶고 완전제곱식을 만들면 E=541/5−5(t+4/5)²이다.\n4. 제곱항은 0 이하의 값을 더하므로 최댓값은 541/5이며, t=-4/5일 때 달성된다."
      },
      "en": {
        "prompt": "For all real x, find the maximum value of E=3x(12-x)-2(x-4)²+5. Give the answer as a reduced fraction or an integer.",
        "hint": "Set t=x-6 and rewrite E as a completed square.",
        "working": "1. Set t=x-6. Then x(12-x)=36-t² and x-4=t+2.\n2. Thus E=3(36-t²)-2(t+2)²+5=105-5t²-8t.\n3. Factor −5 out of the quadratic and linear terms, then complete the square to get E=541/5−5(t+4/5)².\n4. The squared term is nonnegative, so the maximum is 541/5, attained when t=-4/5."
      },
      "zh-Hans": {
        "prompt": "对于所有实数 x，求 E=3x(12-x)-2(x-4)²+5 的最大值。答案写成最简分数或整数。",
        "hint": "设 t=x-6，再把 E 配方成完全平方形式。",
        "working": "1. 设 t=x-6，则 x(12-x)=36-t²，且 x-4=t+2。\n2. 因此 E=3(36-t²)-2(t+2)²+5=105-5t²-8t。\n3. 从二次项和一次项中提出 −5，再配方，得 E=541/5−5(t+4/5)²。\n4. 平方项非负，所以最大值为 541/5，在 t=-4/5 时取得。"
      }
    }
  },
  {
    "number": 8,
    "answer": "1",
    "tags": [
      "parity",
      "recursion",
      "pattern-recognition"
    ],
    "version": {
      "ko": {
        "prompt": "a₀=0으로 두고, 모든 정수 n≥0에 대하여 aₙ₊₁=aₙ²+3n+2로 수열을 정의한다. a₂₀₂₆을 2로 나누었을 때의 나머지를 구하시오.",
        "hint": "수열의 값 자체 대신 2로 나눈 나머지의 반복을 살펴보세요.",
        "working": "1. aₙ을 2로 나눈 나머지를 pₙ이라 하자. 정수 a에 대해 a²≡a (mod 2)이고 3n+2≡n (mod 2)이므로 pₙ₊₁≡pₙ+n (mod 2)이다.\n2. p₀=0에서 시작하면 p₁=0, p₂=1, p₃=1, p₄=0이다.\n3. 네 번의 변화량을 더하면 n+(n+1)+(n+2)+(n+3)=4n+6은 짝수이므로 pₙ₊₄=pₙ이다. 나머지는 4개마다 반복된다.\n4. 2026을 4로 나눈 나머지는 2이므로 p₂₀₂₆=p₂=1이다."
      },
      "en": {
        "prompt": "Let a₀=0, and for every integer n≥0 define aₙ₊₁=aₙ²+3n+2. Find the remainder when a₂₀₂₆ is divided by 2.",
        "hint": "Track the remainders modulo 2 rather than the values of the sequence.",
        "working": "1. Let pₙ be the remainder when aₙ is divided by 2. For every integer a, a²≡a (mod 2), and 3n+2≡n (mod 2), so pₙ₊₁≡pₙ+n (mod 2).\n2. Starting with p₀=0 gives p₁=0, p₂=1, p₃=1, and p₄=0.\n3. Over four steps, the total change is n+(n+1)+(n+2)+(n+3)=4n+6, which is even. Thus pₙ₊₄=pₙ, so the remainders repeat every four terms.\n4. Since 2026 leaves remainder 2 when divided by 4, p₂₀₂₆=p₂=1."
      },
      "zh-Hans": {
        "prompt": "设 a₀=0，并对每个整数 n≥0 定义 aₙ₊₁=aₙ²+3n+2。求 a₂₀₂₆ 除以 2 所得的余数。",
        "hint": "只跟踪数列各项除以 2 的余数，不必计算各项本身。",
        "working": "1. 设 pₙ 为 aₙ 除以 2 的余数。对任意整数 a，都有 a²≡a (mod 2)，且 3n+2≡n (mod 2)，所以 pₙ₊₁≡pₙ+n (mod 2)。\n2. 从 p₀=0 开始，得到 p₁=0、p₂=1、p₃=1、p₄=0。\n3. 连续四步的变化量之和为 n+(n+1)+(n+2)+(n+3)=4n+6，是偶数。因此 pₙ₊₄=pₙ，余数每四项重复。\n4. 2026 除以 4 的余数是 2，所以 p₂₀₂₆=p₂=1。"
      }
    }
  },
  {
    "number": 9,
    "answer": "175/264",
    "tags": [
      "difference-of-squares",
      "telescoping"
    ],
    "version": {
      "ko": {
        "prompt": "S를 정수 k가 1부터 10까지 변할 때 각 항 1/(k²+2k)를 더한 값이라고 하자. S를 기약분수로 구하시오.",
        "hint": "분모를 두 제곱수의 차로 나타낸 뒤 부분분수로 나누세요.",
        "working": "1. k²+2k=(k+1)²-1=k(k+2)이므로 분모를 차의 제곱식으로 나타낼 수 있다.\n2. 각 항은 1/[k(k+2)]=(1/2)(1/k-1/(k+2))로 쓸 수 있다.\n3. 더하면 중간 항들이 소거되어 S=(1/2)(1+1/2-1/11-1/12)이다.\n4. 괄호 안은 175/132이므로 S=175/264이다."
      },
      "en": {
        "prompt": "Let S be the sum of 1/(k²+2k) as the integer k runs from 1 through 10. Find S as a reduced fraction.",
        "hint": "Write the denominator as a difference of squares, then use partial fractions.",
        "working": "1. Since k²+2k=(k+1)²-1=k(k+2), the denominator can be written as a difference of squares.\n2. Each term satisfies 1/[k(k+2)]=(1/2)(1/k-1/(k+2)).\n3. Summing cancels the middle terms, giving S=(1/2)(1+1/2-1/11-1/12).\n4. The quantity in parentheses is 175/132, so S=175/264."
      },
      "zh-Hans": {
        "prompt": "设 S 为整数 k 从 1 到 10 时各项 1/(k²+2k) 的和。求 S，并将答案写成最简分数。",
        "hint": "把分母写成平方差，再用部分分式拆分。",
        "working": "1. 因为 k²+2k=(k+1)²-1=k(k+2)，分母可以写成平方差的形式。\n2. 每一项都可写成 1/[k(k+2)]=(1/2)(1/k-1/(k+2))。\n3. 求和时中间各项相消，得到 S=(1/2)(1+1/2-1/11-1/12)。\n4. 括号内的值为 175/132，因此 S=175/264。"
      }
    }
  },
  {
    "number": 10,
    "answer": "2/5",
    "tags": [
      "cone",
      "similarity",
      "power-scaling-of-length-area-and-volume"
    ],
    "version": {
      "ko": {
        "prompt": "서로 닮은 작은 원뿔과 큰 원뿔이 있다. 작은 원뿔의 밑면 반지름과 높이는 각각 6 cm와 8 cm이고, 큰 원뿔의 밑면 반지름과 높이는 각각 15 cm와 20 cm이다. 각 원뿔의 전체 겉넓이는 밑면을 포함한다. 작은 원뿔의 (부피 ÷ 전체 겉넓이)를 큰 원뿔의 (부피 ÷ 전체 겉넓이)로 나눈 값을 구하시오.",
        "hint": "닮음비가 길이, 넓이, 부피에 각각 어떤 거듭제곱으로 적용되는지 이용하세요.",
        "working": "1. 큰 원뿔에서 작은 원뿔로의 길이 비는 6/15=8/20=2/5이다.\n2. 닮은 입체에서 넓이 비는 길이 비의 제곱이므로 겉넓이의 비는 (2/5)²이다.\n3. 부피 비는 길이 비의 세제곱이므로 부피의 비는 (2/5)³이다.\n4. 구하는 값은 부피의 비를 겉넓이의 비로 나눈 값이므로 (2/5)³ ÷ (2/5)²=2/5이다."
      },
      "en": {
        "prompt": "A small cone and a large cone are similar. The small cone has base radius 6 cm and height 8 cm; the large cone has base radius 15 cm and height 20 cm. Each cone's total surface area includes its base. Find the small cone's (volume ÷ total surface area) divided by the large cone's (volume ÷ total surface area).",
        "hint": "Use the powers by which similarity scales lengths, areas, and volumes.",
        "working": "1. The linear scale factor from the large cone to the small cone is 6/15=8/20=2/5.\n2. For similar solids, area scales as the square of the length factor, so the surface-area ratio is (2/5)².\n3. Volume scales as the cube of the length factor, so the volume ratio is (2/5)³.\n4. The requested value is the volume ratio divided by the surface-area ratio: (2/5)³ ÷ (2/5)²=2/5."
      },
      "zh-Hans": {
        "prompt": "一个小圆锥与一个大圆锥相似。小圆锥的底面半径和高分别为 6 cm 和 8 cm；大圆锥的底面半径和高分别为 15 cm 和 20 cm。每个圆锥的总表面积都包括底面。求“小圆锥的（体积 ÷ 总表面积）”除以“大圆锥的（体积 ÷ 总表面积）”所得的值。",
        "hint": "利用相似变换对长度、面积和体积分别按几次幂缩放。",
        "working": "1. 从大圆锥到小圆锥的长度比为 6/15=8/20=2/5。\n2. 相似立体的面积按长度比的平方缩放，所以表面积之比为 (2/5)²。\n3. 体积按长度比的立方缩放，所以体积之比为 (2/5)³。\n4. 所求值是体积之比除以表面积之比，即 (2/5)³ ÷ (2/5)²=2/5。"
      }
    }
  },
  {
    "number": 11,
    "answer": "72",
    "tags": [
      "reflection-geometry",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 A=(2,5), B=(8,3)이고 P는 직선 y=1 위의 임의의 점이다. AP+PB의 가능한 최솟값의 제곱을 구하여라.",
        "hint": "A를 직선 y=1에 대하여 대칭이동해 보자.",
        "working": "1. A를 직선 y=1에 대하여 반사한 점을 A'라 두면 A'=(2,-3)이다.\n2. P가 y=1 위에 있으므로 AP=A'P이고, 따라서 AP+PB=A'P+PB이다.\n3. 삼각부등식에 의해 A'P+PB≥A'B이다. 선분 A'B의 양 끝점의 y좌표는 -3과 3이므로 이 선분은 y=1과 만나며, 교점에서 등호가 성립한다.\n4. 따라서 최솟값의 제곱은 A'B²=(8-2)²+(3-(-3))²=72이다."
      },
      "en": {
        "prompt": "In the coordinate plane, A=(2,5), B=(8,3), and P may be any point on the line y=1. Find the square of the minimum possible value of AP+PB.",
        "hint": "Reflect A across the line y=1.",
        "working": "1. Reflect A across y=1 to obtain A'=(2,-3).\n2. Since P lies on y=1, AP=A'P, so AP+PB=A'P+PB.\n3. By the triangle inequality, A'P+PB≥A'B. The endpoint y-coordinates of segment A'B are -3 and 3, so it intersects y=1; equality holds at that intersection.\n4. The square of the minimum is therefore A'B²=(8-2)²+(3-(-3))²=72."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，A=(2,5)，B=(8,3)，P可取直线 y=1 上的任意一点。求 AP+PB 的最小可能值的平方。",
        "hint": "将 A 关于直线 y=1 作对称点。",
        "working": "1. 将 A 关于 y=1 反射，得到 A'=(2,-3)。\n2. 因为 P 在 y=1 上，所以 AP=A'P，从而 AP+PB=A'P+PB。\n3. 根据三角不等式，A'P+PB≥A'B。线段 A'B 两端点的 y 坐标分别为 -3 和 3，所以它与 y=1 相交；在交点处等号成立。\n4. 因此最小值的平方为 A'B²=(8-2)²+(3-(-3))²=72。"
      }
    }
  },
  {
    "number": 12,
    "answer": "7/4",
    "tags": [
      "vietas-formulas",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 p(x)=x³-3x²-2x+4의 세 근을 중복도를 포함하여 a, b, c라 하자. 1/(a²)+1/(b²)+1/(c²)의 값을 구하여라.",
        "hint": "근들의 역수의 합과 쌍별 곱의 합을 비에타 정리로 구해 보자.",
        "working": "1. 비에타 정리에 의해 a+b+c=3, ab+bc+ca=-2, abc=-4이다.\n2. 따라서 1/a+1/b+1/c=(ab+bc+ca)/(abc)=1/2이고, 1/(ab)+1/(bc)+1/(ca)=(a+b+c)/(abc)=-3/4이다.\n3. 제곱의 합은 합의 제곱에서 쌍별 곱의 두 배를 뺀 값이므로, 구하는 값은 (1/2)²-2(-3/4)=7/4이다."
      },
      "en": {
        "prompt": "Let a, b, and c be the three roots, counted with multiplicity, of the polynomial p(x)=x³-3x²-2x+4. Find 1/(a²)+1/(b²)+1/(c²).",
        "hint": "Use Vieta’s formulas to find the sum and pairwise-product sum of the reciprocals of the roots.",
        "working": "1. By Vieta’s formulas, a+b+c=3, ab+bc+ca=-2, and abc=-4.\n2. Thus 1/a+1/b+1/c=(ab+bc+ca)/(abc)=1/2, while 1/(ab)+1/(bc)+1/(ca)=(a+b+c)/(abc)=-3/4.\n3. The sum of the squares equals the square of the sum minus twice the sum of pairwise products. Hence the requested value is (1/2)²-2(-3/4)=7/4."
      },
      "zh-Hans": {
        "prompt": "设多项式 p(x)=x³-3x²-2x+4 的三个根（按重数计）为 a、b、c。求 1/(a²)+1/(b²)+1/(c²)。",
        "hint": "先用韦达定理求根的倒数之和及两两乘积之和。",
        "working": "1. 根据韦达定理，a+b+c=3，ab+bc+ca=-2，abc=-4。\n2. 因此 1/a+1/b+1/c=(ab+bc+ca)/(abc)=1/2，而 1/(ab)+1/(bc)+1/(ca)=(a+b+c)/(abc)=-3/4。\n3. 平方和等于和的平方减去两倍的两两乘积之和，所以所求为 (1/2)²-2(-3/4)=7/4。"
      }
    }
  },
  {
    "number": 13,
    "answer": "-7/25",
    "tags": [
      "de-moivres-theorem",
      "complex-number"
    ],
    "version": {
      "ko": {
        "prompt": "0°<θ<90°이고 cos θ=1/√5, sin θ=2/√5인 각 θ를 잡는다. 허수단위 i에 대하여 z=cos θ+i sin θ라 할 때, z⁴의 실수부를 구하여라.",
        "hint": "먼저 두 배각의 사인과 코사인을 구하자.",
        "working": "1. cos 2θ=cos²θ-sin²θ=1/5-4/5=-3/5이고, sin 2θ=2 sin θ cos θ=4/5이다.\n2. 드무아브르 정리에 의해 z⁴=cos 4θ+i sin 4θ이므로 z⁴의 실수부는 cos 4θ이다.\n3. 따라서 cos 4θ=cos² 2θ-sin² 2θ=9/25-16/25=-7/25이다."
      },
      "en": {
        "prompt": "Let θ be an angle with 0°<θ<90°, cos θ=1/√5, and sin θ=2/√5. Let i be the imaginary unit and set z=cos θ+i sin θ. Find the real part of z⁴.",
        "hint": "First find the sine and cosine of twice the angle.",
        "working": "1. cos 2θ=cos²θ-sin²θ=1/5-4/5=-3/5, and sin 2θ=2 sin θ cos θ=4/5.\n2. By De Moivre’s theorem, z⁴=cos 4θ+i sin 4θ, so the real part of z⁴ is cos 4θ.\n3. Therefore cos 4θ=cos² 2θ-sin² 2θ=9/25-16/25=-7/25."
      },
      "zh-Hans": {
        "prompt": "设角 θ 满足 0°<θ<90°、cos θ=1/√5、sin θ=2/√5。令 i 为虚数单位，z=cos θ+i sin θ。求 z⁴ 的实部。",
        "hint": "先求二倍角的正弦和余弦。",
        "working": "1. cos 2θ=cos²θ-sin²θ=1/5-4/5=-3/5，sin 2θ=2 sin θ cos θ=4/5。\n2. 根据棣莫弗定理，z⁴=cos 4θ+i sin 4θ，所以 z⁴ 的实部为 cos 4θ。\n3. 因此 cos 4θ=cos² 2θ-sin² 2θ=9/25-16/25=-7/25。"
      }
    }
  },
  {
    "number": 14,
    "answer": "45",
    "tags": [
      "logarithm",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "정수 k가 1부터 8까지의 값을 가질 때, 분자가 k+2이고 분모가 k인 분수의 밑이 2인 로그를 모두 더한 값을 S라 하자. 2의 S제곱을 구하여라.",
        "hint": "로그의 합을 곱으로 바꾸어 약분해 보자.",
        "working": "1. 로그의 합의 성질에 의해 2^S는 각 로그의 진수들을 곱한 값이다.\n2. 따라서 2^S는 k=1부터 8까지의 (k+2)/k를 모두 곱한 값이다.\n3. 이 곱은 (3×4×5×6×7×8×9×10)/(1×2×3×4×5×6×7×8)이다.\n4. 공통 인수를 약분하면 2^S=(9×10)/(1×2)=45이다."
      },
      "en": {
        "prompt": "For each integer k from 1 through 8, take the base-2 logarithm of the fraction with numerator k+2 and denominator k, and let S be the sum of these eight logarithms. Find 2 raised to the power S.",
        "hint": "Turn the sum of logarithms into a product and cancel common factors.",
        "working": "1. By the product rule for logarithms, 2^S is the product of all the logarithm arguments.\n2. Thus 2^S is the product of (k+2)/k for k from 1 through 8.\n3. This product is (3×4×5×6×7×8×9×10)/(1×2×3×4×5×6×7×8).\n4. Canceling common factors gives 2^S=(9×10)/(1×2)=45."
      },
      "zh-Hans": {
        "prompt": "对每个从 1 到 8 的整数 k，取分子为 k+2、分母为 k 的分数的以 2 为底的对数，并将这八个对数相加，记为 S。求 2 的 S 次方。",
        "hint": "将对数之和化为乘积，再约去公因数。",
        "working": "1. 根据对数的乘积法则，2^S 等于所有对数真数的乘积。\n2. 因此 2^S 等于 k 从 1 到 8 时所有 (k+2)/k 的乘积。\n3. 这个乘积为 (3×4×5×6×7×8×9×10)/(1×2×3×4×5×6×7×8)。\n4. 约去公因数后，2^S=(9×10)/(1×2)=45。"
      }
    }
  },
  {
    "number": 15,
    "answer": "8128",
    "tags": [
      "roots-of-unity",
      "combinations",
      "binomial-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 배지 15개 중 일부를 골라 한 묶음을 만든다. 고른 배지 수를 4로 나눈 나머지가 2가 되도록 하는 묶음은 모두 몇 개인가?",
        "hint": "4제곱근 단위로 크기가 4로 나눈 나머지 2인 경우만 골라내자.",
        "working": "1. 허수단위 i를 쓰면, 크기가 j인 묶음을 세는 식 ¼(1+i^(j-2)+i^(2(j-2))+i^(3(j-2)))은 j를 4로 나눈 나머지가 2일 때 1이고, 그 외에는 0이다.\n2. 크기 j인 묶음은 C(15,j)개이다. 이 식을 모든 묶음에 대해 더하고 이항정리를 적용하면 N=¼ × (r=0,1,2,3에 대한 i^(−2r)(1+i^r)¹⁵의 합)=¼[2¹⁵−(1+i)¹⁵+0−(1−i)¹⁵]이다.\n3. (1+i)²=2i이므로 (1+i)¹⁵=(2i)⁷(1+i)=128(1−i)이고, 켤레식 (1−i)¹⁵=128(1+i)이다.\n4. 따라서 N=¼[32768−128(1−i)−128(1+i)]=¼×32512=8128이다."
      },
      "en": {
        "prompt": "Choose a subset of 15 distinct badges to form a group. How many groups have a number of badges that leaves a remainder of 2 when divided by 4?",
        "hint": "Use fourth roots of unity to select only group sizes congruent to 2 modulo 4.",
        "working": "1. Let i be the imaginary unit. For a group of size j, the expression ¼(1+i^(j-2)+i^(2(j-2))+i^(3(j-2))) is 1 when j leaves remainder 2 upon division by 4, and 0 otherwise.\n2. There are C(15,j) groups of size j. Summing the filter over all groups and applying the binomial theorem gives N=¼ times the sum, for r=0,1,2,3, of i^(−2r)(1+i^r)¹⁵ = ¼[2¹⁵−(1+i)¹⁵+0−(1−i)¹⁵].\n3. Since (1+i)²=2i, (1+i)¹⁵=(2i)⁷(1+i)=128(1−i), and its conjugate is (1−i)¹⁵=128(1+i).\n4. Thus N=¼[32768−128(1−i)−128(1+i)]=¼×32512=8128."
      },
      "zh-Hans": {
        "prompt": "从 15 枚互不相同的徽章中选出若干枚组成一组。所选徽章数量除以 4 的余数为 2 的组共有多少组？",
        "hint": "用四次单位根筛出数量除以 4 余 2 的组。",
        "working": "1. 设 i 为虚数单位。对于一组大小为 j 的组，式子 ¼(1+i^(j-2)+i^(2(j-2))+i^(3(j-2))) 在 j 除以 4 余 2 时等于 1，其余情况等于 0。\n2. 大小为 j 的组有 C(15,j) 组。对所有组求和并应用二项式定理，得到 N=¼ 乘以 r=0、1、2、3 时 i^(−2r)(1+i^r)¹⁵ 的和，即 N=¼[2¹⁵−(1+i)¹⁵+0−(1−i)¹⁵]。\n3. 因为 (1+i)²=2i，所以 (1+i)¹⁵=(2i)⁷(1+i)=128(1−i)，其共轭式为 (1−i)¹⁵=128(1+i)。\n4. 因此 N=¼[32768−128(1−i)−128(1+i)]=¼×32512=8128。"
      }
    }
  },
  {
    "number": 16,
    "answer": "25/2",
    "tags": [
      "triangular-number",
      "median-data"
    ],
    "version": {
      "ko": {
        "prompt": "k번째 삼각수 T_k를 k(k+1)/2로 정의한다. 자료에는 T_1, T_2, ..., T_n이 각각 한 번씩 들어 있으며, n은 양의 정수이다. 자료의 합이 120일 때 이 자료의 중앙값를 구하여라. 자료의 개수가 짝수이면 중앙값는 크기순으로 가운데 두 값의 산술평균으로 정의한다.",
        "hint": "처음 n개의 삼각수의 합을 이용해 n을 구한 뒤 가운데 두 값을 찾으세요.",
        "working": "1. 첫 여덟 삼각수는 1, 3, 6, 10, 15, 21, 28, 36이다.\n2. 이 여덟 수의 합은 120이다. 삼각수는 양수이므로 항을 더할수록 합이 커진다. 따라서 n=8이다.\n3. 자료는 T_1부터 T_8까지이며, 가운데 두 값은 T_4=10과 T_5=15이다.\n4. 중앙값는 (10+15)/2=25/2이다."
      },
      "en": {
        "prompt": "Define the kth triangular number by T_k = k(k+1)/2. A data set contains each of T_1, T_2, ..., T_n exactly once, where n is a positive integer. The sum of the data values is 120. Find the median of the data set. If the data set has an even number of values, define its median as the arithmetic mean of the two middle values when the data are arranged in increasing order.",
        "hint": "Use the sum of the first n triangular numbers to find n, then identify the middle values.",
        "working": "1. The first eight triangular numbers are 1, 3, 6, 10, 15, 21, 28, 36.\n2. These eight numbers sum to 120. Every term is positive, so the sum strictly increases with n. Hence n=8.\n3. The data are T_1 through T_8, whose two middle values are T_4=10 and T_5=15.\n4. The median is (10+15)/2=25/2."
      },
      "zh-Hans": {
        "prompt": "定义第 k 个三角数 T_k=k(k+1)/2。一个数据集恰好各包含 T_1、T_2、……、T_n 一次，其中 n 是正整数。已知这些数据的和为 120，求其中位数。若数据个数为偶数，则中位数定义为按从小到大排列后中间两个数的算术平均数。",
        "hint": "先用前 n 个三角数的和求出 n，再找出中间的数。",
        "working": "1. 前八个三角数是 1、3、6、10、15、21、28、36。\n2. 这八个数的和是 120。由于每一项都是正数，和随 n 增大而严格增大，所以 n=8。\n3. 数据是 T_1 到 T_8，其中间两个数是 T_4=10 和 T_5=15。\n4. 中位数为 (10+15)/2=25/2。"
      }
    }
  },
  {
    "number": 17,
    "answer": "54",
    "tags": [
      "coordinate-geometry",
      "trapezoid",
      "similarity"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 A=(0,0), B=(18,0), C=(14,10), D=(2,10)인 사각형 ABCD가 있다. AB와 CD는 평행하며, 두 대각선 AC와 BD는 P에서 만난다. 삼각형 ABP의 넓이를 구하여라.",
        "hint": "대각선이 만드는 삼각형들의 닮음비로 P에서 두 밑변까지의 거리를 구하세요.",
        "working": "1. 좌표에서 AB=18, CD=12이고, 두 평행선 AB와 CD 사이의 거리는 10이다.\n2. 삼각형 ABP와 CDP는 닮음이므로 P에서 AB까지의 거리 h_1과 P에서 CD까지의 거리 h_2의 비는 h_1:h_2=AB:CD=3:2이다.\n3. P는 두 평행선 사이에 있으므로 h_1+h_2=10이다. 따라서 h_1=6이다.\n4. 삼각형 ABP의 넓이는 (1/2)·18·6=54이다."
      },
      "en": {
        "prompt": "In the coordinate plane, let A=(0,0), B=(18,0), C=(14,10), and D=(2,10). The quadrilateral ABCD has AB parallel to CD, and its diagonals AC and BD intersect at P. Find the area of triangle ABP.",
        "hint": "Use the similarity of the triangles formed by the diagonals to find P’s distances from the two bases.",
        "working": "1. From the coordinates, AB=18, CD=12, and the distance between the parallel lines AB and CD is 10.\n2. Triangles ABP and CDP are similar, so the distances h_1 and h_2 from P to AB and CD satisfy h_1:h_2=AB:CD=3:2.\n3. P lies between the parallel lines, so h_1+h_2=10. Thus h_1=6.\n4. The area of triangle ABP is (1/2)·18·6=54."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，设 A=(0,0)、B=(18,0)、C=(14,10)、D=(2,10)。四边形 ABCD 满足 AB 平行于 CD，对角线 AC 与 BD 交于 P。求三角形 ABP 的面积。",
        "hint": "利用对角线形成的两个三角形相似，求出 P 到两条底边的距离。",
        "working": "1. 由坐标可得 AB=18、CD=12，平行直线 AB 与 CD 之间的距离为 10。\n2. 三角形 ABP 与三角形 CDP 相似，因此 P 到 AB、CD 的距离 h_1、h_2 满足 h_1:h_2=AB:CD=3:2。\n3. P 位于两条平行线之间，所以 h_1+h_2=10，从而 h_1=6。\n4. 三角形 ABP 的面积为 (1/2)·18·6=54。"
      }
    }
  },
  {
    "number": 18,
    "answer": "22",
    "tags": [
      "functional-equation",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수에서 정수로 가는 함수 f가 모든 양의 정수 m,n에 대해 f(mn)=f(m)+f(n)을 만족한다. 또한 f(12)=7, f(18)=8, f(25)=10이다. f(2160)을 구하여라.",
        "hint": "소수의 거듭제곱에서 함수값이 어떻게 되는지 먼저 구한 다음, 주어진 수를 소인수분해하세요.",
        "working": "1. f(1)=f(1·1)=2f(1)이므로 f(1)=0이고, 반복 적용하면 f(p^k)=k f(p)이다.\n2. a=f(2), b=f(3), c=f(5)라 두면 12=2²·3, 18=2·3², 25=5²에서 2a+b=7, a+2b=8, 2c=10을 얻는다.\n3. 앞의 두 식을 풀면 a=2, b=3이고, 세 번째 식에서 c=5이다.\n4. 2160=2⁴·3³·5이므로 f(2160)=4a+3b+c=8+9+5=22이다."
      },
      "en": {
        "prompt": "A function f from the positive integers to the integers satisfies f(mn)=f(m)+f(n) for all positive integers m,n. Also, f(12)=7, f(18)=8, and f(25)=10. Find f(2160).",
        "hint": "First determine how f behaves on powers of primes, then factor the given numbers into primes.",
        "working": "1. Since f(1)=f(1·1)=2f(1), we have f(1)=0; repeated use of the equation gives f(p^k)=k f(p).\n2. Let a=f(2), b=f(3), and c=f(5). From 12=2²·3, 18=2·3², and 25=5², we get 2a+b=7, a+2b=8, and 2c=10.\n3. Solving the first two equations gives a=2 and b=3, while the third gives c=5.\n4. Since 2160=2⁴·3³·5, f(2160)=4a+3b+c=8+9+5=22."
      },
      "zh-Hans": {
        "prompt": "函数 f 将正整数映射到整数，并且对任意正整数 m、n 都满足 f(mn)=f(m)+f(n)。另已知 f(12)=7、f(18)=8、f(25)=10。求 f(2160)。",
        "hint": "先确定 f 在素数幂上的规律，再将所给整数分解为素数幂。",
        "working": "1. 因为 f(1)=f(1·1)=2f(1)，所以 f(1)=0；反复使用函数方程可得 f(p^k)=k f(p)。\n2. 设 a=f(2)、b=f(3)、c=f(5)。由 12=2²·3、18=2·3²、25=5²，得到 2a+b=7、a+2b=8、2c=10。\n3. 解前两个方程得 a=2、b=3；由第三个方程得 c=5。\n4. 因为 2160=2⁴·3³·5，所以 f(2160)=4a+3b+c=8+9+5=22。"
      }
    }
  },
  {
    "number": 19,
    "answer": "79/128",
    "tags": [
      "trigonometric-identity",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "실수 각 θ에 대해 sin θ + cos θ = 1/2이다. sin⁵ θ + cos⁵ θ의 값을 구하여라.",
        "hint": "sin θ cos θ를 먼저 구하고, 두 수의 거듭제곱합 점화식을 사용하세요.",
        "working": "1. x=sin θ, y=cos θ라 두고 p=x+y=1/2, q=xy라 하자. p²=x²+y²+2q=1+2q이므로 q=−3/8이다.\n2. x와 y는 t²−pt+q=0의 두 근이므로, S_k=x^k+y^k라 하면 S_k=pS_{k−1}−qS_{k−2}이다.\n3. S_0=2, S_1=p에서 점화식을 적용하면 S_5=p⁵−5qp³+5q²p이다.\n4. 대입하면 S_5=1/32+15/64+45/128=79/128이다."
      },
      "en": {
        "prompt": "For a real angle θ, suppose sin θ + cos θ = 1/2. Find the value of sin⁵ θ + cos⁵ θ.",
        "hint": "First find sin θ cos θ, then use a recurrence for the sums of powers of two numbers.",
        "working": "1. Let x=sin θ, y=cos θ, p=x+y=1/2, and q=xy. Since p²=x²+y²+2q=1+2q, we get q=−3/8.\n2. The numbers x and y are roots of t²−pt+q=0. Thus, if S_k=x^k+y^k, then S_k=pS_{k−1}−qS_{k−2}.\n3. Starting with S_0=2 and S_1=p, the recurrence gives S_5=p⁵−5qp³+5q²p.\n4. Substitution yields S_5=1/32+15/64+45/128=79/128."
      },
      "zh-Hans": {
        "prompt": "设 θ 是实数角，且 sin θ + cos θ = 1/2。求 sin⁵ θ + cos⁵ θ 的值。",
        "hint": "先求 sin θ cos θ，再使用两个数的幂和递推关系。",
        "working": "1. 设 x=sin θ、y=cos θ、p=x+y=1/2、q=xy。因为 p²=x²+y²+2q=1+2q，所以 q=−3/8。\n2. x、y 是方程 t²−pt+q=0 的两个根。因此若 S_k=x^k+y^k，则 S_k=pS_{k−1}−qS_{k−2}。\n3. 从 S_0=2、S_1=p 开始应用递推式，得到 S_5=p⁵−5qp³+5q²p。\n4. 代入可得 S_5=1/32+15/64+45/128=79/128。"
      }
    }
  },
  {
    "number": 20,
    "answer": "340",
    "tags": [
      "parabola",
      "distance-formula",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "직선 y=4x+1과 포물선 y=x²가 서로 다른 두 점 U, V에서 만난다. 선분 UV의 길이의 제곱을 구하여라.",
        "hint": "교점의 x좌표를 직접 구하지 말고, 근과 계수의 관계로 합과 곱을 구하세요.",
        "working": "1. 교점의 x좌표 r, s는 x²−4x−1=0의 두 근이므로, 근과 계수의 관계에 따라 r+s=4, rs=−1이다.\n2. 포물선 위의 두 점은 U=(r,r²), V=(s,s²)이다.\n3. 거리 공식으로 UV²=(r−s)²+(r²−s²)²=(r−s)²[1+(r+s)²]이다.\n4. (r−s)²=(r+s)²−4rs=16+4=20이므로 UV²=20(1+16)=340이다."
      },
      "en": {
        "prompt": "The line y=4x+1 intersects the parabola y=x² at two distinct points U and V. Find the square of the length of segment UV.",
        "hint": "Use the sum and product of the intersection x-coordinates from Vieta’s formulas instead of finding them individually.",
        "working": "1. The intersection x-coordinates r and s are the roots of x²−4x−1=0, so Vieta’s formulas give r+s=4 and rs=−1.\n2. The two points on the parabola are U=(r,r²) and V=(s,s²).\n3. By the distance formula, UV²=(r−s)²+(r²−s²)²=(r−s)²[1+(r+s)²].\n4. Since (r−s)²=(r+s)²−4rs=16+4=20, we get UV²=20(1+16)=340."
      },
      "zh-Hans": {
        "prompt": "直线 y=4x+1 与抛物线 y=x² 相交于不同的两点 U、V。求线段 UV 长度的平方。",
        "hint": "利用韦达定理求交点横坐标的和与积，不必分别求出两个横坐标。",
        "working": "1. 交点的横坐标 r、s 是方程 x²−4x−1=0 的两个根，因此由韦达定理，r+s=4、rs=−1。\n2. 抛物线上的两点为 U=(r,r²)、V=(s,s²)。\n3. 根据距离公式，UV²=(r−s)²+(r²−s²)²=(r−s)²[1+(r+s)²]。\n4. 因为 (r−s)²=(r+s)²−4rs=16+4=20，所以 UV²=20(1+16)=340。"
      }
    }
  },
  {
    "number": 21,
    "answer": "32/5",
    "tags": [
      "ellipse",
      "complex-number",
      "system-of-equations"
    ],
    "version": {
      "ko": {
        "prompt": "복소수 z가 다음 두 조건을 모두 만족한다. z에서 실수 3과 −3까지의 거리의 합은 10이고, z와 z의 켤레복소수의 합은 6이다. 가능한 두 z 사이의 거리를 구하여라.",
        "hint": "먼저 거리의 합 조건이 나타내는 타원의 방정식을 구하자.",
        "working": "1. 두 초점이 3과 −3이고 거리의 합이 10이므로 타원의 중심은 원점, 반장축의 길이는 5, 초점 거리 c는 3이다. 따라서 b²=5²−3²=16이고 타원의 방정식은 x²/25+y²/16=1이다.\n2. z=x+yi라 두면 z와 켤레복소수의 합은 2x이므로 2x=6, 즉 x=3이다.\n3. 타원 방정식에 x=3을 대입하면 y²=16×(1−9/25)=256/25이므로 가능한 z는 3+(16/5)i와 3−(16/5)i이다.\n4. 두 복소수 사이의 거리는 허수부 차의 절댓값이므로 32/5이다."
      },
      "en": {
        "prompt": "A complex number z satisfies both conditions: the sum of its distances to 3 and −3 is 10, and z plus its complex conjugate is 6. Find the distance between the two possible values of z.",
        "hint": "First find the ellipse equation given by the distance-sum condition.",
        "working": "1. The foci are 3 and −3, and the distance sum is 10. Thus the ellipse is centered at the origin, its semimajor axis is 5, and its focal distance c is 3. Hence b²=5²−3²=16, so its equation is x²/25+y²/16=1.\n2. Write z=x+yi. The sum of z and its conjugate is 2x, so 2x=6 and x=3.\n3. Substituting x=3 into the ellipse equation gives y²=16×(1−9/25)=256/25. Thus the possible values are 3+(16/5)i and 3−(16/5)i.\n4. Their distance is the absolute difference of their imaginary parts, which is 32/5."
      },
      "zh-Hans": {
        "prompt": "复数 z 满足以下两个条件：z 到实数 3 和 −3 的距离之和为 10；z 与其共轭复数之和为 6。求这两个可能的 z 之间的距离。",
        "hint": "先求距离和条件所确定的椭圆方程。",
        "working": "1. 两个焦点是 3 和 −3，距离和为 10，所以椭圆的中心在原点，半长轴为 5，焦距 c 为 3。因此 b²=5²−3²=16，椭圆方程为 x²/25+y²/16=1。\n2. 设 z=x+yi。z 与其共轭复数之和为 2x，所以 2x=6，即 x=3。\n3. 将 x=3 代入椭圆方程，得 y²=16×(1−9/25)=256/25。因此 z 的两个可能值为 3+(16/5)i 和 3−(16/5)i。\n4. 两个复数之间的距离是它们虚部之差的绝对值，即 32/5。"
      }
    }
  },
  {
    "number": 22,
    "answer": "40",
    "tags": [
      "roots-of-unity",
      "polynomial",
      "vietas-formulas"
    ],
    "version": {
      "ko": {
        "prompt": "ω를 원시 5차 단위근이라 하고, 최고차항의 계수가 1인 5차 다항식 P(x)의 다섯 근이 2+ωᵏ (k=0,1,2,3,4)라고 하자. P(x)의 x³의 계수를 구하여라.",
        "hint": "근들의 합과 제곱의 합을 구한 뒤 비에타 공식을 쓰자.",
        "working": "1. 1, ω, ω², ω³, ω⁴는 5차 단위근 전체이므로 그 합은 0이다. 또한 ω²도 원시 5차 단위근이므로 1, ω², ω⁴, ω⁶, ω⁸의 합도 0이다.\n2. 근을 rₖ=2+ωᵏ라 두면 모든 근의 합은 10이고, 근의 제곱의 합은 5×4+4×0+0=20이다.\n3. 두 근씩 곱한 항의 합은 ((근의 합)²−근의 제곱의 합)/2이므로 (100−20)/2=40이다.\n4. 비에타 공식에 따라 이 값은 5차 다항식 P(x)의 x³의 계수이므로 답은 40이다."
      },
      "en": {
        "prompt": "Let ω be a primitive fifth root of unity, and let the five roots of the monic quintic P(x) be 2+ωᵏ for k=0,1,2,3,4. Find the coefficient of x³ in P(x).",
        "hint": "Find the sum of the roots and the sum of their squares, then use Vieta's formulas.",
        "working": "1. The numbers 1, ω, ω², ω³, ω⁴ are all the fifth roots of unity, so their sum is 0. Also, ω² is primitive, so the sum of 1, ω², ω⁴, ω⁶, ω⁸ is 0.\n2. Let the roots be rₖ=2+ωᵏ. Their sum is 10, and the sum of their squares is 5×4+4×0+0=20.\n3. The sum of the products of roots taken two at a time is ((sum of roots)²−sum of squares of roots)/2, which is (100−20)/2=40.\n4. By Vieta's formulas, this is the coefficient of x³ in the monic quintic P(x), so the answer is 40."
      },
      "zh-Hans": {
        "prompt": "设 ω 是一个原始五次单位根，首一五次多项式 P(x) 的五个根为 2+ωᵏ，其中 k=0,1,2,3,4。求 P(x) 中 x³ 的系数。",
        "hint": "先求根的和与根的平方和，再使用韦达定理。",
        "working": "1. 1、ω、ω²、ω³、ω⁴ 是全部五次单位根，因此它们的和为 0。ω² 也是原始五次单位根，所以 1、ω²、ω⁴、ω⁶、ω⁸ 的和也为 0。\n2. 设根为 rₖ=2+ωᵏ，则所有根的和为 10，根的平方和为 5×4+4×0+0=20。\n3. 两两相乘所得各项之和为（根的和的平方−根的平方和）除以 2，即 (100−20)/2=40。\n4. 根据韦达定理，这正是首一五次多项式 P(x) 中 x³ 的系数，所以答案是 40。"
      }
    }
  },
  {
    "number": 23,
    "answer": "1/5",
    "tags": [
      "recursive-probability",
      "random-walk"
    ],
    "version": {
      "ko": {
        "prompt": "정수선 위의 토큰이 2에서 출발한다. 매 단계마다 서로 독립적으로 오른쪽으로 한 칸 갈 확률은 1/3, 왼쪽으로 한 칸 갈 확률은 2/3이다. 토큰이 0이나 4에 도달하면 이동을 멈춘다. 토큰이 0보다 먼저 4에 도달할 확률을 기약분수로 구하여라.",
        "hint": "위치 j에서 먼저 4에 도달할 확률을 pⱼ로 두고 한 단계 뒤를 살펴보자.",
        "working": "1. pⱼ를 위치 j에서 출발해 4에 0보다 먼저 도달할 확률이라 두면 p₀=0, p₄=1이고, 1≤j≤3일 때 pⱼ=(1/3)pⱼ₊₁+(2/3)pⱼ₋₁이다.\n2. dⱼ=pⱼ−pⱼ₋₁라 두면 점화식에서 dⱼ₊₁=2dⱼ를 얻는다. 따라서 d₂=2d₁, d₃=4d₁, d₄=8d₁이다.\n3. d₁+d₂+d₃+d₄=p₄−p₀=1이므로 15d₁=1, 즉 d₁=1/15이다.\n4. 시작 위치 2에서의 확률은 p₂=d₁+d₂=3d₁=1/5이다."
      },
      "en": {
        "prompt": "A token starts at 2 on the integer line. At each step, independently, it moves one unit to the right with probability 1/3 and one unit to the left with probability 2/3. It stops when it reaches 0 or 4. Find, as a reduced fraction, the probability that it reaches 4 before 0.",
        "hint": "Let pⱼ be the probability of reaching 4 before 0 from position j, and condition on the next step.",
        "working": "1. Let pⱼ be the probability of reaching 4 before 0 when starting at j. Then p₀=0, p₄=1, and for 1≤j≤3, pⱼ=(1/3)pⱼ₊₁+(2/3)pⱼ₋₁.\n2. Set dⱼ=pⱼ−pⱼ₋₁. The recurrence gives dⱼ₊₁=2dⱼ, so d₂=2d₁, d₃=4d₁, and d₄=8d₁.\n3. Since d₁+d₂+d₃+d₄=p₄−p₀=1, we get 15d₁=1, so d₁=1/15.\n4. From starting position 2, the probability is p₂=d₁+d₂=3d₁=1/5."
      },
      "zh-Hans": {
        "prompt": "一个棋子从整数线上的位置 2 出发。每一步中，它独立地以 1/3 的概率向右移动一格，以 2/3 的概率向左移动一格。棋子到达 0 或 4 时停止。求棋子先到达 4 而不是 0 的概率，并将答案写成最简分数。",
        "hint": "设 pⱼ 为从位置 j 出发先到达 4 的概率，并按第一步分类。",
        "working": "1. 设 pⱼ 为从位置 j 出发先到达 4 而不是 0 的概率。于是 p₀=0、p₄=1；当 1≤j≤3 时，pⱼ=(1/3)pⱼ₊₁+(2/3)pⱼ₋₁。\n2. 令 dⱼ=pⱼ−pⱼ₋₁。由递推关系得 dⱼ₊₁=2dⱼ，因此 d₂=2d₁、d₃=4d₁、d₄=8d₁。\n3. 因为 d₁+d₂+d₃+d₄=p₄−p₀=1，所以 15d₁=1，即 d₁=1/15。\n4. 从位置 2 出发的概率为 p₂=d₁+d₂=3d₁=1/5。"
      }
    }
  },
  {
    "number": 24,
    "answer": "75",
    "tags": [
      "law-of-sines",
      "radical-axis",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 O=(0,0), P=(10,0)이다. x축 위쪽의 점 A가 ∠AOP=30°, ∠OPA=60°를 만족한다. O를 중심으로 하고 A를 지나는 원과 P를 중심으로 하고 A를 지나는 원의 다른 교점을 B라 하자. AB²을 구하여라.",
        "hint": "삼각형 OAP에서 사인 법칙으로 반지름을 구한 뒤 두 원의 방정식을 빼 보자.",
        "working": "1. 삼각형 OAP에서 ∠OAP=90°이다. 사인 법칙으로 OA=10sin60°=5√3, PA=10sin30°=5이므로 두 원의 반지름 제곱은 각각 75와 25이다.\n2. 두 원의 방정식은 x²+y²=75, (x−10)²+y²=25이다. 두 식을 빼면 근축은 x=7.5이다.\n3. x=7.5를 첫 번째 원의 방정식에 대입하면 교점에서 y²=75−7.5²=18.75이다. 두 원의 중심이 x축 위에 있으므로 두 교점은 x축에 대칭이다.\n4. 따라서 AB의 길이는 2|y|이고, AB²=4y²=4×18.75=75이다."
      },
      "en": {
        "prompt": "In the coordinate plane, let O=(0,0) and P=(10,0). Point A is above the x-axis and satisfies ∠AOP=30° and ∠OPA=60°. The circles centered at O and P both pass through A; let B be their other intersection. Find AB².",
        "hint": "Use the sine rule in triangle OAP to find the radii, then subtract the circle equations.",
        "working": "1. In triangle OAP, ∠OAP=90°. By the sine rule, OA=10sin60°=5√3 and PA=10sin30°=5, so the squared radii of the circles are 75 and 25.\n2. The circle equations are x²+y²=75 and (x−10)²+y²=25. Subtracting them gives the radical axis x=7.5.\n3. Substituting x=7.5 into the first circle equation gives y²=75−7.5²=18.75 at either intersection. Since both centers lie on the x-axis, the two intersections are symmetric across it.\n4. Thus AB=2|y|, so AB²=4y²=4×18.75=75."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，设 O=(0,0)，P=(10,0)。点 A 在 x 轴上方，且 ∠AOP=30°、∠OPA=60°。以 O 和 P 为圆心、都经过 A 的两个圆的另一个交点为 B。求 AB²。",
        "hint": "先在三角形 OAP 中用正弦定理求半径，再将两个圆的方程相减。",
        "working": "1. 在三角形 OAP 中，∠OAP=90°。由正弦定理，OA=10sin60°=5√3，PA=10sin30°=5，所以两个圆的半径平方分别为 75 和 25。\n2. 两个圆的方程为 x²+y²=75 和 (x−10)²+y²=25。两式相减得到根轴 x=7.5。\n3. 将 x=7.5 代入第一个圆的方程，得两个交点处 y²=75−7.5²=18.75。由于两个圆心都在 x 轴上，这两个交点关于 x 轴对称。\n4. 因此 AB=2|y|，所以 AB²=4y²=4×18.75=75。"
      }
    }
  },
  {
    "number": 25,
    "answer": "1260",
    "tags": [
      "factor-counting",
      "prime-factorization",
      "optimization"
    ],
    "version": {
      "ko": {
        "prompt": "양의 약수가 정확히 36개인 양의 정수 N 중 가장 작은 수를 구하여라.",
        "hint": "소인수분해의 지수에 1을 더한 수들의 곱이 36이 되도록 하는 경우를 살펴보자.",
        "working": "1. N의 소인수분해가 N=p₁ᵃ¹p₂ᵃ²⋯라면 양의 약수의 개수는 (a₁+1)(a₂+1)⋯이다. 이 곱이 36이어야 한다.\n2. 36=2²×3²의 소인수를 묶어 2 이상인 인수들의 곱을 만든다. 인수가 하나면 36, 두 개면 18×2, 12×3, 9×4, 6×6, 세 개면 9×2×2, 6×3×2, 4×3×3, 네 개면 3×3×2×2이다. 각 인수에서 1을 빼면 가능한 지수의 조합을 모두 얻는다.\n3. 각 경우의 수를 최소화하려면 큰 지수를 작은 소수에 배정한다. 이에 따른 최소 후보는 차례로 2³⁵, 393216, 18432, 6912, 3840, 7776, 1440, 1800, 1260이다.\n4. 이 후보 중 최소는 1260이다. 실제로 1260=2²×3²×5×7이므로 약수의 개수는 3×3×2×2=36이다."
      },
      "en": {
        "prompt": "Find the least positive integer N that has exactly 36 positive divisors.",
        "hint": "List the ways that the product of one more than each prime exponent can equal 36.",
        "working": "1. If N has prime factorization N=p₁ᵃ¹p₂ᵃ²⋯, its number of positive divisors is (a₁+1)(a₂+1)⋯. This product must equal 36.\n2. Group the prime factors in 36=2²×3² into factors of at least 2. With one factor there is 36. With two there are 18×2, 12×3, 9×4 and 6×6. With three there are 9×2×2, 6×3×2 and 4×3×3. With four there is 3×3×2×2. Subtract 1 from each factor to get the corresponding exponent lists.\n3. For each list, the smallest number uses the largest exponents on the smallest primes. The resulting minimum candidates, in order, are 2³⁵, 393216, 18432, 6912, 3840, 7776, 1440, 1800, and 1260.\n4. The least candidate is 1260. Indeed, 1260=2²×3²×5×7, so it has 3×3×2×2=36 positive divisors."
      },
      "zh-Hans": {
        "prompt": "求恰好有 36 个正因数的最小正整数 N。",
        "hint": "列出各个质因数指数加 1 后的乘积等于 36 的所有情况。",
        "working": "1. 若 N 的质因数分解为 N=p₁ᵃ¹p₂ᵃ²⋯，则正因数个数为 (a₁+1)(a₂+1)⋯。这个乘积必须等于 36。\n2. 把 36=2²×3² 的质因数组成若干个不小于 2 的因数。一个因数时是 36；两个时是 18×2、12×3、9×4、6×6；三个时是 9×2×2、6×3×2、4×3×3；四个时是 3×3×2×2。每个因数减 1，得到对应的指数。\n3. 要使数最小，应将较大的指数配给较小的质数。上述各情况对应的最小候选数依次为 2³⁵、393216、18432、6912、3840、7776、1440、1800、1260。\n4. 其中最小的是 1260。确实，1260=2²×3²×5×7，因此它有 3×3×2×2=36 个正因数。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2021 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
