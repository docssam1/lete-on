// GFIELD-authored item-specific practice linked to 2024 AMC 10B questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "basic-counting"
    ],
    "answer": "198",
    "version": {
      "ko": {
        "prompt": "어떤 학교의 설문에서 체스를 좋아하는 학생이 128명, 바둑을 좋아하는 학생이 97명이었습니다. 이 중 두 가지를 모두 좋아하는 학생은 46명이고, 두 가지 모두 좋아하지 않는 학생은 19명입니다. 설문에 응한 학생은 모두 몇 명입니까?",
        "hint": "128 + 97을 그대로 더하면 어떤 학생들이 두 번 세어지나요? 그리고 둘 다 좋아하지 않는 학생은 어느 쪽 수에도 들어 있지 않습니다.",
        "working": "1단계: 체스 집합을 A, 바둑 집합을 B라 하면 |A| = 128, |B| = 97, |A ∩ B| = 46입니다.\n2단계: 128 + 97 = 225는 두 가지를 모두 좋아하는 46명을 두 번 센 값입니다.\n3단계: 두 가지 중 적어도 하나를 좋아하는 학생 수는 225 − 46 = 179입니다.\n4단계: 둘 다 좋아하지 않는 19명은 A와 B 어디에도 속하지 않으므로 따로 한 번만 더합니다.\n5단계: 전체 학생 수는 179 + 19 = 198입니다.\n6단계: 검산: 체스만 좋아하는 학생 128 − 46 = 82명, 바둑만 좋아하는 학생 97 − 46 = 51명, 둘 다 좋아하는 학생 46명, 둘 다 좋아하지 않는 학생 19명이며 82 + 51 + 46 + 19 = 198로 같습니다.\n답: 198"
      },
      "en": {
        "prompt": "In a school survey, 128 students said they like chess and 97 students said they like Go. Of these, 46 students like both games, and 19 students like neither game. How many students answered the survey?",
        "hint": "If you simply add 128 + 97, which students get counted twice? Also, where do the students who like neither game appear in those two numbers?",
        "working": "Step 1: Let A be the set of students who like chess and B the set who like Go. Then |A| = 128, |B| = 97, and |A ∩ B| = 46.\nStep 2: The sum 128 + 97 = 225 counts the 46 students who like both games twice.\nStep 3: The number who like at least one game is 225 − 46 = 179.\nStep 4: The 19 students who like neither game belong to neither A nor B, so they must be added once separately.\nStep 5: The total is 179 + 19 = 198.\nStep 6: Check: chess only is 128 − 46 = 82, Go only is 97 − 46 = 51, both is 46, neither is 19, and 82 + 51 + 46 + 19 = 198.\nAnswer: 198"
      },
      "zh-Hans": {
        "prompt": "在一次学校调查中,有128名学生喜欢国际象棋,97名学生喜欢围棋。其中有46名学生两种都喜欢,另有19名学生两种都不喜欢。参加调查的学生一共有多少名?",
        "hint": "如果直接把128与97相加,哪些学生被算了两次?另外,两种都不喜欢的学生出现在这两个数里吗?",
        "working": "第1步:设A为喜欢国际象棋的学生集合,B为喜欢围棋的学生集合,则|A| = 128,|B| = 97,|A ∩ B| = 46。\n第2步:128 + 97 = 225 把两种都喜欢的46名学生算了两次。\n第3步:至少喜欢一种的学生人数为 225 − 46 = 179。\n第4步:两种都不喜欢的19名学生不属于A也不属于B,需要另外加一次。\n第5步:总人数为 179 + 19 = 198。\n第6步:检验:只喜欢国际象棋的有128 − 46 = 82人,只喜欢围棋的有97 − 46 = 51人,两种都喜欢的46人,都不喜欢的19人,82 + 51 + 46 + 19 = 198。\n答案:198"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "factorial"
    ],
    "answer": "120",
    "version": {
      "ko": {
        "prompt": "N = 12! − 11! − 10! 이라 하자. N = k · 10! 을 만족하는 정수 k의 값을 구하시오.",
        "hint": "12!과 11!을 모두 10!과 몇 개의 연속한 자연수의 곱으로 나타내 보세요. 계산기로 큰 팩토리얼을 직접 계산할 필요가 없습니다.",
        "working": "1단계: 12! = 12 × 11 × 10! = 132 · 10!입니다.\n2단계: 11! = 11 × 10! 이므로 11! = 11 · 10!입니다.\n3단계: 마지막 항 10!은 1 · 10!으로 봅니다. 이 항의 계수 1을 빠뜨리지 않도록 주의합니다.\n4단계: N = 132 · 10! − 11 · 10! − 1 · 10! = (132 − 11 − 1) · 10! = 120 · 10!입니다.\n5단계: 따라서 k = 120입니다.\n6단계: 검산: 12! = 479001600, 11! = 39916800, 10! = 3628800이므로 N = 479001600 − 39916800 − 3628800 = 435456000이고, 3628800 × 120 = 435456000입니다.\n답: 120"
      },
      "en": {
        "prompt": "Let N = 12! − 11! − 10!. Find the integer k such that N = k · 10!.",
        "hint": "Write both 12! and 11! as 10! times a product of consecutive integers. You do not need to evaluate the large factorials directly.",
        "working": "Step 1: 12! = 12 × 11 × 10! = 132 · 10!.\nStep 2: 11! = 11 × 10!, so 11! = 11 · 10!.\nStep 3: The last term 10! is 1 · 10!. Do not forget this coefficient of 1.\nStep 4: N = 132 · 10! − 11 · 10! − 1 · 10! = (132 − 11 − 1) · 10! = 120 · 10!.\nStep 5: Therefore k = 120.\nStep 6: Check: 12! = 479001600, 11! = 39916800, 10! = 3628800, so N = 479001600 − 39916800 − 3628800 = 435456000, and 3628800 × 120 = 435456000.\nAnswer: 120"
      },
      "zh-Hans": {
        "prompt": "设 N = 12! − 11! − 10!。求满足 N = k · 10! 的整数 k。",
        "hint": "把12!和11!都写成10!乘以若干连续整数的形式。不需要直接计算大的阶乘。",
        "working": "第1步:12! = 12 × 11 × 10! = 132 · 10!。\n第2步:11! = 11 × 10!,即 11! = 11 · 10!。\n第3步:最后一项10!可以看作 1 · 10!,不要漏掉这个系数1。\n第4步:N = 132 · 10! − 11 · 10! − 1 · 10! = (132 − 11 − 1) · 10! = 120 · 10!。\n第5步:所以 k = 120。\n第6步:检验:12! = 479001600,11! = 39916800,10! = 3628800,所以 N = 479001600 − 39916800 − 3628800 = 435456000,而 3628800 × 120 = 435456000。\n答案:120"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "absolute-value",
      "estimation",
      "counting-integers-in-a-range"
    ],
    "answer": "84",
    "version": {
      "ko": {
        "prompt": "부등식 |3x − 2| ≤ 40π 를 만족하는 정수 x는 모두 몇 개입니까?",
        "hint": "3x − 2는 정수이므로 40π보다 크지 않은 가장 큰 정수 한계를 먼저 찾으세요. 그런 다음 3x − 2가 그 한계의 경계값에서 정수 x를 줄 수 있는지 확인하세요.",
        "working": "1단계: 3.14 < π < 3.15이므로 125.6 < 40π < 126입니다. 3x − 2는 정수이므로 |3x − 2| ≤ 40π는 |3x − 2| ≤ 125와 같습니다.\n2단계: 절댓값을 풀면 −125 ≤ 3x − 2 ≤ 125이고, 각 변에 2를 더하면 −123 ≤ 3x ≤ 127입니다.\n3단계: 3으로 나누면 −41 ≤ x ≤ 127 ÷ 3 = 42.33…입니다. x가 정수이므로 −41 ≤ x ≤ 42입니다.\n4단계: 경계 확인: x = −41이면 |3x − 2| = 125로 허용되고, x = −42이면 128로 불가능합니다. x = 42이면 124로 허용되고, x = 43이면 127 > 125.6이므로 불가능합니다.\n5단계: −41부터 42까지의 정수 개수는 42 − (−41) + 1 = 84입니다.\n답: 84"
      },
      "en": {
        "prompt": "How many integers x satisfy the inequality |3x − 2| ≤ 40π?",
        "hint": "Since 3x − 2 is an integer, first find the largest integer bound that does not exceed 40π. Then check whether the boundary values of 3x − 2 give integer values of x.",
        "working": "Step 1: Since 3.14 < π < 3.15, we have 125.6 < 40π < 126. Because 3x − 2 is an integer, |3x − 2| ≤ 40π is equivalent to |3x − 2| ≤ 125.\nStep 2: Removing the absolute value gives −125 ≤ 3x − 2 ≤ 125. Adding 2 gives −123 ≤ 3x ≤ 127.\nStep 3: Dividing by 3 gives −41 ≤ x ≤ 127 ÷ 3 = 42.33…. Since x is an integer, −41 ≤ x ≤ 42.\nStep 4: Boundary check: x = −41 gives |3x − 2| = 125, which is allowed; x = −42 gives 128, which is not. x = 42 gives 124, which is allowed; x = 43 gives 127 > 125.6, which is not.\nStep 5: The number of integers from −41 to 42 is 42 − (−41) + 1 = 84.\nAnswer: 84"
      },
      "zh-Hans": {
        "prompt": "有多少个整数 x 满足不等式 |3x − 2| ≤ 40π?",
        "hint": "因为 3x − 2 是整数,先找出不超过 40π 的最大整数界限,再检查边界处的 3x − 2 能否对应整数 x。",
        "working": "第1步:由 3.14 < π < 3.15 得 125.6 < 40π < 126。因为 3x − 2 是整数,所以 |3x − 2| ≤ 40π 等价于 |3x − 2| ≤ 125。\n第2步:去掉绝对值得 −125 ≤ 3x − 2 ≤ 125,各边加2得 −123 ≤ 3x ≤ 127。\n第3步:除以3得 −41 ≤ x ≤ 127 ÷ 3 = 42.33…。x 为整数,故 −41 ≤ x ≤ 42。\n第4步:边界检查:x = −41 时 |3x − 2| = 125,满足;x = −42 时为128,不满足。x = 42 时为124,满足;x = 43 时为127 > 125.6,不满足。\n第5步:从 −41 到 42 的整数个数为 42 − (−41) + 1 = 84。\n答案:84"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "triangular-number",
      "modular-arithmetic"
    ],
    "answer": "82",
    "version": {
      "ko": {
        "prompt": "한 기계가 토큰을 상자에 넣습니다. 1회차에는 토큰 1개, 2회차에는 토큰 2개, 3회차에는 토큰 3개를 넣는 식으로, n회차에는 토큰 n개를 넣습니다. 토큰에는 처음 넣은 것부터 차례로 1, 2, 3, …번의 번호가 붙습니다. 상자에는 0, 1, 2, …, 7번의 번호가 있으며, n회차의 토큰은 모두 n을 8로 나눈 나머지와 같은 번호의 상자에 들어갑니다. 3000번 토큰이 n회차에 들어가고 상자 b에 들어간다고 할 때, n + b의 값을 구하시오.",
        "hint": "n회차까지 넣은 토큰의 총수는 1 + 2 + … + n입니다. 이 값이 처음으로 3000 이상이 되는 n을 찾은 다음, 그 n을 8로 나눈 나머지를 구하세요.",
        "working": "1단계: n회차까지 넣은 토큰의 총수는 n(n + 1) ÷ 2입니다.\n2단계: 76회차까지는 76 × 77 ÷ 2 = 2926개이고, 77회차까지는 77 × 78 ÷ 2 = 3003개입니다.\n3단계: 77회차에는 2927번부터 3003번까지의 토큰이 들어갑니다. 2926 < 3000 ≤ 3003이므로 3000번 토큰은 77회차입니다. 즉 n = 77입니다.\n4단계: 상자 번호는 n을 8로 나눈 나머지입니다. 77 = 8 × 9 + 5이므로 b = 5입니다.\n5단계: n + b = 77 + 5 = 82입니다.\n6단계: 검산: 76회차는 2926번에서 끝나고 78회차는 3004번에서 시작하므로 3000번은 77회차 외에는 불가능합니다.\n답: 82"
      },
      "en": {
        "prompt": "A machine places tokens into boxes in rounds. In round 1 it places 1 token, in round 2 it places 2 tokens, in round 3 it places 3 tokens, and in general round n places n tokens. The tokens are numbered 1, 2, 3, … in the order they are placed. The boxes are numbered 0, 1, 2, …, 7, and every token placed in round n goes into the box whose number equals the remainder when n is divided by 8. Suppose token 3000 is placed in round n into box b. Find n + b.",
        "hint": "The total number of tokens placed through round n is 1 + 2 + … + n. Find the first n for which this total reaches at least 3000, then find the remainder of that n on division by 8.",
        "working": "Step 1: The total number of tokens placed through round n is n(n + 1) ÷ 2.\nStep 2: Through round 76 there are 76 × 77 ÷ 2 = 2926 tokens, and through round 77 there are 77 × 78 ÷ 2 = 3003 tokens.\nStep 3: Round 77 places tokens 2927 through 3003. Since 2926 < 3000 ≤ 3003, token 3000 is placed in round 77, so n = 77.\nStep 4: The box number is the remainder of n divided by 8. Since 77 = 8 × 9 + 5, b = 5.\nStep 5: n + b = 77 + 5 = 82.\nStep 6: Check: round 76 ends at token 2926 and round 78 starts at token 3004, so token 3000 cannot be in any round other than 77.\nAnswer: 82"
      },
      "zh-Hans": {
        "prompt": "一台机器分轮次把代币放入盒子。第1轮放1个代币,第2轮放2个,第3轮放3个,一般地第n轮放n个代币。代币按放入的先后顺序依次编号为1,2,3,…。盒子的编号为0,1,2,…,7,第n轮放入的所有代币都放进编号等于 n 除以 8 的余数的盒子。设第3000号代币在第n轮放入盒子b。求 n + b 的值。",
        "hint": "到第n轮为止放入的代币总数是 1 + 2 + … + n。先找到使这个总数第一次不小于3000的n,再求该n除以8的余数。",
        "working": "第1步:到第n轮为止放入的代币总数为 n(n + 1) ÷ 2。\n第2步:到第76轮共 76 × 77 ÷ 2 = 2926 个,到第77轮共 77 × 78 ÷ 2 = 3003 个。\n第3步:第77轮放入第2927号到第3003号代币。因为 2926 < 3000 ≤ 3003,所以第3000号代币在第77轮放入,即 n = 77。\n第4步:盒子编号是 n 除以 8 的余数。77 = 8 × 9 + 5,所以 b = 5。\n第5步:n + b = 77 + 5 = 82。\n第6步:检验:第76轮在第2926号结束,第78轮从第3004号开始,所以第3000号只可能在第77轮。\n答案:82"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "summation",
      "optimization",
      "bounding-to-limit-cases"
    ],
    "answer": "9",
    "version": {
      "ko": {
        "prompt": "30장의 카드에 3, 6, 9, …, 90이 한 장씩 적혀 있습니다. 이 중 몇 장을 골라, 고른 카드에 적힌 수의 합이 남은 카드에 적힌 수의 합보다 크게 하려고 합니다. 이를 만족하도록 고를 수 있는 카드 수의 최솟값을 구하시오.",
        "hint": "같은 장수를 고른다면 합이 가장 큰 경우는 어떤 카드를 고를 때입니까? 가장 큰 카드부터 차례로 고르면 합이 어떻게 변하는지 보세요.",
        "working": "1단계: 30장의 카드에 적힌 수의 총합은 3 × (1 + 2 + … + 30) = 3 × 465 = 1395입니다. 고른 카드의 합이 남은 카드의 합보다 크려면 고른 합이 1395의 절반인 697.5보다 커야 하므로 698 이상이어야 합니다.\n2단계: 같은 장수 k를 고를 때 합이 가장 큰 경우는 가장 큰 k장을 고를 때입니다. 더 작은 카드를 더 큰 카드로 바꾸면 합이 줄지 않기 때문입니다.\n3단계: 가장 큰 8장은 90, 87, …, 69이고 합은 3 × (30 + 29 + … + 23) = 3 × 212 = 636입니다. 636 < 698이므로 8장 이하로는 불가능합니다.\n4단계: 가장 큰 9장은 합이 3 × (30 + 29 + … + 22) = 3 × 234 = 702입니다. 702 ≥ 698이므로 9장으로 가능합니다.\n5단계: 검산: 9장을 고르면 남은 카드의 합은 1395 − 702 = 693이고 702 > 693입니다. 8장의 경우 636 < 759로 조건을 만족하지 않습니다.\n답: 9"
      },
      "en": {
        "prompt": "Thirty cards are labeled 3, 6, 9, …, 90, one number per card. A selection of some of the cards is made so that the sum of the numbers on the selected cards is greater than the sum of the numbers on the remaining cards. What is the minimum possible number of cards in such a selection?",
        "hint": "For a fixed number of selected cards, which cards give the largest possible sum? Look at how the sum grows as you take the largest cards first.",
        "working": "Step 1: The sum of all 30 cards is 3 × (1 + 2 + … + 30) = 3 × 465 = 1395. The selected sum must exceed half of this, 697.5, so it must be at least 698.\nStep 2: For a fixed number k of selected cards, the largest possible sum comes from the k largest cards, because replacing a card by a larger unused card never decreases the sum.\nStep 3: The 8 largest cards have sum 3 × (30 + 29 + … + 23) = 3 × 212 = 636. Since 636 < 698, 8 or fewer cards cannot work.\nStep 4: The 9 largest cards have sum 3 × (30 + 29 + … + 22) = 3 × 234 = 702. Since 702 ≥ 698, 9 cards work.\nStep 5: Check: with these 9 cards the remaining sum is 1395 − 702 = 693, and 702 > 693. With 8 cards, 636 < 759, so the condition fails.\nAnswer: 9"
      },
      "zh-Hans": {
        "prompt": "30张卡片上分别写着 3,6,9,…,90,每张一个数。从中选出若干张卡片,使所选卡片上数的和大于剩下卡片上数的和。满足条件的选法中,最少要选多少张卡片?",
        "hint": "在选定张数固定时,选哪些卡片能使和最大?先选最大的卡片,观察和如何增长。",
        "working": "第1步:30张卡片上数的总和为 3 × (1 + 2 + … + 30) = 3 × 465 = 1395。所选卡片的和必须超过一半,即超过697.5,所以至少为698。\n第2步:选定张数k固定时,和最大的选法是选最大的k张,因为把一张卡片换成未选的更大卡片,和不会减小。\n第3步:最大的8张之和为 3 × (30 + 29 + … + 23) = 3 × 212 = 636。636 < 698,所以选8张或更少都不行。\n第4步:最大的9张之和为 3 × (30 + 29 + … + 22) = 3 × 234 = 702。702 ≥ 698,所以9张可以。\n第5步:检验:选这9张时剩下的和为 1395 − 702 = 693,而 702 > 693。选8张时 636 < 759,条件不满足。\n答案:9"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "factor",
      "perimeter",
      "optimization"
    ],
    "answer": "172",
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 1 m인 정사각형 타일 정확히 1768장을 틈이나 겹침 없이 깔아 직사각형 모양의 안뜰을 만들었습니다. 이 안뜰의 두 변의 길이(m)는 모두 양의 정수입니다. 이러한 안뜰의 둘레(m)의 최솟값은 얼마입니까?",
        "hint": "넓이가 같을 때 두 변의 길이가 가까울수록 둘레가 어떻게 되는지 (a+b)² = (b−a)² + 4ab 로 생각해 보세요. 1768의 약수 중 √1768 바로 아래에 있는 것을 찾습니다.",
        "working": "1단계: 두 변을 a ≤ b인 양의 정수라 하면 ab = 1768이고 둘레는 2(a+b)입니다.\n2단계: (a+b)² = (b−a)² + 4·1768 이므로 둘레를 최소로 하는 것은 b−a를 최소로 하는 것과 같습니다. ab가 일정할 때 a ≤ b 범위에서 a가 클수록 b = 1768/a 는 작아지므로 b−a가 줄어듭니다. 즉 a를 가능한 한 크게 잡아야 합니다.\n3단계: 42² = 1764 < 1768 < 43² = 1849 입니다. a ≥ 43이면 b ≥ 43이 되어 ab ≥ 1849 > 1768이므로 a ≤ 42입니다. 또 1768은 완전제곱수가 아니므로 a = b인 경우는 없습니다.\n4단계: 1768 = 2³·13·17 이므로 약수는 1, 2, 4, 8, 13, 17, 26, 34, 52, 68, 104, 136, 221, 442, 884, 1768 (총 4·2·2 = 16개)입니다. 이 중 42 이하인 것은 1, 2, 4, 8, 13, 17, 26, 34 이고 가장 큰 것은 34입니다.\n5단계: a = 34, b = 1768/34 = 52 이므로 최소 둘레는 2(34+52) = 172입니다.\n검산: 34·52 = 1768. 다른 후보 26×68의 둘레는 188, 17×104의 둘레는 242로 모두 더 큽니다. 따라서 답은 172입니다."
      },
      "en": {
        "prompt": "A rectangular courtyard is paved with exactly 1768 square tiles, each of side 1 m, with no gaps or overlaps. Both side lengths of the courtyard, in metres, are positive integers. What is the least possible perimeter, in metres, of such a courtyard?",
        "hint": "Use (a+b)² = (b−a)² + 4ab to see how the perimeter behaves when the area is fixed and the sides get closer together. Then look for the divisor of 1768 just below √1768.",
        "working": "Step 1: Let the sides be positive integers a ≤ b. Then ab = 1768 and the perimeter is 2(a+b).\nStep 2: Since (a+b)² = (b−a)² + 4·1768, minimising the perimeter is the same as minimising b−a. With ab fixed and a ≤ b, a larger a gives a smaller b = 1768/a, so b−a shrinks. We want a as large as possible.\nStep 3: 42² = 1764 < 1768 < 43² = 1849. If a ≥ 43 then b ≥ 43 and ab ≥ 1849 > 1768, so a ≤ 42. Also 1768 is not a perfect square, so a = b is impossible.\nStep 4: 1768 = 2³·13·17, so its divisors are 1, 2, 4, 8, 13, 17, 26, 34, 52, 68, 104, 136, 221, 442, 884, 1768 (4·2·2 = 16 in all). Those not exceeding 42 are 1, 2, 4, 8, 13, 17, 26, 34; the largest is 34.\nStep 5: a = 34 and b = 1768/34 = 52, so the least perimeter is 2(34+52) = 172.\nCheck: 34·52 = 1768. The other candidates 26×68 and 17×104 have perimeters 188 and 242, both larger. The answer is 172."
      },
      "zh-Hans": {
        "prompt": "一个长方形庭院恰好用 1768 块边长为 1 米的正方形地砖铺成,地砖之间没有缝隙也没有重叠。庭院两条边的长度(单位:米)都是正整数。这样的庭院周长(单位:米)的最小可能值是多少?",
        "hint": "利用 (a+b)² = (b−a)² + 4ab,思考面积固定时两边越接近周长如何变化,然后找出 1768 的因数中刚好小于 √1768 的那一个。",
        "working": "第1步:设两边为正整数 a ≤ b,则 ab = 1768,周长为 2(a+b)。\n第2步:因为 (a+b)² = (b−a)² + 4·1768,所以周长最小等价于 b−a 最小。ab 固定且 a ≤ b 时,a 越大,b = 1768/a 越小,b−a 也越小。因此要让 a 尽可能大。\n第3步:42² = 1764 < 1768 < 43² = 1849。若 a ≥ 43,则 b ≥ 43,ab ≥ 1849 > 1768,所以 a ≤ 42。又 1768 不是完全平方数,故不可能 a = b。\n第4步:1768 = 2³·13·17,因数为 1, 2, 4, 8, 13, 17, 26, 34, 52, 68, 104, 136, 221, 442, 884, 1768(共 4·2·2 = 16 个)。其中不超过 42 的是 1, 2, 4, 8, 13, 17, 26, 34,最大的是 34。\n第5步:a = 34,b = 1768/34 = 52,所以最小周长为 2(34+52) = 172。\n检验:34·52 = 1768。其他候选 26×68 与 17×104 的周长分别为 188 和 242,都更大。所以答案是 172。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "modular-arithmetic",
      "factoring",
      "exponent"
    ],
    "answer": "5",
    "version": {
      "ko": {
        "prompt": "5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ 을 31로 나눈 나머지는 얼마입니까?",
        "hint": "먼저 공통인수 5²⁰²⁶을 묶어 보세요. 그다음 5의 거듭제곱이 31로 나눌 때 어떤 주기로 반복되는지 확인합니다.",
        "working": "1단계: 공통인수를 묶으면 5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ = 5²⁰²⁶(1 + 5 + 25 + 125) = 5²⁰²⁶ · 156 입니다.\n2단계: 156 = 5·31 + 1 이므로 156 ≡ 1 (mod 31) 입니다. 따라서 합 ≡ 5²⁰²⁶ (mod 31) 입니다.\n3단계: 5³ = 125 = 4·31 + 1 ≡ 1 (mod 31) 이므로 5의 거듭제곱은 5, 25, 1 이 3 주기로 반복됩니다. (5¹ ≢ 1, 5² ≢ 1 이므로 주기는 정확히 3입니다.)\n4단계: 2026 = 3·675 + 1 이므로 5²⁰²⁶ ≡ (5³)⁶⁷⁵ · 5 ≡ 5 (mod 31) 입니다.\n5단계: 따라서 합 ≡ 5 · 1 = 5 (mod 31) 이고, 0 ≤ 5 < 31 이므로 나머지는 5입니다.\n검산: 지수를 2026 ≡ 1 (mod 3)에 맞춰 줄인 5¹ + 5² + 5³ + 5⁴ = 780 = 31·25 + 5 이므로 같은 나머지 5가 나옵니다."
      },
      "en": {
        "prompt": "What is the remainder when 5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ is divided by 31?",
        "hint": "Start by factoring out the common power 5²⁰²⁶. Then find the period with which powers of 5 repeat modulo 31.",
        "working": "Step 1: Factor out the common power: 5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ = 5²⁰²⁶(1 + 5 + 25 + 125) = 5²⁰²⁶ · 156.\nStep 2: 156 = 5·31 + 1, so 156 ≡ 1 (mod 31). Hence the sum ≡ 5²⁰²⁶ (mod 31).\nStep 3: 5³ = 125 = 4·31 + 1 ≡ 1 (mod 31), so powers of 5 cycle 5, 25, 1 with period 3. (Since 5¹ ≢ 1 and 5² ≢ 1, the period is exactly 3.)\nStep 4: 2026 = 3·675 + 1, so 5²⁰²⁶ ≡ (5³)⁶⁷⁵ · 5 ≡ 5 (mod 31).\nStep 5: The sum is therefore ≡ 5 · 1 = 5 (mod 31), and 0 ≤ 5 < 31, so the remainder is 5.\nCheck: reducing the exponents to match 2026 ≡ 1 (mod 3) gives 5¹ + 5² + 5³ + 5⁴ = 780 = 31·25 + 5, the same remainder 5."
      },
      "zh-Hans": {
        "prompt": "5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ 除以 31 的余数是多少?",
        "hint": "先提取公因式 5²⁰²⁶,再找出 5 的幂模 31 的循环周期。",
        "working": "第1步:提取公因式:5²⁰²⁶ + 5²⁰²⁷ + 5²⁰²⁸ + 5²⁰²⁹ = 5²⁰²⁶(1 + 5 + 25 + 125) = 5²⁰²⁶ · 156。\n第2步:156 = 5·31 + 1,所以 156 ≡ 1 (mod 31)。因此原和 ≡ 5²⁰²⁶ (mod 31)。\n第3步:5³ = 125 = 4·31 + 1 ≡ 1 (mod 31),所以 5 的幂按 5, 25, 1 以 3 为周期循环。(由于 5¹ ≢ 1,5² ≢ 1,周期恰为 3。)\n第4步:2026 = 3·675 + 1,所以 5²⁰²⁶ ≡ (5³)⁶⁷⁵ · 5 ≡ 5 (mod 31)。\n第5步:于是原和 ≡ 5 · 1 = 5 (mod 31),且 0 ≤ 5 < 31,所以余数为 5。\n检验:把指数按 2026 ≡ 1 (mod 3) 化简,得 5¹ + 5² + 5³ + 5⁴ = 780 = 31·25 + 5,余数同样是 5。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "factor-counting",
      "units-digit",
      "pairing-and-grouping"
    ],
    "answer": "2",
    "version": {
      "ko": {
        "prompt": "324의 모든 양의 약수를 곱한 값의 일의 자리 숫자는 무엇입니까?",
        "hint": "약수를 (d, 324/d) 꼴로 짝지어 보세요. 324가 완전제곱수이므로 자기 자신과 짝이 되는 약수가 하나 있습니다.",
        "working": "1단계: 324 = 2²·3⁴ 이므로 양의 약수의 개수는 (2+1)(4+1) = 15개입니다. 1, 2, 3, 4, 6, 9, 12, 18, 27, 36, 54, 81, 108, 162, 324.\n2단계: 약수 d를 324/d와 짝지으면 곱이 324인 쌍이 생깁니다. 324 = 18²이므로 d = 18은 자기 자신과 짝이 되고, 나머지 14개는 7쌍을 이룹니다.\n3단계: 전체 곱은 324⁷ · 18 = (18²)⁷ · 18 = 18¹⁵ 입니다.\n4단계: 18¹⁵의 일의 자리는 8¹⁵의 일의 자리와 같습니다. 8의 거듭제곱의 일의 자리는 8, 4, 2, 6이 4 주기로 반복됩니다.\n5단계: 15 = 4·3 + 3 이므로 8¹⁵의 일의 자리는 주기의 세 번째인 2입니다.\n검산: 약수가 15개(홀수)이므로 짝이 없는 약수가 정확히 하나 있어야 하며 그것이 18입니다. 지수도 7쌍×2 + 1 = 15로 일치합니다. 답은 2입니다."
      },
      "en": {
        "prompt": "What is the units digit of the product of all the positive divisors of 324?",
        "hint": "Pair each divisor d with 324/d. Because 324 is a perfect square, exactly one divisor is paired with itself.",
        "working": "Step 1: 324 = 2²·3⁴, so it has (2+1)(4+1) = 15 positive divisors: 1, 2, 3, 4, 6, 9, 12, 18, 27, 36, 54, 81, 108, 162, 324.\nStep 2: Pairing d with 324/d gives pairs with product 324. Since 324 = 18², the divisor 18 is paired with itself, and the other 14 divisors form 7 pairs.\nStep 3: The full product is 324⁷ · 18 = (18²)⁷ · 18 = 18¹⁵.\nStep 4: The units digit of 18¹⁵ equals that of 8¹⁵. Units digits of powers of 8 cycle 8, 4, 2, 6 with period 4.\nStep 5: 15 = 4·3 + 3, so the units digit of 8¹⁵ is the third in the cycle, which is 2.\nCheck: the number of divisors is odd (15), so exactly one divisor is unpaired, and it is 18. The exponent also matches: 7 pairs × 2 + 1 = 15. The answer is 2."
      },
      "zh-Hans": {
        "prompt": "324 的所有正因数的乘积的个位数字是多少?",
        "hint": "把每个因数 d 与 324/d 配对。因为 324 是完全平方数,恰有一个因数与自身配对。",
        "working": "第1步:324 = 2²·3⁴,所以正因数个数为 (2+1)(4+1) = 15:1, 2, 3, 4, 6, 9, 12, 18, 27, 36, 54, 81, 108, 162, 324。\n第2步:把 d 与 324/d 配对,每对乘积为 324。因为 324 = 18²,因数 18 与自身配对,其余 14 个因数组成 7 对。\n第3步:全部因数的乘积为 324⁷ · 18 = (18²)⁷ · 18 = 18¹⁵。\n第4步:18¹⁵ 的个位数字与 8¹⁵ 相同。8 的幂的个位数字按 8, 4, 2, 6 以 4 为周期循环。\n第5步:15 = 4·3 + 3,所以 8¹⁵ 的个位数字是周期中的第三个,即 2。\n检验:因数个数为奇数(15),所以恰有一个因数没有配对,正是 18。指数也吻合:7 对 × 2 + 1 = 15。答案是 2。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "algebraic-manipulation",
      "mean"
    ],
    "answer": "30",
    "version": {
      "ko": {
        "prompt": "네 실수 a, b, c, d의 산술평균이 3이고, 이 네 수의 제곱의 산술평균이 21입니다. 여섯 개의 곱 ab, ac, ad, bc, bd, cd의 합을 구하시오.",
        "hint": "(a+b+c+d)²을 전개하면 제곱항과 서로 다른 두 수의 곱이 나타납니다. 각 곱이 몇 배로 나타나는지 확인하세요.",
        "working": "1단계: 평균 조건에서 a+b+c+d = 4·3 = 12, a²+b²+c²+d² = 4·21 = 84 입니다.\n2단계: 전개하면 (a+b+c+d)² = (a²+b²+c²+d²) + 2(ab+ac+ad+bc+bd+cd) 입니다. 각 곱 ab는 (a+b+c+d)² 에서 a·b와 b·a로 두 번 나타나므로 계수가 2입니다.\n3단계: 구하는 합을 P라 하면 12² = 84 + 2P, 즉 144 = 84 + 2P 이므로 P = 30 입니다.\n4단계: 조건을 만족하는 실수가 존재하는지 확인합니다. a = b = 3+2√3, c = d = 3−2√3 이면 합은 12이고, 제곱의 합은 2(21+12√3) + 2(21−12√3) = 84 입니다.\n검산: 이 예에서 곱의 합은 u² + v² + 4uv (u = 3+2√3, v = 3−2√3) = 42 + 4(9−12) = 30 으로 일치합니다. 답은 30입니다."
      },
      "en": {
        "prompt": "Four real numbers a, b, c, d have arithmetic mean 3, and the arithmetic mean of their squares is 21. Find the sum of the six products ab, ac, ad, bc, bd, cd.",
        "hint": "Expand (a+b+c+d)². It contains the squares and the products of two different numbers. Check how many times each product appears.",
        "working": "Step 1: The mean conditions give a+b+c+d = 4·3 = 12 and a²+b²+c²+d² = 4·21 = 84.\nStep 2: Expanding, (a+b+c+d)² = (a²+b²+c²+d²) + 2(ab+ac+ad+bc+bd+cd). Each product such as ab arises twice in the expansion, from a·b and b·a, so its coefficient is 2.\nStep 3: Let P be the required sum. Then 12² = 84 + 2P, so 144 = 84 + 2P and P = 30.\nStep 4: Check that such real numbers exist. Take a = b = 3+2√3 and c = d = 3−2√3. The sum is 12 and the sum of squares is 2(21+12√3) + 2(21−12√3) = 84.\nCheck: in this example the sum of products is u² + v² + 4uv (with u = 3+2√3, v = 3−2√3) = 42 + 4(9−12) = 30, matching. The answer is 30."
      },
      "zh-Hans": {
        "prompt": "四个实数 a, b, c, d 的算术平均数为 3,它们的平方的算术平均数为 21。求六个乘积 ab, ac, ad, bc, bd, cd 之和。",
        "hint": "展开 (a+b+c+d)²,其中既有平方项,也有两个不同数的乘积。确认每个乘积出现了几次。",
        "working": "第1步:由平均数条件得 a+b+c+d = 4·3 = 12,a²+b²+c²+d² = 4·21 = 84。\n第2步:展开得 (a+b+c+d)² = (a²+b²+c²+d²) + 2(ab+ac+ad+bc+bd+cd)。每个乘积(如 ab)在展开式中来自 a·b 和 b·a 两次,所以系数为 2。\n第3步:设所求和为 P,则 12² = 84 + 2P,即 144 = 84 + 2P,所以 P = 30。\n第4步:验证满足条件的实数确实存在。取 a = b = 3+2√3,c = d = 3−2√3,则和为 12,平方和为 2(21+12√3) + 2(21−12√3) = 84。\n检验:在这个例子中乘积之和为 u² + v² + 4uv(u = 3+2√3,v = 3−2√3)= 42 + 4(9−12) = 30,与结果一致。答案是 30。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "parallelogram",
      "area-ratio",
      "coordinate-geometry",
      "shoelace-formula"
    ],
    "answer": "101",
    "version": {
      "ko": {
        "prompt": "평행사변형 ABCD에서 점 P는 변 AB 위에 있고 AP : PB = 2 : 3 입니다. 선분 DP와 대각선 AC의 교점을 X라 합니다. 사각형 PBCX의 넓이가 평행사변형 ABCD의 넓이의 m/n배이고 m, n이 서로소인 양의 정수일 때, m + n의 값을 구하시오.",
        "hint": "AB ∥ CD 이므로 삼각형 APX와 CDX는 닮음입니다. 닮음비로 AX : XC와 PX : XD를 구한 뒤, 높이가 같은 삼각형들의 넓이를 비로 비교하세요.",
        "working": "1단계: AB ∥ CD 이므로 삼각형 APX와 삼각형 CDX는 AA 닮음입니다. AB = 5k라 하면 AP = 2k, CD = AB = 5k 이므로 닮음비는 2 : 5이고 AX : XC = PX : XD = 2 : 5 입니다.\n2단계: 평행사변형 ABCD의 넓이를 70이라 두면 대각선 AC가 이를 이등분하므로 삼각형 ADC의 넓이는 35입니다.\n3단계: 삼각형 AXD와 DXC는 꼭짓점 D에서 직선 AC까지의 높이가 같고 밑변의 비가 AX : XC = 2 : 5 이므로 넓이는 각각 35·2/7 = 10, 35·5/7 = 25 입니다.\n4단계: 삼각형 APX와 AXD는 꼭짓점 A에서 직선 PD까지의 높이가 같고 밑변의 비가 PX : XD = 2 : 5 이므로 APX의 넓이는 10·2/5 = 4 입니다. 따라서 삼각형 APD의 넓이는 14이고, 이는 (AP/AB)·35 = 14 와 일치합니다.\n5단계: 사각형 PBCX = 전체 − 삼각형 APD − 삼각형 DXC = 70 − 14 − 25 = 31 입니다. 비는 31/70이고 31은 소수이며 70의 약수가 아니므로 기약분수입니다. m + n = 31 + 70 = 101 입니다.\n검산(좌표): A(0,0), B(5,0), C(5,h), D(0,h), P(2,0)으로 두면 X = (10/7, 2h/7) 입니다. 신발끈 공식으로 P, B, C, X의 넓이를 구하면 (1/2)(5h − 4h/7) = 31h/14 이고, 전체 넓이 5h에 대한 비는 31/70으로 일치합니다. 답은 101입니다."
      },
      "en": {
        "prompt": "In parallelogram ABCD, point P lies on side AB with AP : PB = 2 : 3. Segment DP meets diagonal AC at X. The area of quadrilateral PBCX is m/n times the area of parallelogram ABCD, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Since AB ∥ CD, triangles APX and CDX are similar. Use the similarity ratio to get AX : XC and PX : XD, then compare areas of triangles that share a height.",
        "working": "Step 1: Since AB ∥ CD, triangles APX and CDX are similar (AA). Let AB = 5k; then AP = 2k and CD = AB = 5k, so the ratio is 2 : 5 and AX : XC = PX : XD = 2 : 5.\nStep 2: Let the area of ABCD be 70. Diagonal AC bisects it, so triangle ADC has area 35.\nStep 3: Triangles AXD and DXC have the same height from D to line AC and base ratio AX : XC = 2 : 5, so their areas are 35·2/7 = 10 and 35·5/7 = 25.\nStep 4: Triangles APX and AXD have the same height from A to line PD and base ratio PX : XD = 2 : 5, so [APX] = 10·2/5 = 4. Then [APD] = 14, which agrees with (AP/AB)·35 = 14.\nStep 5: [PBCX] = whole − [APD] − [DXC] = 70 − 14 − 25 = 31. The ratio is 31/70, already in lowest terms since 31 is prime and does not divide 70. So m + n = 31 + 70 = 101.\nCheck (coordinates): take A(0,0), B(5,0), C(5,h), D(0,h), P(2,0); then X = (10/7, 2h/7). The shoelace formula for P, B, C, X gives (1/2)(5h − 4h/7) = 31h/14, and the ratio to the total area 5h is 31/70, as found. The answer is 101."
      },
      "zh-Hans": {
        "prompt": "在平行四边形 ABCD 中,点 P 在边 AB 上,且 AP : PB = 2 : 3。线段 DP 与对角线 AC 交于点 X。四边形 PBCX 的面积是平行四边形 ABCD 面积的 m/n 倍,其中 m、n 为互质的正整数。求 m + n。",
        "hint": "因为 AB ∥ CD,所以三角形 APX 与 CDX 相似。用相似比求出 AX : XC 与 PX : XD,再比较有相同高的三角形的面积。",
        "working": "第1步:因为 AB ∥ CD,三角形 APX 与三角形 CDX 相似(AA)。设 AB = 5k,则 AP = 2k,CD = AB = 5k,相似比为 2 : 5,所以 AX : XC = PX : XD = 2 : 5。\n第2步:设平行四边形 ABCD 的面积为 70。对角线 AC 将其平分,所以三角形 ADC 的面积为 35。\n第3步:三角形 AXD 与 DXC 从 D 到直线 AC 的高相同,底边之比 AX : XC = 2 : 5,所以面积分别为 35·2/7 = 10 和 35·5/7 = 25。\n第4步:三角形 APX 与 AXD 从 A 到直线 PD 的高相同,底边之比 PX : XD = 2 : 5,所以 [APX] = 10·2/5 = 4。于是 [APD] = 14,与 (AP/AB)·35 = 14 一致。\n第5步:[PBCX] = 总面积 − [APD] − [DXC] = 70 − 14 − 25 = 31。比值为 31/70,因为 31 是质数且不整除 70,所以已是最简分数。故 m + n = 31 + 70 = 101。\n检验(坐标法):取 A(0,0), B(5,0), C(5,h), D(0,h), P(2,0),则 X = (10/7, 2h/7)。对 P, B, C, X 用鞋带公式得 (1/2)(5h − 4h/7) = 31h/14,与总面积 5h 之比为 31/70,与上面结果一致。答案是 101。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "coordinate-geometry",
      "vector",
      "area-decomposition"
    ],
    "answer": "26",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 직사각형 ABCD의 꼭짓점은 A(0, 0), B(10, 0), C(10, 6), D(0, 6)이다. 점 P는 변 AB 위에서 A, B와 다른 점이고, 점 Q는 변 BC 위에서 B, C와 다른 점이다. 각 DPQ는 직각이고(P가 꼭짓점), 삼각형 ADP와 삼각형 PBQ의 넓이는 같다. 삼각형 DPQ의 넓이를 구하시오.",
        "hint": "P = (p, 0), Q = (10, q)로 놓고, 직각 조건은 벡터 PD와 PQ의 내적이 0이라는 식으로, 넓이 조건은 두 직각삼각형의 넓이식으로 쓰세요. 두 식에서 q를 소거하면 p에 대한 간단한 식이 나옵니다.",
        "working": "1단계: P = (p, 0), Q = (10, q)로 놓는다. P, Q가 변의 양 끝점과 다르므로 0 < p < 10, 0 < q < 6이다.\n2단계: 넓이 조건. 삼각형 ADP는 밑변 p, 높이 6이므로 넓이가 3p이다. 삼각형 PBQ는 밑변 10 − p, 높이 q이므로 넓이가 (10 − p)q ÷ 2이다. 두 넓이가 같으므로 (10 − p)q = 6p ... (가)\n3단계: 직각 조건. 벡터 PD = (−p, 6), PQ = (10 − p, q)이고 PD · PQ = 0이므로 −p(10 − p) + 6q = 0, 즉 6q = p(10 − p) ... (나)\n4단계: (나)에서 q = p(10 − p) ÷ 6을 (가)에 대입하면 p(10 − p)² ÷ 6 = 6p이다. p > 0이므로 (10 − p)² = 36이고, 10 − p > 0이므로 10 − p = 6, 즉 p = 4이다. 그러면 q = 4 × 6 ÷ 6 = 4이고 0 < q < 6을 만족한다. (p = 0, q = 0이면 P = A, Q = B로 삼각형 ADP, PBQ가 생기지 않는 퇴화 경우이므로 제외되고, p = 16은 변 밖의 점이다.)\n5단계: 넓이 분해. 직사각형 넓이 60에서 바깥 세 삼각형을 뺀다. 삼각형 ADP = 3 × 4 = 12, 삼각형 PBQ = 6 × 4 ÷ 2 = 12, 삼각형 DCQ는 밑변 DC = 10, 높이 CQ = 6 − 4 = 2이므로 10이다. 따라서 삼각형 DPQ의 넓이는 60 − 12 − 12 − 10 = 26이다.\n6단계: 검산. D(0, 6), P(4, 0), Q(10, 4)에서 신발끈 공식으로 |0·(0 − 4) + 4·(4 − 6) + 10·(6 − 0)| ÷ 2 = |−8 + 60| ÷ 2 = 26이다. PD = (−4, 6), PQ = (6, 4)의 내적은 −24 + 24 = 0이다. 답은 26이다."
      },
      "en": {
        "prompt": "In the coordinate plane, rectangle ABCD has vertices A(0, 0), B(10, 0), C(10, 6) and D(0, 6). Point P lies on side AB, different from A and B, and point Q lies on side BC, different from B and C. Angle DPQ is a right angle (with vertex P), and triangles ADP and PBQ have equal area. Find the area of triangle DPQ.",
        "hint": "Write P = (p, 0) and Q = (10, q). Express the right angle as the dot product of vectors PD and PQ being 0, and the equal areas using the two right triangles. Eliminating q leaves a simple equation in p.",
        "working": "Step 1: Let P = (p, 0) and Q = (10, q). Since P and Q are not endpoints of their sides, 0 < p < 10 and 0 < q < 6.\nStep 2: Equal areas. Triangle ADP has base p and height 6, so its area is 3p. Triangle PBQ has base 10 − p and height q, so its area is (10 − p)q ÷ 2. Setting them equal gives (10 − p)q = 6p ... (1)\nStep 3: Right angle. Vectors PD = (−p, 6) and PQ = (10 − p, q) satisfy PD · PQ = 0, so −p(10 − p) + 6q = 0, i.e. 6q = p(10 − p) ... (2)\nStep 4: Substitute q = p(10 − p) ÷ 6 from (2) into (1): p(10 − p)² ÷ 6 = 6p. Since p > 0, (10 − p)² = 36, and since 10 − p > 0, 10 − p = 6, so p = 4. Then q = 4 × 6 ÷ 6 = 4, which satisfies 0 < q < 6. (The case p = 0, q = 0 would put P = A and Q = B, so triangles ADP and PBQ would be degenerate; it is excluded. The root p = 16 lies off the side.)\nStep 5: Area decomposition. Subtract the three outer triangles from the rectangle's area 60: triangle ADP = 3 × 4 = 12, triangle PBQ = 6 × 4 ÷ 2 = 12, triangle DCQ has base DC = 10 and height CQ = 6 − 4 = 2, so area 10. Hence the area of triangle DPQ is 60 − 12 − 12 − 10 = 26.\nStep 6: Check. With D(0, 6), P(4, 0), Q(10, 4), the shoelace formula gives |0·(0 − 4) + 4·(4 − 6) + 10·(6 − 0)| ÷ 2 = |−8 + 60| ÷ 2 = 26. Also PD = (−4, 6) and PQ = (6, 4) have dot product −24 + 24 = 0. The answer is 26."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,矩形 ABCD 的顶点为 A(0, 0)、B(10, 0)、C(10, 6)、D(0, 6)。点 P 在边 AB 上且不同于 A、B,点 Q 在边 BC 上且不同于 B、C。∠DPQ 是直角(顶点为 P),且三角形 ADP 与三角形 PBQ 的面积相等。求三角形 DPQ 的面积。",
        "hint": "设 P = (p, 0),Q = (10, q)。直角条件用向量 PD 与 PQ 的数量积为 0 表示,面积条件用两个直角三角形的面积表示。消去 q 后得到关于 p 的简单方程。",
        "working": "步骤 1:设 P = (p, 0),Q = (10, q)。因为 P、Q 都不是所在边的端点,所以 0 < p < 10,0 < q < 6。\n步骤 2:面积相等。三角形 ADP 的底为 p、高为 6,面积为 3p;三角形 PBQ 的底为 10 − p、高为 q,面积为 (10 − p)q ÷ 2。令二者相等,得 (10 − p)q = 6p ......(1)\n步骤 3:直角条件。向量 PD = (−p, 6),PQ = (10 − p, q),由 PD · PQ = 0 得 −p(10 − p) + 6q = 0,即 6q = p(10 − p) ......(2)\n步骤 4:将 (2) 中的 q = p(10 − p) ÷ 6 代入 (1),得 p(10 − p)² ÷ 6 = 6p。因 p > 0,故 (10 − p)² = 36;又 10 − p > 0,所以 10 − p = 6,p = 4。于是 q = 4 × 6 ÷ 6 = 4,满足 0 < q < 6。(p = 0、q = 0 时 P = A、Q = B,三角形 ADP 与 PBQ 退化,应排除;p = 16 在边之外。)\n步骤 5:面积分割。用矩形面积 60 减去外面三个三角形:三角形 ADP = 3 × 4 = 12,三角形 PBQ = 6 × 4 ÷ 2 = 12,三角形 DCQ 的底 DC = 10、高 CQ = 6 − 4 = 2,面积为 10。所以三角形 DPQ 的面积为 60 − 12 − 12 − 10 = 26。\n步骤 6:检验。D(0, 6)、P(4, 0)、Q(10, 4) 用鞋带公式得 |0·(0 − 4) + 4·(4 − 6) + 10·(6 − 0)| ÷ 2 = |−8 + 60| ÷ 2 = 26;又 PD = (−4, 6)、PQ = (6, 4) 的数量积为 −24 + 24 = 0。答案为 26。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "subsets",
      "combinations",
      "extremal-argument"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "한 축제에서 자원봉사자 600명을 모집했다. 도구는 n종류가 있고, 모든 자원봉사자는 정확히 k종류의 도구를 지닌다. 여기서 k는 모든 자원봉사자에게 같은 값이며 주최 측이 정할 수 있다. 어느 두 자원봉사자를 택해도, 각자가 상대는 지니지 않은 도구를 적어도 한 종류씩 지닌다. 이것이 가능하도록 하는 n의 최솟값을 구하시오.",
        "hint": "크기가 같은 서로 다른 두 집합 중 하나가 다른 하나에 포함될 수 있는지 생각해 보세요. 그러면 조건은 '집합이 모두 서로 다르다'와 같아지고, C(n, k)의 최댓값을 k에 대해 비교하면 됩니다.",
        "working": "1단계: 각 자원봉사자를 지닌 도구의 집합(크기 k)으로 나타낸다. 크기가 같은 서로 다른 두 집합 A, B에서 A가 B에 포함되려면 A = B여야 하므로, 서로 다르면 각자가 상대에 없는 원소를 가진다. 따라서 조건은 600개의 집합이 모두 서로 다르다는 것과 같다.\n2단계: 서로 다른 k-부분집합은 C(n, k)개뿐이므로 C(n, k) ≥ 600이어야 한다. (k = 0 또는 k = n이면 집합이 하나뿐이어서 불가능하다.)\n3단계: k를 바꿀 때의 최댓값. C(n, k + 1) = C(n, k) × (n − k) ÷ (k + 1)이고, 이 비율은 k < (n − 1) ÷ 2일 때 1보다 크고 그 이후에는 1 이하이다. 따라서 C(n, k)는 k가 n의 절반 근처일 때 최대이고, 최댓값은 C(n, ⌊n ÷ 2⌋)이다.\n4단계: 값을 계산한다. C(8, 4) = 70, C(9, 4) = 126, C(10, 5) = 252, C(11, 5) = 462, C(12, 6) = 924. 이 값은 n이 커질수록 증가한다.\n5단계: n ≤ 11이면 가능한 서로 다른 집합은 최대 462개이므로 600명에 부족하다. n = 12, k = 6이면 924개의 서로 다른 집합이 있으므로 그중 600개를 골라 배정할 수 있다.\n6단계: 검산. 462 < 600 ≤ 924이므로 최솟값은 n = 12이다."
      },
      "en": {
        "prompt": "A festival recruits 600 volunteers. There are n kinds of tools, and every volunteer carries exactly k kinds of tools, where k is the same for all volunteers and may be chosen by the organisers. For any two volunteers, each of them carries at least one kind of tool that the other does not carry. Find the least n for which this is possible.",
        "hint": "Can one of two distinct sets of the same size be contained in the other? If not, the condition just says all the sets are different, so compare the largest possible value of C(n, k) over k.",
        "working": "Step 1: Represent each volunteer by the set of k tool kinds carried. If A and B are sets of the same size and A is contained in B, then A = B. So for distinct sets each has an element the other lacks, and the condition is equivalent to all 600 sets being distinct.\nStep 2: There are only C(n, k) distinct k-element subsets, so we need C(n, k) ≥ 600. (If k = 0 or k = n there is just one set, which is impossible.)\nStep 3: Maximise over k. C(n, k + 1) = C(n, k) × (n − k) ÷ (k + 1), and this ratio exceeds 1 when k < (n − 1) ÷ 2 and is at most 1 afterwards. So C(n, k) is greatest for k near half of n, with maximum C(n, ⌊n ÷ 2⌋).\nStep 4: Compute: C(8, 4) = 70, C(9, 4) = 126, C(10, 5) = 252, C(11, 5) = 462, C(12, 6) = 924. These increase with n.\nStep 5: For n ≤ 11 there are at most 462 distinct sets, too few for 600 volunteers. For n = 12 and k = 6 there are 924 distinct sets, so 600 of them can be assigned.\nStep 6: Check: 462 < 600 ≤ 924, so the least value is n = 12."
      },
      "zh-Hans": {
        "prompt": "某音乐节招募了 600 名志愿者。共有 n 种工具,每位志愿者恰好携带 k 种工具,其中 k 对所有志愿者相同,并可由主办方选定。任取两位志愿者,每人都至少携带一种对方没有携带的工具。求使这一安排可行的 n 的最小值。",
        "hint": "思考两个大小相同的不同集合,其中一个是否可能包含于另一个。若不可能,则条件等价于所有集合互不相同,于是只需比较 C(n, k) 随 k 变化的最大值。",
        "working": "步骤 1:把每位志愿者用其所带工具的集合(大小为 k)表示。若 A、B 大小相同且 A 包含于 B,则 A = B。所以只要两个集合不同,各自都有对方没有的元素,因此条件等价于 600 个集合两两不同。\n步骤 2:不同的 k 元子集只有 C(n, k) 个,故需 C(n, k) ≥ 600。(若 k = 0 或 k = n,则只有一个集合,不可能。)\n步骤 3:对 k 取最大。C(n, k + 1) = C(n, k) × (n − k) ÷ (k + 1),当 k < (n − 1) ÷ 2 时该比值大于 1,之后不超过 1。所以 k 接近 n 的一半时 C(n, k) 最大,最大值为 C(n, ⌊n ÷ 2⌋)。\n步骤 4:计算:C(8, 4) = 70,C(9, 4) = 126,C(10, 5) = 252,C(11, 5) = 462,C(12, 6) = 924,且随 n 增大而增大。\n步骤 5:当 n ≤ 11 时,最多只有 462 个不同的集合,不够 600 人;当 n = 12、k = 6 时有 924 个不同的集合,可从中取 600 个分配。\n步骤 6:检验:462 < 600 ≤ 924,所以最小值为 n = 12。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "radical",
      "prime-factorization",
      "optimization"
    ],
    "answer": "63",
    "version": {
      "ko": {
        "prompt": "x < y인 양의 정수 x, y가 √x + √y = √1323을 만족한다. y − x의 최솟값을 구하시오.",
        "hint": "양변을 제곱하면 √(xy)가 유리수여야 합니다. 그러면 x와 y는 같은 제곱 인수 없는 부분을 가집니다. 1323을 소인수분해해 보세요.",
        "working": "1단계: 양변을 제곱하면 x + y + 2√(xy) = 1323이므로 √(xy) = (1323 − x − y) ÷ 2는 유리수이다. xy는 정수이므로 정수의 제곱근이 유리수이면 정수이고, xy는 완전제곱수이다.\n2단계: x = s·a²(s는 제곱 인수가 없는 양의 정수)로 쓰자. xy = s·a²·y가 완전제곱수이면 s·y가 완전제곱수이고, s가 제곱 인수가 없으므로 y = s·b²(b는 양의 정수)이다.\n3단계: 그러면 √x + √y = (a + b)√s = √1323이다. 1323 = 3³ × 7² = 3 × 21²이므로 s(a + b)² = 3 × 21²이다. 양변의 제곱 인수 없는 부분을 비교하면 s = 3이고 a + b = 21이다.\n4단계: y − x = 3(b² − a²) = 3(b − a)(b + a) = 63(b − a)이다. x < y이므로 b > a이다.\n5단계: a + b = 21이 홀수이므로 b − a도 홀수이고, 최솟값은 1이다. 이때 a = 10, b = 11, x = 300, y = 363이다.\n6단계: 검산. √300 + √363 = 10√3 + 11√3 = 21√3 = √(441 × 3) = √1323이고 y − x = 63이다. 따라서 최솟값은 63이다."
      },
      "en": {
        "prompt": "Positive integers x and y with x < y satisfy √x + √y = √1323. Find the smallest possible value of y − x.",
        "hint": "Squaring shows that √(xy) must be rational, which forces x and y to have the same square-free part. Factor 1323 into primes.",
        "working": "Step 1: Squaring gives x + y + 2√(xy) = 1323, so √(xy) = (1323 − x − y) ÷ 2 is rational. Since xy is an integer, a rational square root means it is an integer, so xy is a perfect square.\nStep 2: Write x = s·a² with s square-free. Since xy = s·a²·y is a perfect square, s·y is a perfect square, and because s is square-free, y = s·b² for a positive integer b.\nStep 3: Then √x + √y = (a + b)√s = √1323. Since 1323 = 3³ × 7² = 3 × 21², we get s(a + b)² = 3 × 21². Comparing square-free parts gives s = 3 and a + b = 21.\nStep 4: y − x = 3(b² − a²) = 3(b − a)(b + a) = 63(b − a). As x < y, b > a.\nStep 5: Since a + b = 21 is odd, b − a is odd, so its least value is 1. This gives a = 10, b = 11, x = 300, y = 363.\nStep 6: Check: √300 + √363 = 10√3 + 11√3 = 21√3 = √(441 × 3) = √1323, and y − x = 63. The minimum is 63."
      },
      "zh-Hans": {
        "prompt": "正整数 x、y 满足 x < y 且 √x + √y = √1323。求 y − x 的最小可能值。",
        "hint": "两边平方可知 √(xy) 必为有理数,从而 x 与 y 的无平方因子部分相同。先对 1323 做质因数分解。",
        "working": "步骤 1:两边平方得 x + y + 2√(xy) = 1323,所以 √(xy) = (1323 − x − y) ÷ 2 是有理数。因 xy 为整数,其平方根为有理数则必为整数,故 xy 是完全平方数。\n步骤 2:设 x = s·a²,其中 s 无平方因子。由 xy = s·a²·y 为完全平方数,知 s·y 为完全平方数;又 s 无平方因子,所以 y = s·b²(b 为正整数)。\n步骤 3:于是 √x + √y = (a + b)√s = √1323。因 1323 = 3³ × 7² = 3 × 21²,得 s(a + b)² = 3 × 21²。比较两边的无平方因子部分,得 s = 3,a + b = 21。\n步骤 4:y − x = 3(b² − a²) = 3(b − a)(b + a) = 63(b − a)。由 x < y 知 b > a。\n步骤 5:因 a + b = 21 为奇数,b − a 也是奇数,最小值为 1。此时 a = 10,b = 11,x = 300,y = 363。\n步骤 6:检验:√300 + √363 = 10√3 + 11√3 = 21√3 = √(441 × 3) = √1323,且 y − x = 63。故最小值为 63。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "geometric-probability",
      "annulus",
      "tangent-line"
    ],
    "answer": "23",
    "version": {
      "ko": {
        "prompt": "점 (x, y)를 영역 |x − 3| + |y + 2| ≤ 10에서 균등하게 임의로 택한다. ((x − 3)² + (y + 2)² − 20)((x − 3)² + (y + 2)² − 50) ≤ 0일 확률은 서로소인 양의 정수 m, n에 대해 mπ/n의 꼴로 나타낼 수 있다. m + n을 구하시오.",
        "hint": "u = x − 3, v = y + 2로 놓으면 중심이 원점입니다. 곱이 0 이하라는 조건을 u² + v²의 범위로 바꾸고, 바깥 원이 마름모의 네 변에 접하는지 확인하세요.",
        "working": "1단계: u = x − 3, v = y + 2로 평행이동하면 영역은 |u| + |v| ≤ 10이다. 이는 두 대각선의 길이가 모두 20인 정사각형이므로 넓이는 20 × 20 ÷ 2 = 200이다.\n2단계: r² = u² + v²라 하면 조건은 (r² − 20)(r² − 50) ≤ 0이다. 두 인수의 부호가 다르거나 0일 때이므로 20 ≤ u² + v² ≤ 50이다.\n3단계: 바깥 원의 반지름은 √50이다. 원점에서 직선 u + v = 10까지의 거리는 10 ÷ √2 = √50이므로 이 원은 네 변에 접한다(접점 (5, 5) 등). 실제로 코시–슈바르츠 부등식에 의해 |u| + |v| ≤ √2 · √(u² + v²) ≤ √2 · √50 = 10이므로, 원판 전체가 영역 안에 있다.\n4단계: 따라서 조건을 만족하는 영역은 영역 안에 완전히 들어 있는 고리 모양이고, 넓이는 π(50 − 20) = 30π이다. (경계 위의 점은 넓이가 0이어서 영향이 없다.)\n5단계: 확률은 30π ÷ 200 = 3π/20이다. 3과 20은 서로소이므로 m + n = 3 + 20 = 23이다.\n6단계: 검산. 고리가 영역에 완전히 포함되므로 분모에 영역의 넓이 200을 그대로 쓸 수 있고, 값 3π/20 ≈ 0.471은 0과 1 사이이다."
      },
      "en": {
        "prompt": "A point (x, y) is chosen uniformly at random from the region |x − 3| + |y + 2| ≤ 10. The probability that ((x − 3)² + (y + 2)² − 20)((x − 3)² + (y + 2)² − 50) ≤ 0 can be written as mπ/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Let u = x − 3 and v = y + 2 to centre everything at the origin. Turn the product condition into bounds on u² + v², and check whether the outer circle touches the four sides of the diamond.",
        "working": "Step 1: Translate with u = x − 3, v = y + 2. The region becomes |u| + |v| ≤ 10, a square whose diagonals both have length 20, so its area is 20 × 20 ÷ 2 = 200.\nStep 2: Let r² = u² + v². The condition is (r² − 20)(r² − 50) ≤ 0, which holds exactly when the two factors have opposite signs or one is zero, i.e. 20 ≤ u² + v² ≤ 50.\nStep 3: The outer radius is √50. The distance from the origin to the line u + v = 10 is 10 ÷ √2 = √50, so this circle is tangent to the four sides (for example at (5, 5)). Indeed, by Cauchy–Schwarz, |u| + |v| ≤ √2 · √(u² + v²) ≤ √2 · √50 = 10, so the whole disk lies inside the region.\nStep 4: So the favourable set is a ring lying entirely inside the region, with area π(50 − 20) = 30π. (Points on the boundary circles have zero area and do not matter.)\nStep 5: The probability is 30π ÷ 200 = 3π/20. Since 3 and 20 are relatively prime, m + n = 3 + 20 = 23.\nStep 6: Check: the ring lies completely within the region, so dividing by the full area 200 is valid, and 3π/20 ≈ 0.471 lies between 0 and 1."
      },
      "zh-Hans": {
        "prompt": "从区域 |x − 3| + |y + 2| ≤ 10 中均匀随机地取一点 (x, y)。使 ((x − 3)² + (y + 2)² − 20)((x − 3)² + (y + 2)² − 50) ≤ 0 成立的概率可写成 mπ/n,其中 m、n 为互质的正整数。求 m + n。",
        "hint": "令 u = x − 3,v = y + 2,使中心位于原点。把乘积条件化为 u² + v² 的范围,并检验外圆是否与菱形的四条边相切。",
        "working": "步骤 1:作平移 u = x − 3,v = y + 2,区域变为 |u| + |v| ≤ 10。这是对角线长均为 20 的正方形,面积为 20 × 20 ÷ 2 = 200。\n步骤 2:记 r² = u² + v²,条件为 (r² − 20)(r² − 50) ≤ 0,当且仅当两个因式异号或有一个为 0,即 20 ≤ u² + v² ≤ 50。\n步骤 3:外圆半径为 √50。原点到直线 u + v = 10 的距离为 10 ÷ √2 = √50,所以该圆与四条边相切(如切点 (5, 5))。事实上,由柯西不等式,|u| + |v| ≤ √2 · √(u² + v²) ≤ √2 · √50 = 10,故整个圆盘都在区域内。\n步骤 4:因此满足条件的部分是完全落在区域内的圆环,面积为 π(50 − 20) = 30π。(边界圆上的点面积为 0,不影响结果。)\n步骤 5:概率为 30π ÷ 200 = 3π/20。3 与 20 互质,所以 m + n = 3 + 20 = 23。\n步骤 6:检验:圆环完全含于区域内,故可直接除以区域的总面积 200;且 3π/20 ≈ 0.471 介于 0 与 1 之间。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "mean",
      "median-data",
      "range",
      "casework"
    ],
    "answer": "75",
    "version": {
      "ko": {
        "prompt": "정수 7개로 이루어진 목록에 1, 4, 6, 10, 13이 들어 있고, 나머지 두 정수를 x, y (x ≤ y)라 하자. x, y는 목록의 다른 수와 같아도 된다. 이 목록의 평균은 중앙값과 같고 범위(최댓값 − 최솟값)는 12이다. 가능한 모든 순서쌍 (x, y)에 대한 xy의 값을 모두 더한 합을 구하시오.",
        "hint": "범위가 12이고 1과 13이 이미 있으므로 x, y의 구간이 정해집니다. 중앙값은 목록의 한 원소이므로 정수 m이고 전체 합은 7m입니다. 이로 m의 후보를 줄인 뒤, 각 m에서 실제로 4번째 수가 m이 되는지 확인하세요.",
        "working": "1단계: 1과 13이 목록에 있으므로 범위는 최소 12이고, 12가 되려면 최솟값 1, 최댓값 13이어야 한다. 따라서 1 ≤ x ≤ y ≤ 13이다.\n2단계: 중앙값은 7개 수 중 4번째 수이므로 정수 m이고, 평균이 m이므로 전체 합은 7m이다. 알려진 수의 합이 1 + 4 + 6 + 10 + 13 = 34이므로 x + y = 7m − 34이고, 2 ≤ x + y ≤ 26에서 36 ≤ 7m ≤ 60이다. 따라서 7m = 42, 49, 56, 즉 m = 6, 7, 8이고 x + y는 각각 8, 15, 22이다.\n3단계: m = 6, x + y = 8. 후보는 (1, 7), (2, 6), (3, 5), (4, 4)이다. 정렬하면 (1, 7)은 1, 1, 4, 6, 7, 10, 13으로 4번째 수가 6이고, (2, 6)은 1, 2, 4, 6, 6, 10, 13으로 4번째 수가 6이다. (3, 5)는 1, 3, 4, 5, 6, 10, 13으로 중앙값이 5이고, (4, 4)는 1, 4, 4, 4, 6, 10, 13으로 중앙값이 4이므로 둘은 제외된다.\n4단계: m = 7, x + y = 15. 중앙값이 7이 되려면 7이 목록에 있어야 한다. 7보다 작은 알려진 수는 1, 4, 6의 세 개이므로 x ≤ 6이면 7 이하의 수가 4개 이상이 되어 4번째 수가 6 이하이다. 따라서 x ≥ 7이고 x + y = 15에서 (7, 8)뿐이다. 정렬하면 1, 4, 6, 7, 8, 10, 13으로 중앙값 7이다.\n5단계: m = 8, x + y = 22이면 x ≥ 9이다(y ≤ 13). 그러면 8보다 작은 수는 1, 4, 6뿐이고 4번째 수는 min(x, 10) ≥ 9이므로 중앙값이 8일 수 없다. 이 경우는 없다.\n6단계: 가능한 쌍은 (1, 7), (2, 6), (7, 8)이다. 검산: 합이 42, 42, 49이므로 평균은 6, 6, 7로 각각 중앙값과 같고 범위는 모두 12이다. 구하는 합은 7 + 12 + 56 = 75이다."
      },
      "en": {
        "prompt": "A list of seven integers consists of 1, 4, 6, 10, 13 and two further integers x and y with x ≤ y; either may equal a value already in the list. The mean of the list equals its median, and the range (largest minus smallest) is 12. Find the sum of the values of xy over all possible ordered pairs (x, y).",
        "hint": "Since 1 and 13 are already present and the range is 12, x and y are confined to an interval. The median is an entry of the list, so it is an integer m and the total is 7m. Use this to narrow down m, then check in each case that the 4th number really is m.",
        "working": "Step 1: Since 1 and 13 are in the list, the range is at least 12, and equality forces smallest 1 and largest 13. Hence 1 ≤ x ≤ y ≤ 13.\nStep 2: The median is the 4th of the 7 numbers, so it is an integer m, and the mean equals m, so the total is 7m. The known entries sum to 1 + 4 + 6 + 10 + 13 = 34, so x + y = 7m − 34. From 2 ≤ x + y ≤ 26 we get 36 ≤ 7m ≤ 60, so 7m = 42, 49 or 56, i.e. m = 6, 7, 8 with x + y = 8, 15, 22.\nStep 3: Case m = 6, x + y = 8. Candidates are (1, 7), (2, 6), (3, 5), (4, 4). Sorted, (1, 7) gives 1, 1, 4, 6, 7, 10, 13 with 4th entry 6, and (2, 6) gives 1, 2, 4, 6, 6, 10, 13 with 4th entry 6. But (3, 5) gives 1, 3, 4, 5, 6, 10, 13 with median 5, and (4, 4) gives 1, 4, 4, 4, 6, 10, 13 with median 4, so these two fail.\nStep 4: Case m = 7, x + y = 15. The median 7 must be in the list. Only three known entries, 1, 4, 6, are below 7, so if x ≤ 6 there would be at least four entries at most 6 and the 4th entry would be at most 6. So x ≥ 7, and x + y = 15 leaves only (7, 8). Sorted: 1, 4, 6, 7, 8, 10, 13, median 7.\nStep 5: Case m = 8, x + y = 22. Since y ≤ 13, x ≥ 9. Then the only entries below 8 are 1, 4, 6, and the 4th entry is min(x, 10) ≥ 9, so the median cannot be 8. No pairs here.\nStep 6: The valid pairs are (1, 7), (2, 6), (7, 8). Check: the totals are 42, 42, 49, so the means are 6, 6, 7, each equal to the median, and the range is 12 each time. The required sum is 7 + 12 + 56 = 75."
      },
      "zh-Hans": {
        "prompt": "一个由七个整数组成的数列包含 1、4、6、10、13,另外两个整数记为 x 和 y(x ≤ y),它们可以与数列中已有的数相同。该数列的平均数等于中位数,极差(最大值减最小值)为 12。求所有可能的有序数对 (x, y) 对应的 xy 之和。",
        "hint": "数列中已有 1 和 13,极差为 12,这就限定了 x、y 的取值范围。中位数是数列中的一项,所以是整数 m,总和为 7m。先用它缩小 m 的范围,再逐一检验每种情形下第 4 个数是否确实等于 m。",
        "working": "步骤 1:数列中有 1 和 13,所以极差至少为 12;等于 12 时必须最小值为 1、最大值为 13。因此 1 ≤ x ≤ y ≤ 13。\n步骤 2:中位数是七个数中的第 4 个,所以是整数 m,平均数也等于 m,故总和为 7m。已知各项之和为 1 + 4 + 6 + 10 + 13 = 34,所以 x + y = 7m − 34。由 2 ≤ x + y ≤ 26 得 36 ≤ 7m ≤ 60,故 7m = 42、49 或 56,即 m = 6、7、8,对应 x + y = 8、15、22。\n步骤 3:m = 6,x + y = 8。候选为 (1, 7)、(2, 6)、(3, 5)、(4, 4)。排序后,(1, 7) 得 1, 1, 4, 6, 7, 10, 13,第 4 项为 6;(2, 6) 得 1, 2, 4, 6, 6, 10, 13,第 4 项为 6。而 (3, 5) 得 1, 3, 4, 5, 6, 10, 13,中位数为 5;(4, 4) 得 1, 4, 4, 4, 6, 10, 13,中位数为 4,这两组不符合。\n步骤 4:m = 7,x + y = 15。中位数 7 必须在数列中。已有的小于 7 的数只有 1、4、6 三个,若 x ≤ 6,则不超过 6 的数至少有四个,第 4 项不超过 6。所以 x ≥ 7,结合 x + y = 15 只有 (7, 8)。排序得 1, 4, 6, 7, 8, 10, 13,中位数为 7。\n步骤 5:m = 8,x + y = 22。因 y ≤ 13,故 x ≥ 9。此时小于 8 的数只有 1、4、6,第 4 项为 min(x, 10) ≥ 9,中位数不可能是 8。此情形无解。\n步骤 6:符合条件的数对为 (1, 7)、(2, 6)、(7, 8)。检验:总和分别为 42、42、49,平均数为 6、6、7,均等于中位数,且极差都是 12。所求之和为 7 + 12 + 56 = 75。"
      }
    }
  },
  {
    "number": 16,
    "tags": [
      "parity",
      "invariant",
      "optimization"
    ],
    "answer": "129",
    "version": {
      "ko": {
        "prompt": "칠판에 정수 331개가 적혀 있는데, 그중 201개는 짝수이고 130개는 홀수입니다. 한 번의 조작에서는 칠판의 수 세 개를 골라 지운 뒤, 그 세 수의 합 또는 곱 중 하나(조작마다 선택)를 새로 적습니다. 조작을 여러 번 한 끝에 칠판에 짝수가 하나도 남지 않게 되었을 때, 칠판에 남아 있는 수의 개수가 될 수 있는 가장 큰 값을 구하시오.",
        "hint": "짝수 두 개와 홀수 한 개를 골라 곱하면 짝수가 하나 생기지만, 합으로 바꾸면 홀수가 생깁니다. 한 번의 조작으로 짝수의 개수가 몇 개까지 줄어드는지, 그리고 짝수 201개가 홀수 개라는 사실이 어떤 조작을 반드시 요구하는지 따져 보세요.",
        "working": "1) 홀수의 개수는 절대 늘지 않습니다. 새로 적은 수가 홀수이려면 고른 세 수 중 홀수가 최소 하나 있어야 하고, 그러면 홀수가 최소 한 개 지워지고 최대 한 개 생기기 때문입니다.\n2) 고른 세 수 중 짝수가 k개일 때 짝수의 개수 변화를 살핍니다. k=0이면 세 홀수의 합과 곱은 모두 홀수이므로 짝수는 그대로입니다. k=1이면 (짝수 1, 홀수 2)의 합과 곱은 모두 짝수이므로 짝수 하나를 지우고 하나를 적어 변화가 없습니다. k=2이면 합은 홀수이므로 짝수가 2개 줄고, 곱은 짝수이므로 1개 줄어듭니다. k=3이면 합과 곱이 모두 짝수이므로 2개 줄어듭니다.\n3) 따라서 한 번의 조작으로 짝수는 0, 1, 2개만 줄고, 정확히 1개 줄어드는 경우는 '짝수 2개와 홀수 1개의 곱' 하나뿐입니다. 이 조작은 홀수를 하나 지우고 짝수를 하나 만들므로 홀수가 1개 줄어듭니다.\n4) 짝수가 201개 있고 모두 없애야 하므로 줄어든 개수의 총합이 201로 홀수입니다. 0이나 2만으로는 홀수를 만들 수 없으므로, 위의 곱 조작이 적어도 한 번은 있어야 합니다. 그러면 홀수가 최소 1개 줄어들고 이후 늘지 않으므로, 마지막에 남는 홀수는 130 − 1 = 129개 이하입니다. 짝수가 모두 사라졌으니 남은 수의 개수는 129 이하입니다.\n5) 129가 가능함을 보입니다. 먼저 짝수 두 개와 홀수 한 개의 곱을 적으면 짝수 200개, 홀수 129개가 됩니다. 이후 짝수 두 개와 홀수 한 개의 합을 적는 조작을 100번 하면, 매번 짝수는 2개 줄고 홀수는 (하나를 쓰고 하나가 생겨) 129개로 유지됩니다.\n6) 검산: 조작은 모두 101번이고 331 − 2×101 = 129이며, 마지막 칠판에는 홀수 129개만 있습니다. 따라서 답은 129입니다."
      },
      "en": {
        "prompt": "A board shows 331 integers: 201 of them are even and 130 are odd. In one move you choose any three numbers on the board, erase them, and write either their sum or their product (your choice each move). After some number of moves, no even number remains on the board. What is the largest possible number of entries on the board at that moment?",
        "hint": "Two evens and one odd multiply to an even number but add to an odd number. Work out how many even entries a single move can remove, and what the fact that 201 is odd forces you to do at least once.",
        "working": "1) The number of odd entries never increases. A new odd entry can only come from a choice containing at least one odd entry, so at least one odd is erased and at most one is written.\n2) Let k be the number of evens among the three chosen numbers, and track the count of evens. If k = 0, the sum and product of three odds are odd, so the even count is unchanged. If k = 1, the sum and product of (1 even, 2 odds) are even, so one even is erased and one is written: no change. If k = 2, the sum is odd, which removes 2 evens, while the product is even, which removes 1. If k = 3, the sum and product are even, which removes 2.\n3) So one move removes 0, 1 or 2 evens, and it removes exactly 1 only when we multiply two evens and one odd. That move erases an odd entry and creates an even one, so the odd count drops by 1.\n4) All 201 evens must disappear, so the total decrease is 201, which is odd. Moves that remove 0 or 2 cannot produce an odd total, so the product move must be used at least once. The odd count then falls by at least 1 and never rises, so at most 130 − 1 = 129 odds remain. The board has no evens at the end, so there are at most 129 entries.\n5) Now show 129 is attainable. First multiply two evens and one odd: 200 evens and 129 odds remain. Then perform 100 moves, each writing the sum of two evens and one odd. Each move removes 2 evens and keeps the odd count at 129 (one odd is erased, one is written).\n6) Check: there are 101 moves in all, 331 − 2×101 = 129, and the final board consists of exactly 129 odd numbers. The answer is 129."
      },
      "zh-Hans": {
        "prompt": "黑板上写着 331 个整数,其中 201 个是偶数,130 个是奇数。每次操作任选黑板上的三个数,将它们擦去,再写上这三个数的和或积(每次可自行选择)。经过若干次操作后,黑板上不再有偶数。此时黑板上数的个数最多可能是多少?",
        "hint": "两个偶数与一个奇数相乘得到偶数,相加则得到奇数。想一想一次操作最多能消去几个偶数,以及 201 是奇数这一事实迫使你至少做一次哪种操作。",
        "working": "1) 奇数的个数永远不会增加。新写出的数要成为奇数,所选三个数中至少要有一个奇数,于是至少擦去一个奇数,至多写上一个奇数。\n2) 设所选三个数中有 k 个偶数,观察偶数个数的变化。k=0 时,三个奇数的和与积都是奇数,偶数个数不变。k=1 时,(1 个偶数、2 个奇数)的和与积都是偶数,擦去一个偶数又写上一个偶数,没有变化。k=2 时,和为奇数,偶数减少 2 个;积为偶数,偶数减少 1 个。k=3 时,和与积都是偶数,偶数减少 2 个。\n3) 因此一次操作只能使偶数减少 0、1 或 2 个,恰好减少 1 个只发生在“两个偶数与一个奇数相乘”时。这一操作擦去一个奇数并产生一个偶数,所以奇数减少 1 个。\n4) 201 个偶数全部消失,总减少量为 201,是奇数。只靠减少 0 或 2 个的操作无法得到奇数的总和,所以上述乘积操作至少出现一次。于是奇数至少减少 1 个,并且之后不会增加,最后剩下的奇数至多 130 − 1 = 129 个。末状态没有偶数,所以黑板上至多有 129 个数。\n5) 再说明 129 可以达到。先将两个偶数与一个奇数相乘,剩下 200 个偶数和 129 个奇数。然后进行 100 次操作,每次写上两个偶数与一个奇数的和:每次减少 2 个偶数,奇数个数保持 129(擦去一个奇数,又写上一个奇数)。\n6) 检验:共 101 次操作,331 − 2×101 = 129,最终黑板上恰有 129 个奇数。答案是 129。"
      }
    }
  },
  {
    "number": 17,
    "tags": [
      "permutations",
      "combinations",
      "casework"
    ],
    "answer": "540",
    "version": {
      "ko": {
        "prompt": "로봇 6대가 시간 측정 경기를 합니다. 정확히 같은 기록을 낸 로봇들은 동점이고, 한 경기 결과는 '어느 로봇들이 같은 기록을 공유하는가'와 '서로 다른 기록들을 빠른 것부터 느린 것 순으로 나열한 순서'로 정해집니다. 같은 기록을 낸 로봇들 사이에는 순서를 매기지 않습니다. 서로 다른 기록이 정확히 3가지인 결과는 모두 몇 가지입니까?",
        "hint": "6대를 서로 다른 3개의 묶음으로 나누는 방법을 묶음의 크기에 따라 나누어 센 다음, 묶음 3개를 순서대로 놓는 방법을 곱하세요. 같은 묶음 안의 로봇끼리는 추가로 줄 세우지 않습니다.",
        "working": "1) 서로 다른 기록이 정확히 3가지이므로 로봇 6대는 비어 있지 않은 3개의 동점 묶음으로 나뉩니다. 묶음의 크기는 합이 6인 세 양의 정수이고, 가능한 경우는 {4,1,1}, {3,2,1}, {2,2,2}입니다.\n2) 크기가 {4,1,1}이면 4대를 고르는 방법이 C(6,4) = 15가지이고, 남은 두 대는 각각 하나씩의 묶음이 되므로 나눔은 15가지입니다.\n3) 크기가 {3,2,1}이면 3대를 고르고 남은 3대 중 2대를 고르므로 C(6,3)×C(3,2) = 20×3 = 60가지입니다.\n4) 크기가 {2,2,2}이면 6대를 두 대씩 세 쌍으로 나누는 방법은 6! ÷ (2!×2!×2!×3!) = 15가지입니다.\n5) 따라서 묶음으로 나누는 방법은 모두 15 + 60 + 15 = 90가지입니다.\n6) 각 나눔에서 3개의 묶음은 서로 다른 로봇으로 이루어져 구별되고 기록이 모두 다르므로, 빠른 순서로 놓는 방법은 3! = 6가지입니다. 묶음 안에서는 순서를 따로 정하지 않으므로 추가 곱셈이 없습니다.\n7) 검산: 90 × 6 = 540이고, 이는 제2종 스털링 수 S(6,3) = 90에 3!을 곱한 값과 같습니다. 답은 540입니다."
      },
      "en": {
        "prompt": "Six robots take part in a time trial. Robots that record exactly the same time are tied. An outcome specifies which robots share each recorded time, together with the order of the distinct times from fastest to slowest. Robots in a tied group are not ordered among themselves. How many outcomes are possible in which exactly three different times are recorded?",
        "hint": "Count the ways to split the six robots into three groups by cases on the group sizes, then multiply by the number of ways to order the three groups. There is no extra ordering inside a tied group.",
        "working": "1) Exactly three different times means the six robots split into three nonempty tied groups. The group sizes are three positive integers with sum 6, so the possible size patterns are {4,1,1}, {3,2,1} and {2,2,2}.\n2) For sizes {4,1,1}, choose the four tied robots in C(6,4) = 15 ways; each remaining robot forms its own group, so there are 15 splits.\n3) For sizes {3,2,1}, choose the group of 3 and then the group of 2 from the other three robots: C(6,3)×C(3,2) = 20×3 = 60 splits.\n4) For sizes {2,2,2}, the number of ways to divide the robots into three unordered pairs is 6! ÷ (2!×2!×2!×3!) = 15.\n5) So there are 15 + 60 + 15 = 90 ways to split the robots into three groups.\n6) In each split the three groups consist of different robots, so they are distinguishable and have different times; ordering them from fastest to slowest can be done in 3! = 6 ways. Nothing more is multiplied for order inside a group.\n7) Check: 90 × 6 = 540, which equals 3! times the Stirling number S(6,3) = 90. The answer is 540."
      },
      "zh-Hans": {
        "prompt": "六台机器人参加计时赛。成绩完全相同的机器人并列。一种结果由“哪些机器人共享同一成绩”以及“各不相同的成绩从快到慢的先后顺序”共同确定,并列的机器人之间不再排先后。恰好出现三种不同成绩的结果共有多少种?",
        "hint": "先按各组的大小分情况,数出把六台机器人分成三组的方法数,再乘以三个组的排序方法数。同一并列组内部不再另外排序。",
        "working": "1) 恰好有三种不同成绩,说明六台机器人被分成三个非空的并列组。各组人数是和为 6 的三个正整数,可能的人数类型为 {4,1,1}、{3,2,1}、{2,2,2}。\n2) 类型 {4,1,1}:选出并列的 4 台有 C(6,4) = 15 种,其余两台各自成组,共 15 种分法。\n3) 类型 {3,2,1}:先选 3 台一组,再从其余 3 台中选 2 台一组,共 C(6,3)×C(3,2) = 20×3 = 60 种分法。\n4) 类型 {2,2,2}:把六台机器人平均分成三个无序的对,方法数为 6! ÷ (2!×2!×2!×3!) = 15。\n5) 因此分成三组共有 15 + 60 + 15 = 90 种分法。\n6) 每种分法中三个组由不同的机器人组成,可以区分,且成绩互不相同,按从快到慢排列有 3! = 6 种。组内不需要再排序,所以没有额外的乘数。\n7) 检验:90 × 6 = 540,等于第二类斯特林数 S(6,3) = 90 乘以 3!。答案是 540。"
      }
    }
  },
  {
    "number": 18,
    "tags": [
      "eulers-totient-function",
      "modular-exponentiation",
      "casework"
    ],
    "answer": "80",
    "version": {
      "ko": {
        "prompt": "0 ≤ n ≤ 999인 정수 n 중에서 n^20 − 1이 1000의 배수가 되는 n은 모두 몇 개입니까?",
        "hint": "1000 = 8 × 125로 나누어 생각하세요. 125에서는 n^20 = (n^4)^5이고, n^4 = 1 + 5k라 쓴 뒤 (1 + 5k)^5을 전개했을 때 어느 항부터 125의 배수가 되는지 살펴보세요.",
        "working": "1) 1000 = 8 × 125이고 두 수는 서로소이므로 n^20 ≡ 1 (mod 8)과 n^20 ≡ 1 (mod 125)를 동시에 만족하는 경우를 세면 됩니다. n이 짝수이면 n^20이 짝수이고, 5의 배수이면 n^20이 5의 배수이므로 1과 합동일 수 없습니다. 따라서 n은 2와 5 모두와 서로소여야 합니다.\n2) 법 8: n이 홀수이면 n² ≡ 1 (mod 8)이므로 n^20 = (n²)^10 ≡ 1입니다. 홀수 나머지 1, 3, 5, 7 네 개가 모두 조건을 만족합니다.\n3) 법 125: n이 5와 서로소이면 페르마의 소정리에 의해 n^4 = 1 + 5k (k는 정수)로 쓸 수 있습니다. 이때 n^20 = (1 + 5k)^5 = 1 + 5·5k + 10·25k² + (125의 배수) = 1 + 25k + 250k² + ... ≡ 1 + 25k (mod 125)입니다. 따라서 n^20 ≡ 1 (mod 125)일 필요충분조건은 5 | k, 즉 n^4 ≡ 1 (mod 25)입니다.\n4) n^4 − 1 = (n − 1)(n + 1)(n² + 1)이 25의 배수인 n을 구합니다. n ≡ 1 (mod 5)이면 n + 1과 n² + 1은 5의 배수가 아니므로 25 | n − 1이고, n ≡ 24 (mod 25)도 같은 이유로 n ≡ 4 (mod 5)에서 나옵니다. n ≡ 2 또는 3 (mod 5)이면 n − 1과 n + 1이 5의 배수가 아니므로 n² ≡ −1 (mod 25)가 필요합니다. n ≡ 2 (mod 5)인 나머지 2, 7, 12, 17, 22 중 제곱이 24 (mod 25)인 것은 7뿐이고, n ≡ 3 (mod 5)인 3, 8, 13, 18, 23 중에서는 18뿐입니다. 따라서 법 25에서 해는 1, 7, 18, 24의 4개입니다.\n5) 조건은 n mod 25에만 의존하므로, 법 125에서는 각 해가 n = r + 25t (t = 0, 1, 2, 3, 4)로 5개씩 올라가 4 × 5 = 20개입니다.\n6) 중국인의 나머지 정리에 의해 법 1000에서 해의 개수는 4 × 20 = 80이고, 0 ≤ n ≤ 999는 각 나머지를 정확히 한 번씩 포함합니다.\n7) 검산: n = 7에서 7^4 = 2401 ≡ 401, 401^5 ≡ 1 (mod 1000)이므로 7^20 ≡ 1입니다. 답은 80입니다."
      },
      "en": {
        "prompt": "For how many integers n with 0 ≤ n ≤ 999 is n^20 − 1 a multiple of 1000?",
        "hint": "Split 1000 = 8 × 125. Modulo 125 write n^20 = (n^4)^5 with n^4 = 1 + 5k, and see from which term onward the expansion of (1 + 5k)^5 is divisible by 125.",
        "working": "1) Since 1000 = 8 × 125 with coprime factors, we need n^20 ≡ 1 (mod 8) and n^20 ≡ 1 (mod 125) together. If n is even then n^20 is even, and if 5 divides n then 5 divides n^20, so neither can be congruent to 1. Hence n must be coprime to both 2 and 5.\n2) Modulo 8: for odd n, n² ≡ 1 (mod 8), so n^20 = (n²)^10 ≡ 1. All four odd residues 1, 3, 5, 7 work.\n3) Modulo 125: if 5 does not divide n, Fermat's little theorem lets us write n^4 = 1 + 5k. Then n^20 = (1 + 5k)^5 = 1 + 5·5k + 10·25k² + (multiple of 125) = 1 + 25k + 250k² + ... ≡ 1 + 25k (mod 125). So n^20 ≡ 1 (mod 125) exactly when 5 | k, that is, when n^4 ≡ 1 (mod 25).\n4) Solve 25 | (n − 1)(n + 1)(n² + 1). If n ≡ 1 (mod 5), the factors n + 1 and n² + 1 are not multiples of 5, so 25 | n − 1; likewise n ≡ 4 (mod 5) forces n ≡ 24 (mod 25). If n ≡ 2 or 3 (mod 5), the factors n − 1 and n + 1 are not multiples of 5, so we need n² ≡ −1 (mod 25). Among 2, 7, 12, 17, 22 only 7 has square ≡ 24 (mod 25), and among 3, 8, 13, 18, 23 only 18. So modulo 25 the solutions are 1, 7, 18, 24: four residues.\n5) The condition depends only on n mod 25, so modulo 125 each solution lifts to n = r + 25t for t = 0, ..., 4: 4 × 5 = 20 residues.\n6) By the Chinese remainder theorem there are 4 × 20 = 80 residues modulo 1000, and 0 ≤ n ≤ 999 contains each residue exactly once.\n7) Check: for n = 7, 7^4 = 2401 ≡ 401 and 401^5 ≡ 1 (mod 1000), so 7^20 ≡ 1. The answer is 80."
      },
      "zh-Hans": {
        "prompt": "在满足 0 ≤ n ≤ 999 的整数 n 中,有多少个使得 n^20 − 1 是 1000 的倍数?",
        "hint": "把 1000 拆成 8 × 125。模 125 时写 n^20 = (n^4)^5,令 n^4 = 1 + 5k,观察 (1 + 5k)^5 展开后从哪一项起都是 125 的倍数。",
        "working": "1) 因为 1000 = 8 × 125 且两因数互素,需要同时满足 n^20 ≡ 1 (mod 8) 与 n^20 ≡ 1 (mod 125)。若 n 为偶数,则 n^20 为偶数;若 5 整除 n,则 5 整除 n^20,二者都不可能与 1 同余。所以 n 必须与 2 和 5 都互素。\n2) 模 8:n 为奇数时 n² ≡ 1 (mod 8),故 n^20 = (n²)^10 ≡ 1。四个奇数剩余 1、3、5、7 全部满足。\n3) 模 125:若 5 不整除 n,由费马小定理可写 n^4 = 1 + 5k。则 n^20 = (1 + 5k)^5 = 1 + 5·5k + 10·25k² + (125 的倍数) = 1 + 25k + 250k² + ... ≡ 1 + 25k (mod 125)。所以 n^20 ≡ 1 (mod 125) 当且仅当 5 | k,即 n^4 ≡ 1 (mod 25)。\n4) 解 25 | (n − 1)(n + 1)(n² + 1)。若 n ≡ 1 (mod 5),则 n + 1 与 n² + 1 不是 5 的倍数,故 25 | n − 1;同理 n ≡ 4 (mod 5) 时必有 n ≡ 24 (mod 25)。若 n ≡ 2 或 3 (mod 5),则 n − 1 与 n + 1 不是 5 的倍数,需要 n² ≡ −1 (mod 25)。在 2、7、12、17、22 中只有 7 的平方 ≡ 24 (mod 25),在 3、8、13、18、23 中只有 18。所以模 25 的解为 1、7、18、24,共 4 个。\n5) 该条件只取决于 n 模 25,所以模 125 时每个解提升为 n = r + 25t(t = 0,…,4),共 4 × 5 = 20 个剩余。\n6) 由中国剩余定理,模 1000 的解有 4 × 20 = 80 个,而 0 ≤ n ≤ 999 恰好包含每个剩余一次。\n7) 检验:n = 7 时 7^4 = 2401 ≡ 401,401^5 ≡ 1 (mod 1000),故 7^20 ≡ 1。答案是 80。"
      }
    }
  },
  {
    "number": 19,
    "tags": [
      "lattice-point",
      "slope",
      "casework"
    ],
    "answer": "160",
    "version": {
      "ko": {
        "prompt": "집합 S = {1, 2, 3, ..., 12, √2, √3}에서 두 원소 a, b를 중복을 허락하여 순서쌍 (a, b)로 고릅니다. 각 순서쌍에 대해 직선 ax + by = 12를 생각합니다. 이 직선 위에 좌표가 모두 정수인 점(격자점)이 적어도 하나 있는 순서쌍 (a, b)는 모두 몇 개입니까?",
        "hint": "a, b가 모두 정수인 경우와 무리수가 섞인 경우로 나누세요. 무리수 계수가 있으면 x 또는 y가 0이어야만 합이 유리수가 될 수 있다는 점을 이용하세요.",
        "working": "1) a, b가 모두 S의 정수인 경우: ax + by = 12가 정수해를 가질 필요충분조건은 gcd(a, b)가 12의 약수인 것입니다(베주 항등식). 이때 해가 하나 있으면 (x + b/g, y − a/g)로 무한히 많습니다.\n2) 1 ≤ a, b ≤ 12인 순서쌍은 144개입니다. gcd가 12의 약수가 아닌 경우를 셉니다. gcd = 5이면 (5,5), (5,10), (10,5)의 3개, gcd = 7, 8, 9, 10, 11이면 각각 (7,7), (8,8), (9,9), (10,10), (11,11)의 1개씩입니다. 모두 8개이므로 정수 순서쌍 중 조건을 만족하는 것은 144 − 8 = 136개입니다.\n3) 한 쪽만 무리수인 경우, 예를 들어 a = √2 (또는 √3)이고 b가 정수이면 √2·x = 12 − by에서 우변이 유리수이고 x가 정수이므로 x = 0이어야 합니다. 그러면 by = 12이므로 b가 12의 약수일 때만 격자점 (0, 12/b)가 하나 존재합니다. 12의 약수 b = 1, 2, 3, 4, 6, 12는 6개입니다.\n4) 무리수 쪽이 √2 또는 √3이고 위치가 a 또는 b이므로 4가지 경우 각각 6개로 4 × 6 = 24개입니다.\n5) 두 계수가 모두 무리수인 경우: (√2, √2)이면 √2(x + y) = 12에서 x + y = 6√2가 정수가 되어야 해 불가능합니다. (√3, √3)도 마찬가지입니다. (√2, √3)이면 √2·x + √3·y = 12의 양변을 제곱하여 2x² + 3y² + 2√6·xy = 144를 얻고, √6은 무리수이므로 xy = 0입니다. 그러면 √2·x = 12 또는 √3·y = 12가 되어 정수해가 없습니다. (√3, √2)도 같습니다. 따라서 이 경우는 0개입니다.\n6) 합계는 136 + 24 + 0 = 160이고, 기울기가 유리수인 직선은 격자점이 없거나 무한히 많고 무리수 계수가 섞인 직선은 많아야 하나라는 점과 모두 일치합니다. 답은 160입니다."
      },
      "en": {
        "prompt": "Let S = {1, 2, 3, ..., 12, √2, √3}. An ordered pair (a, b) is chosen with a, b ∈ S, repetition allowed, and gives the line ax + by = 12. For how many ordered pairs (a, b) does this line contain at least one lattice point (a point with both coordinates integers)?",
        "hint": "Separate the case where a and b are both integers from the cases involving an irrational coefficient. With an irrational coefficient, a sum can be rational only if the corresponding coordinate is 0.",
        "working": "1) Both a and b integers in S: ax + by = 12 has an integer solution exactly when gcd(a, b) divides 12 (Bézout). One solution gives infinitely many, namely (x + b/g, y − a/g) steps with g = gcd(a, b).\n2) There are 144 ordered pairs with 1 ≤ a, b ≤ 12. Count those whose gcd does not divide 12. gcd = 5 gives (5,5), (5,10), (10,5): 3 pairs. gcd = 7, 8, 9, 10, 11 each give one pair: (7,7), (8,8), (9,9), (10,10), (11,11). That is 8 bad pairs, so 144 − 8 = 136 good pairs.\n3) Exactly one irrational coefficient, for instance a = √2 (or √3) with b an integer: √2·x = 12 − by has a rational right side and x is an integer, so x = 0. Then by = 12, so a lattice point (0, 12/b) exists exactly when b divides 12. The divisors b = 1, 2, 3, 4, 6, 12 give 6 values.\n4) The irrational entry can be √2 or √3 and can sit in position a or b, so there are 4 configurations with 6 pairs each: 4 × 6 = 24.\n5) Both coefficients irrational: for (√2, √2), √2(x + y) = 12 would require x + y = 6√2 to be an integer, impossible; (√3, √3) is the same. For (√2, √3), squaring √2·x + √3·y = 12 gives 2x² + 3y² + 2√6·xy = 144; since √6 is irrational, xy = 0, and then √2·x = 12 or √3·y = 12 has no integer solution. (√3, √2) is the same. So this case contributes 0.\n6) The total is 136 + 24 + 0 = 160. This agrees with the principle that a line with rational slope has none or infinitely many lattice points while a line with an irrational coefficient has at most one. The answer is 160."
      },
      "zh-Hans": {
        "prompt": "设 S = {1, 2, 3, ..., 12, √2, √3}。从 S 中可重复地选取 a、b,得到有序数对 (a, b),并对应直线 ax + by = 12。有多少个有序数对 (a, b) 使这条直线上至少含有一个格点(两个坐标都是整数的点)?",
        "hint": "把 a、b 都是整数的情形与含无理系数的情形分开讨论。含无理系数时,只有对应的坐标为 0,和才可能是有理数。",
        "working": "1) a、b 都是 S 中的整数:ax + by = 12 有整数解当且仅当 gcd(a, b) 整除 12(裴蜀定理)。有一组解就有无穷多组,令 g = gcd(a, b),可以每次移动 (b/g, −a/g)。\n2) 满足 1 ≤ a, b ≤ 12 的有序数对共 144 个,数出 gcd 不整除 12 的数对。gcd = 5 时有 (5,5)、(5,10)、(10,5) 共 3 个;gcd = 7、8、9、10、11 时各有一个:(7,7)、(8,8)、(9,9)、(10,10)、(11,11)。共 8 个不合格,所以合格的有 144 − 8 = 136 个。\n3) 恰有一个系数为无理数,例如 a = √2(或 √3)而 b 为整数:√2·x = 12 − by,右边是有理数而 x 是整数,所以 x = 0。于是 by = 12,仅当 b 整除 12 时才存在格点 (0, 12/b)。b = 1、2、3、4、6、12,共 6 个。\n4) 无理数可以是 √2 或 √3,且可以出现在 a 或 b 的位置,共 4 种配置,每种 6 个,合计 4 × 6 = 24。\n5) 两个系数都是无理数:(√2, √2) 时 √2(x + y) = 12 要求 x + y = 6√2 为整数,不可能;(√3, √3) 同理。(√2, √3) 时,将 √2·x + √3·y = 12 两边平方得 2x² + 3y² + 2√6·xy = 144,因 √6 是无理数,所以 xy = 0,于是 √2·x = 12 或 √3·y = 12,都没有整数解。(√3, √2) 同理。所以这一类贡献 0 个。\n6) 总数为 136 + 24 + 0 = 160。这与“斜率为有理数的直线要么没有格点要么有无穷多个,含无理系数的直线至多有一个格点”的原理一致。答案是 160。"
      }
    }
  },
  {
    "number": 20,
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "answer": "48",
    "version": {
      "ko": {
        "prompt": "빨간 구슬 3개, 파란 구슬 4개, 초록 구슬 5개가 있습니다. 같은 색 구슬은 서로 구별하지 않습니다. 이 12개의 구슬을 한 줄로 늘어놓되, 모든 구슬이 바로 옆에 자기와 같은 색 구슬을 적어도 하나 가지도록 하는 방법은 모두 몇 가지입니까?",
        "hint": "같은 색이 연속된 덩어리(런)를 생각하세요. 길이가 1인 덩어리의 구슬은 어느 쪽에도 같은 색 이웃이 없습니다. 각 색을 길이가 2 이상인 덩어리들로 쪼개는 방법과, 그 덩어리들을 이웃한 덩어리의 색이 다르게 늘어놓는 방법을 나누어 세세요.",
        "working": "1) 같은 색이 연속된 최대 덩어리를 '런'이라 합니다. 구슬이 같은 색 이웃을 가지려면 그 구슬이 속한 런의 길이가 2 이상이어야 하고, 그 반대도 성립합니다(길이 1인 런의 구슬은 양옆이 다른 색이거나 줄의 끝입니다). 따라서 모든 런의 길이가 2 이상이어야 합니다.\n2) 각 색을 길이 2 이상의 런으로 나누는 방법을 구합니다. 빨강 3개: (3) 하나뿐입니다. 파랑 4개: (4) 또는 (2,2). 초록 5개: (5), (2,3), (3,2).\n3) 빨강은 런 1개이고, 파랑의 런 수는 1 또는 2, 초록의 런 수는 1 또는 2입니다. 같은 색의 런은 인접할 수 없으므로(인접하면 하나의 런이 됨) 이웃한 런의 색이 달라야 합니다.\n4) 파랑 1개, 초록 1개: 런 R, B, G를 놓는 방법은 3! = 6가지이고 크기는 하나로 정해지므로 6가지입니다.\n5) 파랑 1개, 초록 2개: 런 R, B, G, G에서 G끼리 인접하지 않게 놓는 방법은 전체 4!÷2! = 12가지에서 G가 붙는 3! = 6가지를 뺀 6가지이고, 초록의 크기 배정이 2가지이므로 6 × 2 = 12가지입니다.\n6) 파랑 2개, 초록 1개: 같은 이유로 놓는 방법이 6가지이고 파랑의 크기는 (2,2)로 하나이므로 6가지입니다.\n7) 파랑 2개, 초록 2개: 런 R, B, B, G, G를 같은 색이 인접하지 않게 놓는 방법은 전체 5!÷(2!×2!) = 30에서 B가 붙는 12가지와 G가 붙는 12가지를 빼고 둘 다 붙는 3! = 6가지를 더해 30 − 24 + 6 = 12가지입니다. 파랑 크기 배정 1가지, 초록 2가지이므로 12 × 2 = 24가지입니다.\n8) 모두 더하면 6 + 12 + 6 + 24 = 48이고, 이는 직접 전수 조사한 값과 일치합니다. 답은 48입니다."
      },
      "en": {
        "prompt": "There are 3 red beads, 4 blue beads and 5 green beads; beads of the same color are indistinguishable. In how many ways can the 12 beads be arranged in a row so that every bead is next to at least one bead of its own color?",
        "hint": "Think of maximal blocks (runs) of one color. A bead in a run of length 1 has no same-color neighbor. Count the ways to split each color into runs of length at least 2, and then the ways to order the runs so that neighboring runs differ in color.",
        "working": "1) Call a maximal block of consecutive same-colored beads a run. A bead has a same-color neighbor exactly when its run has length at least 2 (a bead in a run of length 1 has other colors or the end of the row on each side). So every run must have length at least 2.\n2) Split each color into runs of length at least 2. Red 3: only (3). Blue 4: (4) or (2,2). Green 5: (5), (2,3), (3,2).\n3) Red has 1 run, blue has 1 or 2 runs, green has 1 or 2 runs. Neighboring runs must have different colors, otherwise they would merge into one run.\n4) Blue 1 run, green 1 run: orders of R, B, G give 3! = 6, and the sizes are fixed, so 6 arrangements.\n5) Blue 1 run, green 2 runs: order R, B, G, G with the G's not adjacent. There are 4!/2! = 12 orders in all, 3! = 6 with the G's together, so 6. Green's sizes can be assigned in 2 ways: 6 × 2 = 12.\n6) Blue 2 runs, green 1 run: likewise 6 orders, and blue's sizes are forced to (2,2), so 6.\n7) Blue 2 runs, green 2 runs: order R, B, B, G, G with no two equal colors adjacent. There are 5!/(2!×2!) = 30 orders, minus 12 with the B's together, minus 12 with the G's together, plus 3! = 6 with both together: 30 − 24 + 6 = 12. Blue's sizes: 1 way, green's: 2 ways, so 12 × 2 = 24.\n8) The total is 6 + 12 + 6 + 24 = 48, which matches a direct exhaustive count. The answer is 48."
      },
      "zh-Hans": {
        "prompt": "有 3 颗红珠、4 颗蓝珠和 5 颗绿珠,同色的珠子不加区分。把这 12 颗珠子排成一行,使每颗珠子都至少与一颗同色的珠子相邻,共有多少种排法?",
        "hint": "把同色连续的极大段看作“段”。长度为 1 的段中的珠子没有同色邻居。分别数出每种颜色拆成长度至少为 2 的段的方法,再数出这些段的排列方法,使相邻的段颜色不同。",
        "working": "1) 把连续同色的极大一段称为“段”。一颗珠子有同色邻居,当且仅当它所在段的长度至少为 2(长度为 1 的段中的珠子两侧不是别的颜色就是行的端点)。所以每一段的长度都必须至少为 2。\n2) 把每种颜色拆成长度至少为 2 的段。红 3:只有 (3)。蓝 4:(4) 或 (2,2)。绿 5:(5)、(2,3)、(3,2)。\n3) 红色有 1 段,蓝色有 1 或 2 段,绿色有 1 或 2 段。相邻两段颜色必须不同,否则会合并成一段。\n4) 蓝 1 段、绿 1 段:R、B、G 三段的排列有 3! = 6 种,各段大小唯一,共 6 种。\n5) 蓝 1 段、绿 2 段:排列 R、B、G、G 且两个 G 不相邻。总排列 4!/2! = 12 种,其中两个 G 相邻的有 3! = 6 种,所以 6 种。绿色的大小分配有 2 种,共 6 × 2 = 12。\n6) 蓝 2 段、绿 1 段:同理排列有 6 种,蓝色大小只能是 (2,2),共 6 种。\n7) 蓝 2 段、绿 2 段:排列 R、B、B、G、G 且同色不相邻。总排列 5!/(2!×2!) = 30 种,减去两个 B 相邻的 12 种,减去两个 G 相邻的 12 种,再加上两者都相邻的 3! = 6 种:30 − 24 + 6 = 12。蓝色大小 1 种,绿色 2 种,共 12 × 2 = 24。\n8) 总数为 6 + 12 + 6 + 24 = 48,与直接穷举的结果一致。答案是 48。"
      }
    }
  },
  {
    "number": 21,
    "tags": [
      "tangent-circles",
      "pythagorean-theorem",
      "casework"
    ],
    "answer": "45",
    "version": {
      "ko": {
        "prompt": "평면 위에 수평선 ℓ이 있고, 세 원이 모두 ℓ의 같은 쪽에 놓여 ℓ에 접합니다. 원 A의 반지름은 16, 원 B의 반지름은 144이며 두 원은 서로 외접합니다. 세 번째 원 C도 ℓ에 접하고 A, B 모두와 외접하며 반지름은 r입니다. 가능한 r의 값을 모두 더한 합을 구하시오.",
        "hint": "ℓ에 접하는 두 원이 서로 외접할 때, 중심 사이의 수평 거리는 직각삼각형으로 구할 수 있습니다. 빗변은 반지름의 합이고 한 변은 반지름의 차입니다. 그 뒤 C의 중심이 A와 B의 중심 사이에 있는 경우와 바깥에 있는 경우를 나누어 보세요.",
        "working": "1단계: ℓ에 접하며 같은 쪽에 있는 반지름 R, s인 두 원이 외접하면 중심 사이의 거리는 R+s이고 중심의 높이 차는 |R−s|입니다. 따라서 수평 거리의 제곱은 (R+s)² − (R−s)² = 4Rs이므로 수평 거리는 2√(Rs)입니다.\n2단계: A와 B의 중심 사이 수평 거리는 2√(16·144) = 96입니다. A의 중심을 x=0, B의 중심을 x=96에 둡니다.\n3단계: C의 중심과 A의 중심 사이의 수평 거리는 2√(16r) = 8√r이고, B의 중심과의 수평 거리는 2√(144r) = 24√r입니다.\n4단계(경우 1: C의 중심이 두 중심 사이): 두 수평 거리의 합이 96이므로 8√r + 24√r = 96, √r = 3, r = 9입니다.\n5단계(경우 2: C의 중심이 A의 바깥쪽, 즉 B의 반대편): 두 수평 거리의 차가 96이므로 24√r − 8√r = 96, √r = 6, r = 36입니다. C의 중심이 B의 바깥쪽이면 A까지의 거리가 B까지의 거리보다 96만큼 커야 하므로 8√r = 24√r + 96이 되어 r>0에서 불가능합니다. 중심이 x=0 또는 x=96과 같은 수평 위치에 있으면 수평 거리가 0이 되어 r>0에 모순입니다.\n6단계(검산): r=9일 때 A–C는 수직 차 7, 수평 24로 √(49+576)=25=16+9, B–C는 수직 차 135, 수평 72로 √(18225+5184)=153=144+9입니다. r=36일 때 A–C는 √(20²+48²)=52=16+36, B–C는 √(108²+144²)=180=144+36입니다. A–B는 √(128²+96²)=160=16+144입니다.\n7단계: 가능한 반지름은 9와 36뿐이므로 합은 9+36 = 45입니다."
      },
      "en": {
        "prompt": "In a plane there is a horizontal line ℓ, and three circles lie on the same side of ℓ, each tangent to ℓ. Circle A has radius 16 and circle B has radius 144, and A and B are externally tangent. A third circle C is also tangent to ℓ, is externally tangent to both A and B, and has radius r. Find the sum of all possible values of r.",
        "hint": "For two externally tangent circles that both touch ℓ, the horizontal distance between their centres comes from a right triangle: the hypotenuse is the sum of the radii and one leg is their difference. Then separate the cases where C's centre lies between the centres of A and B and where it lies outside them.",
        "working": "Step 1: Two circles of radii R and s on the same side of ℓ, tangent to ℓ and to each other, have centres R+s apart and at heights differing by |R−s|. The square of the horizontal distance is (R+s)² − (R−s)² = 4Rs, so the horizontal distance is 2√(Rs).\nStep 2: For A and B the horizontal distance between centres is 2√(16·144) = 96. Place A's centre at x=0 and B's centre at x=96.\nStep 3: The horizontal distance from C's centre to A's centre is 2√(16r) = 8√r, and to B's centre it is 2√(144r) = 24√r.\nStep 4 (Case 1: C's centre between the two): the two horizontal distances add to 96, so 8√r + 24√r = 96, √r = 3, r = 9.\nStep 5 (Case 2: C's centre outside, beyond A): the horizontal distances differ by 96, so 24√r − 8√r = 96, √r = 6, r = 36. If C's centre were beyond B, the distance to A would exceed the distance to B by 96, giving 8√r = 24√r + 96, impossible for r>0. A centre at x=0 or x=96 would give horizontal distance 0, contradicting r>0.\nStep 6 (Check): For r=9, A–C has vertical difference 7 and horizontal 24, √(49+576)=25=16+9; B–C has vertical 135 and horizontal 72, √(18225+5184)=153=144+9. For r=36, A–C gives √(20²+48²)=52=16+36 and B–C gives √(108²+144²)=180=144+36. Also A–B gives √(128²+96²)=160=16+144.\nStep 7: The only possible radii are 9 and 36, so the sum is 9+36 = 45."
      },
      "zh-Hans": {
        "prompt": "平面内有一条水平直线 ℓ,三个圆都在 ℓ 的同一侧并与 ℓ 相切。圆 A 的半径为 16,圆 B 的半径为 144,且 A 与 B 外切。第三个圆 C 也与 ℓ 相切,并与 A、B 都外切,半径为 r。求 r 所有可能取值之和。",
        "hint": "两个都与 ℓ 相切的圆若互相外切,则它们圆心之间的水平距离可由直角三角形求得:斜边是两半径之和,一条直角边是两半径之差。然后分 C 的圆心在 A、B 圆心之间和在它们之外两种情形讨论。",
        "working": "第1步:半径为 R、s 的两圆在 ℓ 的同一侧,都与 ℓ 相切且互相外切时,圆心距为 R+s,圆心高度差为 |R−s|。水平距离的平方为 (R+s)² − (R−s)² = 4Rs,所以水平距离为 2√(Rs)。\n第2步:A 与 B 圆心之间的水平距离为 2√(16·144) = 96。令 A 的圆心在 x=0,B 的圆心在 x=96。\n第3步:C 的圆心到 A 的圆心的水平距离为 2√(16r) = 8√r,到 B 的圆心的水平距离为 2√(144r) = 24√r。\n第4步(情形1:C 的圆心在两圆心之间):两段水平距离之和为 96,所以 8√r + 24√r = 96,√r = 3,r = 9。\n第5步(情形2:C 的圆心在外侧,位于 A 的那一边):两段水平距离之差为 96,所以 24√r − 8√r = 96,√r = 6,r = 36。若 C 的圆心在 B 的外侧,则到 A 的距离应比到 B 的距离大 96,得 8√r = 24√r + 96,当 r>0 时不可能。圆心若在 x=0 或 x=96,则水平距离为 0,与 r>0 矛盾。\n第6步(检验):r=9 时,A–C 竖直差 7、水平 24,√(49+576)=25=16+9;B–C 竖直差 135、水平 72,√(18225+5184)=153=144+9。r=36 时,A–C 为 √(20²+48²)=52=16+36,B–C 为 √(108²+144²)=180=144+36。A–B 为 √(128²+96²)=160=16+144。\n第7步:可能的半径只有 9 和 36,所以和为 9+36 = 45。"
      }
    }
  },
  {
    "number": 22,
    "tags": [
      "combinations",
      "legendres-formula",
      "prime-factorization"
    ],
    "answer": "4",
    "version": {
      "ko": {
        "prompt": "서로 다른 20명의 학생을 이름 없는 5명씩의 팀 4개로 나눕니다(팀에는 번호나 이름이 없습니다). 그다음 각 팀에서 주장 1명을 뽑고, 주장이 아닌 팀원 중에서 부주장 1명을 뽑습니다. 이렇게 팀을 나누고 직책을 정하는 모든 경우의 수를 N이라 할 때, N을 십진법으로 쓰면 끝에 연속으로 오는 0은 몇 개입니까?",
        "hint": "먼저 N을 20!, (5!)와 4!, 그리고 팀당 선택 수의 곱과 나눗셈으로 나타내세요. 끝자리 0의 개수는 소인수 2의 지수와 5의 지수 중 작은 값입니다. 각 소인수의 지수는 르장드르 공식으로 구합니다.",
        "working": "1단계: 20명을 일렬로 세운 순서는 20!가지입니다. 앞에서부터 5명씩 끊어 팀으로 보면 각 팀 안의 순서가 5!씩 겹치고, 팀에 이름이 없으므로 4개 팀의 순서가 4!만큼 겹칩니다. 팀 나누기의 경우의 수는 20! ÷ ((5!)⁴ · 4!)입니다.\n2단계: 한 팀에서 주장은 5가지, 부주장은 남은 4명 중 4가지이므로 팀당 20가지(주장과 부주장은 역할이 달라 순서가 있음)입니다. 따라서 N = 20! · 20⁴ ÷ ((5!)⁴ · 4!)입니다.\n3단계: 끝에 오는 0의 개수는 N의 소인수 2의 지수 v₂와 5의 지수 v₅ 중 작은 값입니다.\n4단계(5의 지수): 20!에서 ⌊20/5⌋ = 4, ⌊20/25⌋ = 0이므로 4. (5!)⁴에서 4. 4!에서 0. 20⁴ = 2⁸·5⁴에서 4. v₅ = 4 + 4 − 4 − 0 = 4.\n5단계(2의 지수): 20!에서 10+5+2+1 = 18. 5! = 120 = 2³·3·5이므로 (5!)⁴에서 12. 4! = 24 = 2³·3에서 3. 20⁴에서 8. v₂ = 18 + 8 − 12 − 3 = 11.\n6단계: min(11, 4) = 4이므로 N의 끝에는 0이 4개 있습니다.\n7단계(검산): 직접 계산하면 N = 78,218,300,160,000으로 끝에 0이 정확히 4개입니다.\n답: 4"
      },
      "en": {
        "prompt": "Twenty distinct students are split into 4 unlabeled teams of 5 students each (the teams have no names or numbers). Then in each team one student is chosen as captain, and one of the other members of that team is chosen as vice-captain. Let N be the total number of ways to form the teams and assign these roles. How many zeros are at the end of the decimal representation of N?",
        "hint": "First write N using 20!, the factorials 5! and 4!, and the number of role choices per team. The number of trailing zeros is the smaller of the exponents of 2 and 5 in N. Find each exponent with Legendre's formula.",
        "working": "Step 1: There are 20! orderings of the 20 students. Cutting an ordering into consecutive blocks of 5 gives teams, but the order inside each team is counted 5! times, and since teams are unlabeled the order of the 4 teams is counted 4! times. The number of team splits is 20! ÷ ((5!)⁴ · 4!).\nStep 2: In one team the captain can be chosen in 5 ways and the vice-captain among the remaining 4 in 4 ways, so 20 ways per team. The roles are different, so order matters. Hence N = 20! · 20⁴ ÷ ((5!)⁴ · 4!).\nStep 3: The number of trailing zeros is the smaller of v₂(N) and v₅(N).\nStep 4 (exponent of 5): In 20!, ⌊20/5⌋ = 4 and ⌊20/25⌋ = 0, giving 4. In (5!)⁴ there are 4. In 4! there are 0. In 20⁴ = 2⁸·5⁴ there are 4. So v₅ = 4 + 4 − 4 − 0 = 4.\nStep 5 (exponent of 2): In 20!, 10+5+2+1 = 18. Since 5! = 120 = 2³·3·5, (5!)⁴ contributes 12. 4! = 24 = 2³·3 contributes 3. 20⁴ contributes 8. So v₂ = 18 + 8 − 12 − 3 = 11.\nStep 6: min(11, 4) = 4, so N ends in 4 zeros.\nStep 7 (Check): Direct computation gives N = 78,218,300,160,000, which ends in exactly four zeros.\nAnswer: 4"
      },
      "zh-Hans": {
        "prompt": "把 20 名互不相同的学生分成 4 个没有名称或编号的小队,每队 5 人。然后在每个小队中选 1 人当队长,再从该队其余成员中选 1 人当副队长。设 N 为组队并分配这些职务的总方法数。N 的十进制表示末尾连续有多少个 0?",
        "hint": "先用 20!、5! 与 4! 以及每队的职务选择数把 N 表示出来。末尾 0 的个数等于 N 中质因数 2 的指数与 5 的指数中较小的一个。每个指数用勒让德公式计算。",
        "working": "第1步:20 名学生的排列共有 20! 种。把排列按每 5 人连续分块得到各队,但每队内部的顺序被重复计算 5! 次;因为小队没有编号,4 个队的顺序又被重复计算 4! 次。所以分队方法数为 20! ÷ ((5!)⁴ · 4!)。\n第2步:每队队长有 5 种选法,副队长从其余 4 人中选,有 4 种,所以每队 20 种(两个职务不同,要考虑顺序)。因此 N = 20! · 20⁴ ÷ ((5!)⁴ · 4!)。\n第3步:末尾 0 的个数等于 v₂(N) 与 v₅(N) 中的较小者。\n第4步(5 的指数):20! 中 ⌊20/5⌋ = 4,⌊20/25⌋ = 0,共 4;(5!)⁴ 中有 4;4! 中有 0;20⁴ = 2⁸·5⁴ 中有 4。所以 v₅ = 4 + 4 − 4 − 0 = 4。\n第5步(2 的指数):20! 中 10+5+2+1 = 18;5! = 120 = 2³·3·5,所以 (5!)⁴ 中有 12;4! = 24 = 2³·3 中有 3;20⁴ 中有 8。所以 v₂ = 18 + 8 − 12 − 3 = 11。\n第6步:min(11, 4) = 4,所以 N 末尾有 4 个 0。\n第7步(检验):直接计算得 N = 78,218,300,160,000,末尾恰好有 4 个 0。\n答案:4"
      }
    }
  },
  {
    "number": 23,
    "tags": [
      "fibonacci",
      "summation"
    ],
    "answer": "520",
    "version": {
      "ko": {
        "prompt": "피보나치 수열을 F₁ = 1, F₂ = 1, Fₙ₊₂ = Fₙ₊₁ + Fₙ으로 정의합니다. 다음 합의 값을 구하시오.\nF₃/F₁ + F₆/F₂ + F₉/F₃ + F₁₂/F₄ + F₁₅/F₅ + F₁₈/F₆",
        "hint": "F₁₈까지 피보나치 수를 차례로 적고, 각 항이 정수인지 확인하며 나눗셈을 하세요. 처음 몇 개의 몫이 어떤 규칙을 따르는지 살펴보면 계산을 검산할 수 있습니다.",
        "working": "1단계: 피보나치 수를 차례로 적습니다. F₁=1, F₂=1, F₃=2, F₄=3, F₅=5, F₆=8, F₇=13, F₈=21, F₉=34, F₁₀=55, F₁₁=89, F₁₂=144, F₁₃=233, F₁₄=377, F₁₅=610, F₁₆=987, F₁₇=1597, F₁₈=2584.\n2단계: 필요한 분수는 2/1, 8/1, 34/2, 144/3, 610/5, 2584/8입니다.\n3단계: 각 몫은 2, 8, 17, 48, 122, 323으로 모두 정수입니다.\n4단계(규칙 검산): Lₙ = Fₙ₋₁ + Fₙ₊₁로 정의하면 L₂=3, L₄=7, L₆=18, L₈=47, L₁₀=123, L₁₂=322입니다. k번째 몫은 L₂ₖ + (−1)ᵏ와 같습니다. 즉 3−1=2, 7+1=8, 18−1=17, 47+1=48, 123−1=122, 322+1=323으로 계산값과 일치합니다.\n5단계: 합은 2+8 = 10, 10+17 = 27, 27+48 = 75, 75+122 = 197, 197+323 = 520입니다.\n답: 520"
      },
      "en": {
        "prompt": "Define the Fibonacci sequence by F₁ = 1, F₂ = 1, and Fₙ₊₂ = Fₙ₊₁ + Fₙ. Find the value of\nF₃/F₁ + F₆/F₂ + F₉/F₃ + F₁₂/F₄ + F₁₅/F₅ + F₁₈/F₆",
        "hint": "List the Fibonacci numbers up to F₁₈ and divide term by term, checking that each quotient is an integer. Look for a pattern among the first few quotients to double-check the arithmetic.",
        "working": "Step 1: List the Fibonacci numbers: F₁=1, F₂=1, F₃=2, F₄=3, F₅=5, F₆=8, F₇=13, F₈=21, F₉=34, F₁₀=55, F₁₁=89, F₁₂=144, F₁₃=233, F₁₄=377, F₁₅=610, F₁₆=987, F₁₇=1597, F₁₈=2584.\nStep 2: The required fractions are 2/1, 8/1, 34/2, 144/3, 610/5, 2584/8.\nStep 3: The quotients are 2, 8, 17, 48, 122, 323, all integers.\nStep 4 (pattern check): With the sequence L₂=3, L₄=7, L₆=18, L₈=47, L₁₀=123, L₁₂=322 (each Lₙ = Fₙ₋₁ + Fₙ₊₁), the k-th quotient equals L₂ₖ + (−1)ᵏ: 3−1=2, 7+1=8, 18−1=17, 47+1=48, 123−1=122, 322+1=323, matching the computed values.\nStep 5: Sum: 2+8 = 10, 10+17 = 27, 27+48 = 75, 75+122 = 197, 197+323 = 520.\nAnswer: 520"
      },
      "zh-Hans": {
        "prompt": "斐波那契数列定义为 F₁ = 1,F₂ = 1,Fₙ₊₂ = Fₙ₊₁ + Fₙ。求下式的值:\nF₃/F₁ + F₆/F₂ + F₉/F₃ + F₁₂/F₄ + F₁₅/F₅ + F₁₈/F₆",
        "hint": "依次列出直到 F₁₈ 的斐波那契数,逐项相除并确认每个商都是整数。观察前几个商的规律,可以用来核对计算。",
        "working": "第1步:列出斐波那契数:F₁=1,F₂=1,F₃=2,F₄=3,F₅=5,F₆=8,F₇=13,F₈=21,F₉=34,F₁₀=55,F₁₁=89,F₁₂=144,F₁₃=233,F₁₄=377,F₁₅=610,F₁₆=987,F₁₇=1597,F₁₈=2584。\n第2步:所需分数为 2/1,8/1,34/2,144/3,610/5,2584/8。\n第3步:各商依次为 2,8,17,48,122,323,都是整数。\n第4步(规律核对):取 L₂=3,L₄=7,L₆=18,L₈=47,L₁₀=123,L₁₂=322(其中 Lₙ = Fₙ₋₁ + Fₙ₊₁),第 k 个商等于 L₂ₖ + (−1)ᵏ:3−1=2,7+1=8,18−1=17,47+1=48,123−1=122,322+1=323,与计算结果一致。\n第5步:求和:2+8 = 10,10+17 = 27,27+48 = 75,75+122 = 197,197+323 = 520。\n答案:520"
      }
    }
  },
  {
    "number": 24,
    "tags": [
      "modular-arithmetic",
      "parity",
      "casework"
    ],
    "answer": "250",
    "version": {
      "ko": {
        "prompt": "T(n) = (n⁴ + 2n² + 4n + 1) ÷ 16 이라 하자. 1 ≤ n ≤ 999인 정수 n 중에서 T(n)이 정수가 되는 n은 모두 몇 개입니까?",
        "hint": "n이 짝수인 경우와 홀수인 경우로 나누세요. n이 홀수이면 (n − 1)(n + 1)이 연속한 두 짝수의 곱임을 이용해 n²을 8로 나눈 나머지를 구한 뒤, n⁴과 2n²을 16으로 나눈 나머지를 구합니다.",
        "working": "1단계: T(n)이 정수일 조건은 E(n) = n⁴ + 2n² + 4n + 1이 16의 배수인 것입니다.\n2단계(n 짝수): n⁴, 2n², 4n이 모두 짝수이고 1이 홀수이므로 E(n)은 홀수입니다. 따라서 16의 배수가 아닙니다.\n3단계(n 홀수): n − 1과 n + 1은 연속한 두 짝수이므로 하나는 4의 배수이고 곱 n² − 1은 8의 배수입니다. n² = 1 + 8t로 쓰면 2n² = 2 + 16t ≡ 2 (mod 16)이고 n⁴ = 1 + 16t + 64t² ≡ 1 (mod 16)입니다.\n4단계: 따라서 홀수 n에 대해 E(n) ≡ 1 + 2 + 4n + 1 = 4(n + 1) (mod 16)입니다. 이것이 0이 되려면 4 | (n + 1), 즉 n ≡ 3 (mod 4)이어야 합니다.\n5단계(검산): n=3이면 E=81+18+12+1=112=16·7로 16의 배수이고, n=1이면 E=8, n=5이면 E=696=16·43+8로 16의 배수가 아닙니다. n=7이면 E=2528=16·158로 16의 배수입니다. 규칙과 일치합니다.\n6단계: 조건을 만족하는 n은 3, 7, 11, …, 999입니다. 개수는 (999 − 3) ÷ 4 + 1 = 250입니다.\n답: 250"
      },
      "en": {
        "prompt": "Let T(n) = (n⁴ + 2n² + 4n + 1) ÷ 16. For how many integers n with 1 ≤ n ≤ 999 is T(n) an integer?",
        "hint": "Split into n even and n odd. For odd n, use that (n − 1)(n + 1) is a product of consecutive even numbers to find n² modulo 8, then find n⁴ and 2n² modulo 16.",
        "working": "Step 1: T(n) is an integer exactly when E(n) = n⁴ + 2n² + 4n + 1 is divisible by 16.\nStep 2 (n even): n⁴, 2n² and 4n are even and 1 is odd, so E(n) is odd and not divisible by 16.\nStep 3 (n odd): n − 1 and n + 1 are consecutive even numbers, so one is a multiple of 4 and their product n² − 1 is a multiple of 8. Write n² = 1 + 8t. Then 2n² = 2 + 16t ≡ 2 (mod 16) and n⁴ = 1 + 16t + 64t² ≡ 1 (mod 16).\nStep 4: So for odd n, E(n) ≡ 1 + 2 + 4n + 1 = 4(n + 1) (mod 16). This is 0 exactly when 4 divides n + 1, that is n ≡ 3 (mod 4).\nStep 5 (Check): n=3 gives E=81+18+12+1=112=16·7, an integer multiple; n=1 gives E=8, not divisible by 16; n=5 gives E=696=16·43+8, not divisible; n=7 gives E=2528=16·158. These agree with the rule.\nStep 6: The valid n are 3, 7, 11, …, 999. Their count is (999 − 3) ÷ 4 + 1 = 250.\nAnswer: 250"
      },
      "zh-Hans": {
        "prompt": "设 T(n) = (n⁴ + 2n² + 4n + 1) ÷ 16。在满足 1 ≤ n ≤ 999 的整数 n 中,有多少个使 T(n) 为整数?",
        "hint": "分 n 为偶数和奇数两种情形。n 为奇数时,利用 (n − 1)(n + 1) 是两个连续偶数的乘积,先求 n² 除以 8 的余数,再求 n⁴ 与 2n² 除以 16 的余数。",
        "working": "第1步:T(n) 为整数当且仅当 E(n) = n⁴ + 2n² + 4n + 1 能被 16 整除。\n第2步(n 为偶数):n⁴、2n²、4n 都是偶数,而 1 是奇数,所以 E(n) 为奇数,不能被 16 整除。\n第3步(n 为奇数):n − 1 与 n + 1 是两个连续偶数,其中一个是 4 的倍数,所以乘积 n² − 1 是 8 的倍数。设 n² = 1 + 8t,则 2n² = 2 + 16t ≡ 2 (mod 16),n⁴ = 1 + 16t + 64t² ≡ 1 (mod 16)。\n第4步:于是对奇数 n,E(n) ≡ 1 + 2 + 4n + 1 = 4(n + 1) (mod 16)。它等于 0 当且仅当 4 整除 n + 1,即 n ≡ 3 (mod 4)。\n第5步(检验):n=3 时 E=81+18+12+1=112=16·7,可被 16 整除;n=1 时 E=8,不能;n=5 时 E=696=16·43+8,不能;n=7 时 E=2528=16·158,可以。与规律一致。\n第6步:满足条件的 n 为 3,7,11,…,999,个数为 (999 − 3) ÷ 4 + 1 = 250。\n答案:250"
      }
    }
  },
  {
    "number": 25,
    "tags": [
      "diophantine-equation",
      "rectangular-prism",
      "casework"
    ],
    "answer": "182",
    "version": {
      "ko": {
        "prompt": "서로 같은 직육면체 벽돌 80개를 4×4×5 배열로 쌓았습니다. 벽돌의 세 변의 길이는 a≤b≤c인 양의 정수이고, a, b, c는 두 수씩 서로소입니다. 처음 직육면체의 변 길이는 4a, 4b, 5c입니다. 같은 벽돌 1개를 더해 모두 81개를 3×3×9 배열로 다시 쌓았습니다. 새 직육면체의 세 변 길이는 처음 세 변 길이에 각각 1을 더한 값입니다. 벽돌의 방향은 자유롭게 바꿀 수 있습니다. a+b+c를 구하시오.",
        "hint": "처음 직육면체의 변 길이는 4a≤4b<5c입니다. 새 변 세 개는 이 길이들보다 각각 1씩 깁니다. 새 배열에서는 두 변이 벽돌 변의 3배이고 한 변은 9배입니다. a≤b≤c를 이용해 3a가 어느 새 변에도 맞을 수 없는 이유부터 살펴보세요.",
        "working": "1단계: 처음 직육면체의 변은 4a≤4b<5c이므로, 새 직육면체의 변은 4a+1<4b+1<5c+1입니다. 81개 벽돌을 3×3×9로 배열하면 새 변은 a, b, c 중 두 변의 3배와 나머지 한 변의 9배입니다.\n2단계: 3a<4a+1이므로 3a는 가장 짧은 새 변 4a+1에도 미치지 못합니다. 따라서 a 방향은 3개가 아니라 9개 쌓인 변을 이룹니다.\n3단계: 나머지 두 변은 3b와 3c입니다. 이들은 3b≤3c<5c+1이므로 가장 긴 새 변 5c+1은 9a와 같아야 합니다. 또 3b≤3c이므로 두 변을 순서대로 대응시키면 4a+1=3b, 4b+1=3c, 5c+1=9a입니다.\n4단계: 앞의 두 식에서 b=(4a+1)/3, c=(4b+1)/3=(16a+7)/9입니다. 이를 5c+1=9a에 대입하면 (80a+44)/9=9a이므로 a=44입니다.\n5단계: b=59, c=79이고 세 수는 서로소입니다. 새 변은 3b=177, 3c=237, 9a=396으로, 처음 변 176, 236, 395보다 각각 1씩 깁니다. 따라서 a+b+c=44+59+79=182입니다."
      },
      "en": {
        "prompt": "Eighty congruent rectangular-prism bricks are stacked in a 4×4×5 arrangement. Each brick has positive integer side lengths a≤b≤c, and a, b and c are pairwise relatively prime. The original prism has side lengths 4a, 4b and 5c. One more identical brick is added, and all 81 bricks are rearranged into a 3×3×9 block. The three new side lengths are the three original side lengths, each increased by 1. The bricks may be rotated freely. Find a+b+c.",
        "hint": "The original side lengths satisfy 4a≤4b<5c, so the new side lengths are 4a+1, 4b+1, 5c+1 in increasing order. In the new arrangement, two sides are three times a brick edge and one side is nine times a brick edge. Use a≤b≤c to rule out 3a first.",
        "working": "Step 1: The original side lengths are 4a≤4b<5c, so the new side lengths are 4a+1<4b+1<5c+1. A 3×3×9 arrangement has two side lengths equal to three brick edges and one equal to nine times the remaining edge.\nStep 2: Since 3a<4a+1, the length 3a cannot equal even the shortest new side. Thus the a-edge must lie along the side made of 9 bricks.\nStep 3: The other two new sides are 3b and 3c. They satisfy 3b≤3c<5c+1, so the longest new side must be 9a. Matching the other sides in order gives 4a+1=3b, 4b+1=3c, and 5c+1=9a.\nStep 4: The first two equations give b=(4a+1)/3 and c=(4b+1)/3=(16a+7)/9. Substituting into 5c+1=9a gives (80a+44)/9=9a, hence a=44.\nStep 5: Then b=59 and c=79, which are pairwise relatively prime. The new dimensions are 3b=177, 3c=237, and 9a=396, each exactly one more than 176, 236, and 395. Therefore a+b+c=44+59+79=182."
      },
      "zh-Hans": {
        "prompt": "将80块全同的长方体砖按4×4×5的方式排列。每块砖的三边是满足 a≤b≤c 的正整数，且 a、b、c 两两互质。原长方体的三边长为 4a、4b、5c。再加入一块相同的砖，把81块砖重新排成3×3×9的长方体。新长方体的三边长分别比原来的三边长大1。砖块可以任意转向。求 a+b+c。",
        "hint": "原来的边长满足 4a≤4b<5c，所以新边长依次为 4a+1、4b+1、5c+1。重新排列后，两条边是砖块某边长的3倍，另一条边是剩下边长的9倍。先利用 a≤b≤c 判断 3a 为什么不可能对应任何新边。",
        "working": "第1步：原长方体的边长满足 4a≤4b<5c，因此新边长依次为 4a+1<4b+1<5c+1。3×3×9的排列意味着新长方体的两条边分别是砖块两种边长的3倍，另一条边是剩下边长的9倍。\n第2步：因为 3a<4a+1，3a 连最短的新边 4a+1 都达不到。因此，边长为 a 的方向必须沿着由9块砖组成的新边。\n第3步：另两条新边为 3b 和 3c。由于 3b≤3c<5c+1，最长的新边 5c+1 必须等于 9a。其余两边按大小对应，得到 4a+1=3b、4b+1=3c、5c+1=9a。\n第4步：由前两式得 b=(4a+1)/3、c=(4b+1)/3=(16a+7)/9。代入 5c+1=9a，得到 (80a+44)/9=9a，所以 a=44。\n第5步：于是 b=59、c=79，三数两两互质。新边长为 3b=177、3c=237、9a=396，分别比原来的176、236、395大1。因此 a+b+c=44+59+79=182。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2024 && String(form || '').toUpperCase() === 'B') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
