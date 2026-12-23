// GFIELD-authored item-specific practice linked to 2021 AMC 10A questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "41",
    "tags": [
      "order-of-operations"
    ],
    "version": {
      "ko": {
        "prompt": "다음 식의 값을 구하여라: 52 − 3 × (8 − 5)² + 4 × (7 − 3)",
        "hint": "괄호와 거듭제곱을 먼저 계산한 뒤 곱셈을 하고, 마지막으로 덧셈과 뺄셈을 해요.",
        "working": "1. 연산 순서에 따라 괄호부터 계산하면 8 − 5 = 3, 7 − 3 = 4입니다.\n2. 거듭제곱과 곱셈을 계산하면 3 × 3² = 27, 4 × 4 = 16입니다.\n3. 이제 왼쪽부터 계산하면 52 − 27 + 16 = 25 + 16 = 41입니다.\n4. 확인하면 52에서 27을 뺀 뒤 16을 더해 41이므로 답은 41입니다."
      },
      "en": {
        "prompt": "Evaluate: 52 − 3 × (8 − 5)² + 4 × (7 − 3)",
        "hint": "Evaluate the parentheses and power first, then multiply, and finish with addition and subtraction.",
        "working": "1. By the order of operations, evaluate the parentheses first: 8 − 5 = 3 and 7 − 3 = 4.\n2. Evaluate the power and products: 3 × 3² = 27 and 4 × 4 = 16.\n3. Now calculate from left to right: 52 − 27 + 16 = 25 + 16 = 41.\n4. Check: subtracting 27 from 52 and then adding 16 gives 41, so the answer is 41."
      },
      "zh-Hans": {
        "prompt": "计算：52 − 3 × (8 − 5)² + 4 × (7 − 3)",
        "hint": "先算括号和乘方，再算乘法，最后算加法和减法。",
        "working": "1. 按照运算顺序，先算括号：8 − 5 = 3，7 − 3 = 4。\n2. 再算乘方和乘法：3 × 3² = 27，4 × 4 = 16。\n3. 接着从左到右计算：52 − 27 + 16 = 25 + 16 = 41。\n4. 检查：52减去27再加上16，结果是41，所以答案是41。"
      }
    }
  },
  {
    "number": 2,
    "answer": "21",
    "tags": [
      "ratio-and-proportion",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "빨간 물감과 파란 물감의 처음 양의 비는 3:7이다. 빨간 물감을 12컵 더 넣었더니 두 색의 양이 같아졌다. 처음 파란 물감은 몇 컵이었는가?",
        "hint": "처음 양을 각각 3배와 7배에 같은 수를 곱한 꼴로 나타내고, 추가한 양까지 포함해 방정식을 세워요.",
        "working": "1. 처음 양의 비가 3:7이므로, 두 양은 각각 3k컵과 7k컵으로 나타낼 수 있습니다.\n2. 빨간 물감 12컵을 더한 뒤 양이 같으므로 3k + 12 = 7k입니다.\n3. 양변에서 3k를 빼면 12 = 4k이므로 k = 3입니다. 처음 파란 물감은 7k = 21컵입니다.\n4. 확인하면 빨간 물감은 처음 9컵이었고, 12컵을 더하면 21컵입니다. 파란 물감도 21컵이므로 답은 21컵입니다."
      },
      "en": {
        "prompt": "The initial amounts of red and blue paint are in the ratio 3:7. After 12 cups of red paint are added, the two amounts are equal. How many cups of blue paint were there initially?",
        "hint": "Represent the initial amounts as 3 and 7 times the same number, then write an equation that includes the added paint.",
        "working": "1. Since the initial ratio is 3:7, let the amounts be 3k cups and 7k cups.\n2. After 12 cups are added to the red paint, the amounts are equal, so 3k + 12 = 7k.\n3. Subtract 3k from both sides: 12 = 4k, so k = 3. The initial amount of blue paint was 7k = 21 cups.\n4. Check: the red paint started at 9 cups and became 21 cups after the addition. The blue paint was 21 cups, so the answer is 21 cups."
      },
      "zh-Hans": {
        "prompt": "红色颜料和蓝色颜料的初始量之比是3:7。再加入12杯红色颜料后，两种颜料的量相等。原来有多少杯蓝色颜料？",
        "hint": "把两种颜料的初始量分别表示为同一个数的3倍和7倍，再根据加入后的数量相等列方程。",
        "working": "1. 初始量之比是3:7，所以设两种颜料的量分别为3k杯和7k杯。\n2. 红色颜料加入12杯后，两种颜料的量相等，因此3k + 12 = 7k。\n3. 两边减去3k，得到12 = 4k，所以k = 3。蓝色颜料原来有7k = 21杯。\n4. 检查：红色颜料原来有9杯，加入12杯后是21杯；蓝色颜料有21杯，符合条件。因此答案是21杯。"
      }
    }
  },
  {
    "number": 3,
    "answer": "732",
    "tags": [
      "place-value",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "세 자리 자연수의 십의 자리 숫자를 x라 하자. 백의 자리 숫자는 2x + 1이고 일의 자리 숫자는 x − 1이다. 이 수는 각 자리 숫자를 거꾸로 배열해 만든 수보다 495만큼 크다. 원래 수를 구하여라.",
        "hint": "각 수를 자리값에 따라 나타내고, 두 수의 차에서 십의 자리 값이 어떻게 되는지 살펴보세요.",
        "working": "1. 백의 자리 숫자를 a, 일의 자리 숫자를 c라 하면 원래 수는 100a + 10x + c이고, 거꾸로 배열한 수는 100c + 10x + a입니다.\n2. 두 수의 차를 구하면 십의 자리 값은 서로 없어져 99(a − c)가 됩니다. 차가 495이므로 a − c = 5입니다.\n3. a = 2x + 1, c = x − 1을 대입하면 (2x + 1) − (x − 1) = 5, 따라서 x + 2 = 5이고 x = 3입니다.\n4. 각 자리 숫자는 7, 3, 2이므로 원래 수는 732입니다. 확인하면 732 − 237 = 495입니다."
      },
      "en": {
        "prompt": "Let x be the tens digit of a three-digit number. Its hundreds digit is 2x + 1, and its units digit is x − 1. The number is 495 greater than the number formed by reversing its digits. Find the original number.",
        "hint": "Write each number using place value, then examine what happens to the tens-place values when you subtract.",
        "working": "1. Let a be the hundreds digit and c the units digit. The original number is 100a + 10x + c, and its reversal is 100c + 10x + a.\n2. Subtracting cancels the tens-place values, leaving 99(a − c). Since the difference is 495, a − c = 5.\n3. Substitute a = 2x + 1 and c = x − 1: (2x + 1) − (x − 1) = 5. Thus x + 2 = 5, so x = 3.\n4. The digits are 7, 3, and 2, so the original number is 732. Check: 732 − 237 = 495."
      },
      "zh-Hans": {
        "prompt": "设一个三位数的十位数字为x，百位数字为2x + 1，个位数字为x − 1。这个数比将它的数字倒序排列后得到的数大495。求原来的三位数。",
        "hint": "先按数位写出两个数，再观察相减时十位上的数值会怎样变化。",
        "working": "1. 设百位数字为a，个位数字为c。原数是100a + 10x + c，倒序后的数是100c + 10x + a。\n2. 两数相减时，十位上的数值抵消，差为99(a − c)。差是495，所以a − c = 5。\n3. 代入a = 2x + 1和c = x − 1，得到(2x + 1) − (x − 1) = 5。因此x + 2 = 5，x = 3。\n4. 百位、十位、个位数字分别是7、3、2，所以原数是732。检查：732 − 237 = 495。"
      }
    }
  },
  {
    "number": 4,
    "answer": "375",
    "tags": [
      "arithmetic-sequence",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "책장이 15개 한 줄로 놓여 있다. 첫 번째 책장에는 책이 4권 있고, 다음 책장부터는 바로 앞 책장보다 책이 3권씩 더 있다. 책장에 놓인 책은 모두 몇 권인가?",
        "hint": "책장마다 책 수가 일정한 만큼 늘어나므로 등차수열을 이룹니다. 먼저 마지막 책장의 책 수를 구한 뒤 전체 합을 구해요.",
        "working": "1. 책장마다 책 수가 3권씩 늘어나므로 책 수는 등차수열을 이룹니다.\n2. 첫 책장부터 마지막 책장까지 14번 늘어나므로 마지막 책장에는 4 + 14 × 3 = 46권이 있습니다.\n3. 등차수열의 합은 항의 개수에 첫째 항과 마지막 항의 평균을 곱한 값입니다. 두 끝 항의 평균은 25이므로 전체는 15 × 25 = 375권입니다.\n4. 확인하면 첫 책장과 마지막 책장의 합은 50권이고, 가운데를 기준으로 짝을 지어도 각 쌍의 합은 50권입니다. 15개 항의 평균이 25이므로 합은 375권입니다."
      },
      "en": {
        "prompt": "There are 15 shelves in a row. The first shelf holds 4 books, and each following shelf holds 3 more books than the shelf before it. How many books are on all the shelves combined?",
        "hint": "The number of books increases by a constant amount, so the counts form an arithmetic sequence. Find the last count, then the total.",
        "working": "1. The count increases by 3 from shelf to shelf, so the counts form an arithmetic sequence.\n2. There are 14 increases from the first shelf to the last, so the last shelf holds 4 + 14 × 3 = 46 books.\n3. The sum of an arithmetic sequence is the number of terms times the average of the first and last terms. The average of 4 and 46 is 25, so the total is 15 × 25 = 375 books.\n4. Check: the first and last counts add to 50, and counts equally far from the ends also add to 50. Thus the average count is 25, giving a total of 375 books."
      },
      "zh-Hans": {
        "prompt": "一排有15个书架。第一个书架上有4本书，从第二个书架起，每个书架都比前一个多3本书。所有书架上一共有多少本书？",
        "hint": "每个书架上的书都按固定数量增加，所以这些数量组成等差数列。先求最后一个书架上的数量，再求总和。",
        "working": "1. 每个书架比前一个多3本书，因此各书架上的书本数构成等差数列。\n2. 从第一个到最后一个共有14次增加，所以最后一个书架上有4 + 14 × 3 = 46本书。\n3. 等差数列的总和等于项数乘以首项和末项的平均数。4和46的平均数是25，所以总数是15 × 25 = 375本。\n4. 检查：首项和末项相加是50，距离两端相同的项也各自相加为50。因此每项的平均数是25，总数为375本。"
      }
    }
  },
  {
    "number": 5,
    "answer": "24",
    "tags": [
      "mean",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "숫자 10개가 적힌 목록의 평균은 15이다. 그중 한 수 x를 3x − 8로 바꾸었더니 평균이 4만큼 커졌다. x의 값을 구하여라.",
        "hint": "평균에 자료의 개수를 곱하면 합이 됩니다. 바뀐 평균으로 새 합을 구하고, 한 수를 바꾸면서 합이 얼마나 달라졌는지 비교해요.",
        "working": "1. 평균이 15인 수 10개의 합은 10 × 15 = 150입니다. 평균이 4 커지면 새 평균은 19이고 새 합은 10 × 19 = 190입니다.\n2. 바뀐 수는 x에서 3x − 8이 되었으므로 합은 (3x − 8) − x만큼 증가했습니다.\n3. 합은 40만큼 늘었으므로 (3x − 8) − x = 190 − 150 = 40입니다. 정리하면 2x − 8 = 40, 따라서 x = 24입니다.\n4. 확인하면 24를 3 × 24 − 8 = 64로 바꾸어 합이 40 늘어납니다. 새 평균은 19로 처음보다 4 크므로 답은 24입니다."
      },
      "en": {
        "prompt": "A list of 10 numbers has a mean of 15. One entry, x, is replaced by 3x − 8, and the mean increases by 4. Find x.",
        "hint": "Multiplying the mean by the number of entries gives the sum. Find the new sum, then compare how much the replacement changes the total.",
        "working": "1. The sum of 10 numbers with mean 15 is 10 × 15 = 150. The new mean is 19, so the new sum is 10 × 19 = 190.\n2. Replacing x with 3x − 8 increases the sum by (3x − 8) − x.\n3. The sum increased by 40, so (3x − 8) − x = 190 − 150 = 40. Simplifying gives 2x − 8 = 40, hence x = 24.\n4. Check: replacing 24 with 3 × 24 − 8 = 64 increases the sum by 40. The new mean is 19, which is 4 greater than 15, so x = 24."
      },
      "zh-Hans": {
        "prompt": "一个由10个数构成的列表，平均数是15。把其中一个数x换成3x − 8后，平均数增加了4。求x。",
        "hint": "平均数乘以数据个数就是总和。先求新的总和，再比较这次替换让总和增加了多少。",
        "working": "1. 10个数的平均数是15，所以原来的总和是10 × 15 = 150。新平均数是19，因此新总和是10 × 19 = 190。\n2. 把x换成3x − 8后，总和增加了(3x − 8) − x。\n3. 总和增加了40，所以(3x − 8) − x = 190 − 150 = 40。化简得2x − 8 = 40，因此x = 24。\n4. 检查：把24换成3 × 24 − 8 = 64，总和增加40。新平均数是19，比原来的15大4，所以x = 24。"
      }
    }
  },
  {
    "number": 6,
    "answer": "1.5",
    "tags": [
      "distance-rate-and-time"
    ],
    "version": {
      "ko": {
        "prompt": "두 마을은 210 km 떨어져 있다. 두 배달 차량이 같은 시각에 서로를 향해 출발한다. 한 차량은 시속 64 km, 다른 차량은 시속 76 km로 달린다면 몇 시간 뒤에 만나는가?",
        "hint": "서로 마주 보고 달릴 때 두 차량이 가까워지는 속도는 각 차량의 속도를 더한 값이에요.",
        "working": "1. 두 차량은 서로 가까워지므로 가까워지는 속도는 64 + 76 = 140 km/h예요.\n2. t시간 뒤에 만나면 두 차량이 이동한 거리의 합은 140t km예요. 두 마을 사이 거리와 같으므로 140t = 210입니다.\n3. 따라서 t = 1.5시간이에요. 확인하면 한 차량은 96 km, 다른 차량은 114 km를 가고, 두 거리의 합은 210 km예요."
      },
      "en": {
        "prompt": "Two towns are 210 km apart. Two delivery vans leave at the same time and drive toward each other. One travels at 64 km/h and the other at 76 km/h. How many hours later do they meet?",
        "hint": "When two vehicles travel toward each other, their combined closing rate is the sum of their speeds.",
        "working": "1. Since the vans travel toward each other, their closing rate is 64 + 76 = 140 km/h.\n2. If they meet after t hours, their combined distance is 140t km. This equals the 210 km between the towns, so 140t = 210.\n3. Thus t = 1.5 hours. Check: the vans travel 96 km and 114 km, and those distances add to 210 km."
      },
      "zh-Hans": {
        "prompt": "两个城镇相距210千米。两辆送货车同时出发，相向而行。一辆车的速度是每小时64千米，另一辆是每小时76千米。它们几小时后相遇？",
        "hint": "两辆车相向而行时，彼此接近的速度等于两车速度之和。",
        "working": "1. 两辆车相向而行，所以它们彼此接近的速度是64 + 76 = 140千米/小时。\n2. 如果它们在t小时后相遇，两车行驶的总路程是140t千米。这等于两城之间的210千米，因此140t = 210。\n3. 所以t = 1.5小时。检验：两辆车分别行驶了96千米和114千米，路程之和正好是210千米。"
      }
    }
  },
  {
    "number": 7,
    "answer": "2",
    "tags": [
      "logical-deduction"
    ],
    "version": {
      "ko": {
        "prompt": "열쇠 하나가 다음 세 상자 중 하나에 들어 있다. 상자 1은 빨간색, 상자 2는 파란색, 상자 3은 초록색이다. 각 상자에는 다음 문장이 하나씩 적혀 있다. 1번: “열쇠는 빨간 상자에 없다.” 2번: “열쇠는 빨간 상자에 있다.” 3번: “열쇠는 파란 상자에 없다.” 세 문장 중 참인 것은 정확히 하나다. 열쇠가 들어 있는 상자의 번호를 구하여라.",
        "hint": "열쇠가 각 상자에 있다고 차례로 가정해 세 문장의 참·거짓을 표로 확인하세요. 참인 문장이 하나만 되는 경우를 찾으면 됩니다.",
        "working": "1단계: 열쇠가 1번 빨간 상자에 있다고 가정하면 1번 문장은 거짓이고, 2번과 3번 문장은 참입니다. 참이 두 개라서 조건에 맞지 않습니다.\n2단계: 열쇠가 2번 파란 상자에 있다고 가정하면 1번 문장만 참입니다. 2번 문장은 열쇠가 빨간 상자에 있다고 하므로 거짓이고, 3번 문장도 열쇠가 파란 상자에 있으므로 거짓입니다.\n3단계: 열쇠가 3번 초록 상자에 있다고 가정하면 1번과 3번 문장이 참이어서 참이 두 개입니다. 따라서 가능한 경우는 2번뿐입니다. 실제로 2번이면 참인 문장은 1번 문장 하나이므로 조건을 만족합니다."
      },
      "en": {
        "prompt": "A key is in exactly one of three boxes. Box 1 is red, Box 2 is blue, and Box 3 is green. Each box has one statement: Box 1: “The key is not in the red box.” Box 2: “The key is in the red box.” Box 3: “The key is not in the blue box.” Exactly one statement is true. Find the number of the box holding the key.",
        "hint": "Test the three possible locations for the key. For each case, mark which of the three statements is true.",
        "working": "Step 1: If the key is in Box 1, the first statement is false, while the second and third are true. That gives two true statements, so this case fails.\nStep 2: If the key is in Box 2, the first statement is true. The second statement is false because the key is not in the red box, and the third is false because the key is in the blue box. Exactly one statement is true.\nStep 3: If the key is in Box 3, the first and third statements are true, giving two. Therefore only Box 2 works. Substituting Box 2 back into the statements confirms that exactly one is true."
      },
      "zh-Hans": {
        "prompt": "一把钥匙只放在三个盒子中的一个。1号盒是红色，2号盒是蓝色，3号盒是绿色。每个盒子上各写着一句话：1号：“钥匙不在红盒里。”2号：“钥匙在红盒里。”3号：“钥匙不在蓝盒里。”三句话中恰好只有一句为真。求钥匙所在盒子的编号。",
        "hint": "分别假设钥匙在三个盒子中，逐一判断三句话的真假，找出恰有一句为真的情况。",
        "working": "第1步：若钥匙在1号红盒，1号的话为假，2号和3号的话为真，共有两句真话，因此不符合条件。\n第2步：若钥匙在2号蓝盒，1号的话为真；2号的话说钥匙在红盒，因而为假；3号的话说钥匙不在蓝盒，也为假。此时恰好只有一句真话。\n第3步：若钥匙在3号绿盒，1号和3号的话都为真，共有两句真话。因此只有2号盒符合条件。把钥匙放在2号盒代回检查，确实恰好有一句真话，所以答案是2。"
      }
    }
  },
  {
    "number": 8,
    "answer": "5",
    "tags": [
      "repeating-decimal",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "첫째 항이 순환소수 0.333…이고, 각 항이 바로 앞 항의 2배인 등비수열이 있다. 이 수열의 처음 네 항의 합을 구하여라.",
        "hint": "순환소수를 x로 놓고 10x와 x를 빼 보세요. 그다음 처음 네 항을 x로 나타내면 합을 쉽게 구할 수 있어요.",
        "working": "1. x = 0.333…이라고 놓으면 10x = 3.333…이에요. 두 식을 빼면 9x = 3이므로 3x = 1입니다.\n2. 공비가 2이므로 처음 네 항은 x, 2x, 4x, 8x예요. 이 항들은 각 항이 앞 항의 2배라는 조건을 따릅니다.\n3. 합은 15x = 5(3x) = 5예요. 3x = 1을 대입하면 합은 5이고, 계산 결과가 조건과도 맞는지 확인할 수 있어요."
      },
      "en": {
        "prompt": "A geometric sequence begins with the repeating decimal 0.333…, and each term is twice the previous term. Find the sum of its first four terms.",
        "hint": "Let the repeating decimal be x and subtract x from 10x. Then express the first four terms using x.",
        "working": "1. Let x = 0.333… . Then 10x = 3.333… . Subtracting the first equation from the second gives 9x = 3, so 3x = 1.\n2. Since the common ratio is 2, the first four terms are x, 2x, 4x, and 8x. Each term is twice the one before it.\n3. Their sum is 15x = 5(3x) = 5. Using 3x = 1 gives a sum of 5, which verifies the result."
      },
      "zh-Hans": {
        "prompt": "一个等比数列的首项是循环小数0.333…，并且每一项都是前一项的2倍。求这个数列前四项的和。",
        "hint": "设这个循环小数为x，用10x减去x。然后用x表示前四项。",
        "working": "1. 设x = 0.333…，那么10x = 3.333… 。用后一个等式减去前一个等式，得到9x = 3，所以3x = 1。\n2. 公比是2，因此前四项依次是x、2x、4x和8x。每一项都是前一项的2倍，符合题意。\n3. 前四项的和是15x = 5(3x) = 5。代入3x = 1，得到和为5，检验无误。"
      }
    }
  },
  {
    "number": 9,
    "answer": "81",
    "tags": [
      "optimization",
      "algebraic-manipulation"
    ],
    "version": {
      "ko": {
        "prompt": "양의 실수 a와 b의 합이 18일 때, 곱 ab의 최댓값을 구하여라.",
        "hint": "제곱은 음수가 될 수 없다는 사실을 (a − b)²에 적용해 보세요.",
        "working": "1. 곱을 최대로 만드는 값을 찾으려면 가능한 모든 a, b에 대해 성립하는 부등식을 먼저 세우면 돼요. (a − b)²은 항상 0 이상입니다.\n2. 전개하면 (a + b)² − 4ab ≥ 0이므로 4ab ≤ (a + b)² = 18² = 324입니다. 따라서 ab ≤ 81이에요.\n3. a = b = 9일 때 합은 18이고 곱은 81이므로 이 상한에 도달해요. 따라서 최댓값은 81이며, 합과 곱을 다시 대입해 확인할 수 있어요."
      },
      "en": {
        "prompt": "Positive real numbers a and b have sum 18. Find the greatest possible value of the product ab.",
        "hint": "Use the fact that a square cannot be negative on the expression (a − b)².",
        "working": "1. To maximize the product, first find an inequality that holds for every possible pair a, b. The square (a − b)² is always at least 0.\n2. Expanding gives (a + b)² − 4ab ≥ 0, so 4ab ≤ (a + b)² = 18² = 324. Thus ab ≤ 81.\n3. When a = b = 9, their sum is 18 and their product is 81, so the upper bound is reached. The greatest possible product is 81; substituting these values checks both conditions."
      },
      "zh-Hans": {
        "prompt": "正实数a和b的和是18。求乘积ab可能达到的最大值。",
        "hint": "利用平方不小于0这一事实，考察表达式(a − b)²。",
        "working": "1. 要使乘积最大，先找出对所有可能的a、b都成立的不等式。(a − b)²总是不小于0。\n2. 展开可得(a + b)² − 4ab ≥ 0，因此4ab ≤ (a + b)² = 18² = 324。于是ab ≤ 81。\n3. 当a = b = 9时，两数之和是18，乘积是81，因此这个上界可以达到。最大值是81；代入这两个数即可检验条件。"
      }
    }
  },
  {
    "number": 10,
    "answer": "960",
    "tags": [
      "difference-of-squares",
      "telescoping"
    ],
    "version": {
      "ko": {
        "prompt": "다음 합을 구하여라: S = ∑ₖ₌₁³⁰ ((k + 1)² − k²).",
        "hint": "각 항을 제곱의 차로 보고, 연속한 두 제곱 사이에서 어떤 항들이 서로 지워지는지 살펴보세요.",
        "working": "1. 각 항은 제곱의 차예요. 첫 항부터 쓰면 (2² − 1²) + (3² − 2²) + … + (31² − 30²)입니다.\n2. 2²부터 30²까지의 각 제곱은 한 번 더해지고 한 번 빼지므로 서로 상쇄돼요. 망원합의 성질에 따라 31² − 1²만 남습니다.\n3. 31² − 1² = 961 − 1 = 960이므로 S = 960이에요. 남는 양 끝 항을 다시 계산해도 같은 값이 나옵니다."
      },
      "en": {
        "prompt": "Evaluate the sum S = ∑ₖ₌₁³⁰ ((k + 1)² − k²).",
        "hint": "Treat each term as a difference of squares and track which squares cancel between consecutive terms.",
        "working": "1. Each term is a difference of squares. Written out, the sum begins (2² − 1²) + (3² − 2²) + … + (31² − 30²).\n2. Each square from 2² through 30² is added once and subtracted once, so these terms cancel. By telescoping, only 31² − 1² remains.\n3. Since 31² − 1² = 961 − 1 = 960, S = 960. Recomputing the two remaining endpoint squares confirms the result."
      },
      "zh-Hans": {
        "prompt": "求和：S = ∑ₖ₌₁³⁰ ((k + 1)² − k²)。",
        "hint": "把每一项看作平方差，观察相邻两项之间哪些平方会相互抵消。",
        "working": "1. 每一项都是平方差。把各项写开，开头是(2² − 1²) + (3² − 2²) + … + (31² − 30²)。\n2. 从2²到30²的每个平方数都加了一次、减了一次，因此相互抵消。利用逐项相消，最后只剩31² − 1²。\n3. 31² − 1² = 961 − 1 = 960，所以S = 960。重新计算剩下的首尾两项，也能验证结果。"
      }
    }
  },
  {
    "number": 11,
    "answer": "12",
    "tags": [
      "number-base",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "정수 b가 10 이상일 때, b진법 수 (132)_b의 십진수 값은 7의 배수이다. 가능한 가장 작은 b를 구하시오.",
        "hint": "(132)_b를 십진수로 바꾸고, 그 값을 인수분해해 보세요. 7의 배수 조건을 b의 나머지 조건으로 바꿀 수 있습니다.",
        "working": "1단계: (132)_b의 십진수 값은 b² + 3b + 2입니다. 이를 인수분해하면 (b + 1)(b + 2)입니다.\n2단계: 7은 소수이므로 이 곱이 7의 배수이려면 b + 1 또는 b + 2가 7의 배수여야 합니다. 따라서 b는 7로 나눈 나머지가 6 또는 5입니다.\n3단계: b가 10 이상일 때 10과 11은 각각 나머지가 3과 4이므로 조건을 만족하지 않습니다. 다음 값인 12는 나머지가 5이므로 조건을 만족하며, 가장 작은 값입니다.\n4단계: 확인하면 (132)_12 = 12² + 3×12 + 2 = 182 = 7×26입니다. 따라서 가장 작은 b는 12입니다."
      },
      "en": {
        "prompt": "For an integer b at least 10, the base-b numeral (132)_b has a decimal value divisible by 7. Find the smallest possible b.",
        "hint": "Convert (132)_b to decimal and factor the result. The divisibility condition can then be expressed as a condition on the remainder when b is divided by 7.",
        "working": "Step 1: The decimal value of (132)_b is b² + 3b + 2, which factors as (b + 1)(b + 2).\nStep 2: Since 7 is prime, this product is divisible by 7 only if b + 1 or b + 2 is divisible by 7. Thus b has remainder 6 or 5 when divided by 7.\nStep 3: Starting at b = 10, the values 10 and 11 have remainders 3 and 4, so neither works. The next value, 12, has remainder 5 and works, making it the smallest possible base.\nStep 4: Check: (132)_12 = 12² + 3×12 + 2 = 182 = 7×26. Therefore the smallest b is 12."
      },
      "zh-Hans": {
        "prompt": "整数 b 至少为10。以 b 进制表示的数 (132)_b 换算成十进制后是7的倍数。求满足条件的最小 b。",
        "hint": "先把 (132)_b 换算成十进制，再将结果因式分解。这样可以把整除条件转化为 b 除以7所得余数的条件。",
        "working": "第1步：(132)_b 的十进制值为 b² + 3b + 2，因式分解后为 (b + 1)(b + 2)。\n第2步：7是质数，因此这个乘积能被7整除，当且仅当 b + 1 或 b + 2 能被7整除。所以 b 除以7的余数是6或5。\n第3步：从 b = 10 开始，10和11除以7的余数分别是3和4，都不符合条件。下一个数12的余数是5，符合条件，因此它是最小的可能值。\n第4步：检验：(132)_12 = 12² + 3×12 + 2 = 182 = 7×26。因此最小的 b 是12。"
      }
    }
  },
  {
    "number": 12,
    "answer": "702",
    "tags": [
      "cone",
      "similarity",
      "volume"
    ],
    "version": {
      "ko": {
        "prompt": "밑면 반지름이 9 cm인 직각 원뿔을 밑면과 평행한 평면으로 자른다. 자르는 평면은 밑면에서 위로 18 cm 떨어져 있고, 잘려 나간 위쪽 작은 원뿔의 부피는 원래 원뿔 부피의 27분의 1이다. 남은 원뿔대의 부피를 구하시오.",
        "hint": "두 원뿔은 닮음이고, 부피의 비는 대응하는 길이의 비를 세제곱한 값입니다. 작은 원뿔의 높이를 h라 두고 원래 원뿔의 높이와 절단 위치를 연결해 보세요.",
        "working": "1단계: 작은 원뿔과 원래 원뿔은 닮음입니다. 부피의 비가 1 대 27이므로 대응하는 길이의 비는 1 대 3입니다. 작은 원뿔의 높이를 h라 하면 원래 원뿔의 높이는 3h입니다.\n2단계: 절단면은 밑면에서 18 cm 위에 있으므로 원뿔대의 높이는 3h − h = 18입니다. 따라서 2h = 18, h = 9이고 원래 원뿔의 높이는 27 cm입니다.\n3단계: 작은 원뿔의 밑면 반지름은 닮음비에 따라 9의 3분의 1인 3 cm입니다. 원래 원뿔의 부피는 3분의 1 × π × 9² × 27 = 729π이고, 잘려 나간 작은 원뿔의 부피는 3분의 1 × π × 3² × 9 = 27π입니다.\n4단계: 남은 원뿔대의 부피는 729π − 27π = 702π입니다. 확인하면 작은 원뿔의 부피는 원래 부피의 27분의 1이므로 주어진 조건과도 맞습니다. 따라서 부피는 702π cm³이고, π의 계수는 702이다."
      },
      "en": {
        "prompt": "A right circular cone has base radius 9 cm. A plane parallel to its base cuts it 18 cm above the base, and the small cone cut off at the top has one twenty-seventh the volume of the original cone. Find the coefficient of π in the volume of the remaining frustum.",
        "hint": "The two cones are similar, and their volume ratio is the cube of their corresponding-length ratio. Let the small cone's height be h and relate it to the original cone's height and the cut's position.",
        "working": "Step 1: The small cone and the original cone are similar. Their volume ratio is 1 to 27, so their corresponding-length ratio is 1 to 3. If the small cone has height h, the original cone has height 3h.\nStep 2: The frustum is 18 cm tall, so 3h − h = 18. Thus 2h = 18, h = 9, and the original cone's height is 27 cm.\nStep 3: By similarity, the small cone's base radius is one-third of 9, or 3 cm. The original cone's volume is one-third × π × 9² × 27 = 729π, and the removed cone's volume is one-third × π × 3² × 9 = 27π.\nStep 4: The remaining frustum has volume 729π − 27π = 702π. As a check, the small cone's volume is one twenty-seventh of the original volume, as required. Thus the volume is 702π cm³, and the requested coefficient is 702."
      },
      "zh-Hans": {
        "prompt": "一个直圆锥的底面半径为9厘米。用一个平行于底面的平面在距底面18厘米处切开，切下的上方小圆锥体积是原圆锥体积的二十七分之一。求剩下圆台的体积。",
        "hint": "两个圆锥相似，体积之比等于对应长度之比的立方。设小圆锥的高为 h，再结合原圆锥的高和切面位置列出关系。",
        "working": "第1步：小圆锥与原圆锥相似。体积之比为1比27，所以对应长度之比为1比3。若小圆锥的高为 h，原圆锥的高就是 3h。\n第2步：圆台的高为18厘米，因此 3h − h = 18。解得 2h = 18，h = 9，原圆锥的高为27厘米。\n第3步：根据相似比，小圆锥的底面半径是9的三分之一，即3厘米。原圆锥的体积为三分之一 × π × 9² × 27 = 729π；切下的小圆锥体积为三分之一 × π × 3² × 9 = 27π。\n第4步：剩下圆台的体积为 729π − 27π = 702π。检验：小圆锥体积确为原圆锥体积的二十七分之一，符合条件。 因此圆台体积为702π cm³，题目所求的π系数为702。"
      }
    }
  },
  {
    "number": 13,
    "answer": "384",
    "tags": [
      "volume",
      "3d-geometry",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "밑면 한 변의 길이가 12인 직각 정사각뿔이 있다. 꼭짓점에서 밑면 한 변의 중점까지 잰 옆면의 높이는 10이다. 이 정사각뿔의 부피를 구하시오.",
        "hint": "정사각뿔의 높이, 밑면 중심에서 변의 중점까지의 거리, 옆면의 높이는 직각삼각형을 이룹니다. 먼저 피타고라스 정리로 수직 높이를 구하세요.",
        "working": "1단계: 직각 정사각뿔의 높이는 밑면의 중심에 내린 수선입니다. 정사각형 중심에서 한 변의 중점까지의 거리는 변 길이 12의 절반인 6입니다.\n2단계: 이 거리 6, 수직 높이 h, 옆면의 높이 10은 직각삼각형의 세 변입니다. 피타고라스 정리에 따라 h² + 6² = 10²이므로 h² = 64, h = 8입니다.\n3단계: 밑면 넓이는 12² = 144입니다. 정사각뿔의 부피는 3분의 1 × 밑면 넓이 × 높이이므로 3분의 1 × 144 × 8 = 384입니다.\n4단계: 확인하면 8² + 6² = 64 + 36 = 100 = 10²이므로 높이가 맞습니다. 따라서 부피는 384입니다."
      },
      "en": {
        "prompt": "A right square pyramid has base side length 12. The altitude of a triangular side face, measured from the apex to the midpoint of a base side, is 10. Find the pyramid's volume.",
        "hint": "The pyramid's height, the distance from the base center to the midpoint of a side, and the face altitude form a right triangle. First use the Pythagorean theorem to find the vertical height.",
        "working": "Step 1: The height of a right square pyramid drops to the center of its base. The distance from the square's center to the midpoint of a side is half the side length, or 6.\nStep 2: The distance 6, the vertical height h, and the face altitude 10 form a right triangle. By the Pythagorean theorem, h² + 6² = 10², so h² = 64 and h = 8.\nStep 3: The base area is 12² = 144. A pyramid's volume is one-third × base area × height, so it is one-third × 144 × 8 = 384.\nStep 4: Check: 8² + 6² = 64 + 36 = 100 = 10², confirming the height. The volume is 384."
      },
      "zh-Hans": {
        "prompt": "一个直四棱锥的底面是边长为12的正方形。从顶点到一条底边中点的侧面高为10。求这个四棱锥的体积。",
        "hint": "四棱锥的高、底面中心到一条边中点的距离，以及侧面高组成一个直角三角形。先用勾股定理求垂直高度。",
        "working": "第1步：直四棱锥的高落在正方形底面的中心。正方形中心到一条边中点的距离是边长12的一半，即6。\n第2步：距离6、垂直高度 h 和侧面高10组成直角三角形。由勾股定理，h² + 6² = 10²，所以 h² = 64，h = 8。\n第3步：底面积为12² = 144。四棱锥的体积为三分之一 × 底面积 × 高，即三分之一 × 144 × 8 = 384。\n第4步：检验：8² + 6² = 64 + 36 = 100 = 10²，高度计算正确。因此体积为384。"
      }
    }
  },
  {
    "number": 14,
    "answer": "14",
    "tags": [
      "vietas-formulas",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 P(x) = x³ − 5x² + 6x − 1의 세 근을 중복도까지 포함해 α, β, γ라 하자. (α − β)² + (β − γ)² + (γ − α)²의 값을 구하시오.",
        "hint": "비에타의 공식으로 근의 합과 두 근씩 곱한 값의 합을 구하세요. 제곱 차의 합을 이 두 대칭식으로 바꾸면 근을 직접 구할 필요가 없습니다.",
        "working": "1단계: 비에타의 공식에 따라 α + β + γ = 5이고 αβ + βγ + γα = 6입니다.\n2단계: 제곱 차의 합을 전개하면 2(α² + β² + γ² − αβ − βγ − γα)입니다.\n3단계: α² + β² + γ² = (α + β + γ)² − 2(αβ + βγ + γα) = 25 − 12 = 13입니다.\n4단계: 구하는 값은 2(13 − 6) = 14입니다. 확인으로 같은 식을 2((α + β + γ)² − 3(αβ + βγ + γα))로 정리해도 2(25 − 18) = 14가 됩니다."
      },
      "en": {
        "prompt": "Let α, β, and γ be the roots, counted with multiplicity, of the polynomial P(x) = x³ − 5x² + 6x − 1. Find (α − β)² + (β − γ)² + (γ − α)².",
        "hint": "Use Vieta's formulas to find the sum of the roots and the sum of their pairwise products. Rewrite the sum of squared differences using these two symmetric expressions instead of finding the roots individually.",
        "working": "Step 1: By Vieta's formulas, α + β + γ = 5 and αβ + βγ + γα = 6.\nStep 2: Expanding the sum of squared differences gives 2(α² + β² + γ² − αβ − βγ − γα).\nStep 3: The sum of the squares is α² + β² + γ² = (α + β + γ)² − 2(αβ + βγ + γα) = 25 − 12 = 13.\nStep 4: The requested value is 2(13 − 6) = 14. As a check, the same expression simplifies to 2((α + β + γ)² − 3(αβ + βγ + γα)), which gives 2(25 − 18) = 14."
      },
      "zh-Hans": {
        "prompt": "设 α、β、γ 是多项式 P(x) = x³ − 5x² + 6x − 1 的三个根，按重数计算。求 (α − β)² + (β − γ)² + (γ − α)²。",
        "hint": "用韦达定理求根的和以及两两乘积之和。把平方差之和改写成这两个对称式，就不必逐个求根。",
        "working": "第1步：由韦达定理，α + β + γ = 5，αβ + βγ + γα = 6。\n第2步：展开平方差之和，得到 2(α² + β² + γ² − αβ − βγ − γα)。\n第3步：平方和为 α² + β² + γ² = (α + β + γ)² − 2(αβ + βγ + γα) = 25 − 12 = 13。\n第4步：所求为 2(13 − 6) = 14。检验：同一表达式也可化为 2((α + β + γ)² − 3(αβ + βγ + γα))，结果是 2(25 − 18) = 14。"
      }
    }
  },
  {
    "number": 15,
    "answer": "34",
    "tags": [
      "parabola",
      "combinations"
    ],
    "version": {
      "ko": {
        "prompt": "각 정수 k ∈ {−10, −9, …, −1, 1, …, 10}에 대해 포물선 y = x² 위의 점 P_k = (k, k²)를 생각하자. 서로 다른 두 점을 뽑았을 때, 두 점을 지나는 직선이 y축과 만나는 점의 y좌표가 음의 6의 배수가 되는 점 쌍은 몇 개입니까? 순서를 바꾼 쌍은 같은 것으로 셉니다.",
        "hint": "두 점의 x좌표를 a, b라 두고 그 현의 기울기와 y절편을 구하세요. 조건을 ab에 관한 정수 조건으로 바꾼 뒤, 순서를 구분하지 않고 세면 됩니다.",
        "working": "1단계: 두 x좌표를 서로 다른 a, b라 하자. 두 점 (a, a²), (b, b²)을 잇는 직선의 기울기는 a + b이므로 직선은 y = (a + b)x − ab이고 y절편은 −ab입니다.\n2단계: y절편이 음의 6의 배수이려면 ab는 양의 6의 배수여야 합니다. 따라서 a와 b는 같은 부호이고, 절댓값 u, v는 1부터 10까지의 서로 다른 정수입니다.\n3단계: 순서를 구분하지 않도록 u < v로 두고, u가 1부터 10일 때 조건을 만족하는 v의 개수를 세면 차례로 1, 3, 4, 2, 1, 4, 0, 1, 1, 0개입니다. 합은 17쌍입니다.\n4단계: 각 절댓값 쌍마다 a, b가 모두 양수인 경우와 모두 음수인 경우가 하나씩 있으므로 점 쌍은 2×17 = 34개입니다.\n5단계: 검산하면 서로 다른 두 점은 u < v로 한 번만 세었고, 반대 부호인 쌍은 ab가 음수여서 제외됩니다. 따라서 답은 34입니다."
      },
      "en": {
        "prompt": "For each integer k in {−10, −9, …, −1, 1, …, 10}, let P_k = (k, k²) lie on the parabola y = x². How many unordered pairs of distinct points have a connecting line whose y-intercept is a negative multiple of 6?",
        "hint": "Let the two x-coordinates be a and b, and find the slope and y-intercept of their chord. Turn the condition into an integer condition on ab, then count without distinguishing the order of the points.",
        "working": "Step 1: Let the distinct x-coordinates be a and b. The slope of the line through (a, a²) and (b, b²) is a + b, so its equation is y = (a + b)x − ab and its y-intercept is −ab.\nStep 2: A negative y-intercept that is a multiple of 6 requires ab to be a positive multiple of 6. Thus a and b have the same sign, and their absolute values u and v are distinct integers from 1 to 10.\nStep 3: Count unordered absolute-value pairs by taking u < v. For u = 1 through 10, the numbers of valid v are, respectively, 1, 3, 4, 2, 1, 4, 0, 1, 1, and 0. These add to 17 pairs.\nStep 4: Each absolute-value pair gives two signed pairs: both x-coordinates positive or both negative. Thus there are 2×17 = 34 point pairs.\nStep 5: Check that u < v counts each unordered pair once; pairs with opposite signs have ab negative and are correctly excluded. The answer is 34."
      },
      "zh-Hans": {
        "prompt": "对每个整数 k ∈ {−10, −9, …, −1, 1, …, 10}，令 P_k = (k, k²) 为抛物线 y = x² 上的点。任选两个不同的点，有多少个无序点对使得过这两点的直线与 y 轴交点的纵坐标是负的6的倍数？",
        "hint": "设两个横坐标为 a、b，求出这条弦的斜率和 y 轴截距。把条件转化为关于 ab 的整数条件，再按无序点对计数。",
        "working": "第1步：设两个不同的横坐标为 a、b。过 (a, a²) 和 (b, b²) 的直线斜率为 a + b，因此直线方程为 y = (a + b)x − ab，y 轴截距为 −ab。\n第2步：截距是负的6的倍数，要求 ab 是正的6的倍数。因此 a、b 同号，绝对值 u、v 是1到10之间不同的整数。\n第3步：为避免重复，令 u < v。u 从1到10时，符合条件的 v 个数依次为1、3、4、2、1、4、0、1、1、0，共17对。\n第4步：每个绝对值组合对应两种符号选择：两个横坐标都为正，或都为负。因此点对总数为 2×17 = 34。\n第5步：检验：u < v 确保每个无序组合只数一次；异号组合的 ab 为负，不符合条件。所以答案是34。"
      }
    }
  },
  {
    "number": 16,
    "answer": "52",
    "tags": [
      "median-data",
      "triangular-number"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 9개의 정수를 작은 수부터 늘어놓았더니 중위수가 24였다. 중위수보다 작은 네 데이터는 서로 다른 양의 삼각수이고, 그중 하나는 10이다. 네 데이터의 합이 가장 클 때 그 합을 구하여라.",
        "hint": "중위수보다 작은 데이터는 모두 24보다 작다. 24보다 작은 양의 삼각수를 찾아보자.",
        "working": "1. 9개의 데이터에서 중위수는 다섯 번째 수이므로, 중위수보다 작은 네 수는 모두 24보다 작아야 한다.\n\n2. 24보다 작은 양의 삼각수는 1, 3, 6, 10, 15, 21이다. 이 중 10을 반드시 고르고 합을 최대로 하려면 나머지는 가장 큰 세 수인 21, 15, 6을 고른다.\n\n3. 합은 21+15+10+6=52이다. 확인: 나머지 네 데이터를 25, 26, 27, 28로 두면 중위수는 실제로 24가 되므로 이 합을 만들 수 있다."
      },
      "en": {
        "prompt": "Nine distinct integers are listed in increasing order, and their median is 24. The four data values below the median are distinct positive triangular numbers, one of which is 10. What is the greatest possible sum of those four values?",
        "hint": "Every value below the median must be less than 24. List the positive triangular numbers below 24.",
        "working": "1. In a list of nine values, the median is the fifth value, so the four values below it must all be less than 24.\n\n2. The positive triangular numbers below 24 are 1, 3, 6, 10, 15, and 21. Since 10 must be included, choose the three largest remaining values, 21, 15, and 6, to maximize the sum.\n\n3. Their sum is 21+15+10+6=5\n2. Check: choosing 25, 26, 27, and 28 as the four values above the median makes the median 24, so this sum is attainable."
      },
      "zh-Hans": {
        "prompt": "将9个互不相同的整数按从小到大的顺序排列，其中位数是24。中位数以下的4个数据是互不相同的正三角数，其中一个是10。这4个数据的和最大可以是多少？",
        "hint": "中位数以下的数据都必须小于24。先列出小于24的正三角数。",
        "working": "1. 9个数据的中位数是第5个数，因此中位数以下的4个数都小于24。\n2. 小于24的正三角数有1、3、6、10、15、21。必须选10；要使总和最大，其余选最大的三个数21、15、6。\n3. 总和是21+15+10+6=52。检验：把中位数以上的4个数取为25、26、27、28，中位数确实是24，所以这个和可以达到。 这4个数互不相同且都小于中位数24，选择的每个数都满足题意；换入更小的三角数只会使总和下降，所以52确为最大值。"
      }
    }
  },
  {
    "number": 17,
    "answer": "5",
    "tags": [
      "trapezoid",
      "similarity",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "등변사다리꼴 ABCD에서 AB와 CD는 평행하고, 아래 밑변 AB의 길이는 24, 위 밑변 CD의 길이는 8, 높이는 12이다. 두 대각선 AC와 BD가 만나는 점을 O라 할 때, OC의 길이를 구하여라.",
        "hint": "등변사다리꼴의 양쪽 가로 여유 길이를 먼저 구한 뒤, 대각선 AC의 길이를 피타고라스 정리로 구해 보자.",
        "working": "1. 등변사다리꼴이므로 두 밑변의 길이 차 16은 양쪽에 똑같이 나뉜다. 한쪽 가로 여유는 8이고, A에서 C까지의 가로 길이는 8+8=16이다.\n\n2. AC는 높이 12, 가로 길이 16인 직각삼각형의 빗변이다. 피타고라스 정리에 따라 AC=√(12²+16²)=20이다.\n\n3. AB∥CD이므로 삼각형 AOB와 COD는 닮음이다. 따라서 AO:OC=AB:CD=24:8=3:1이다. AC는 비의 네 부분과 같으므로 한 부분인 OC는 5이다. 확인: AO=15, OC=5이면 합이 AC=20이고 두 선분의 비도 3:1이다."
      },
      "en": {
        "prompt": "In isosceles trapezoid ABCD, AB is parallel to CD. The lower base AB has length 24, the upper base CD has length 8, and the height is 12. The diagonals AC and BD meet at O. Find the length of OC.",
        "hint": "First find the horizontal overhang on each side. Then use the Pythagorean theorem to find diagonal AC.",
        "working": "1. In an isosceles trapezoid, the base-length difference of 16 is split equally between the two sides. Each horizontal overhang is 8, so the horizontal distance from A to C is 8+8=16.\n\n2. AC is the hypotenuse of a right triangle with legs 12 and 1\n6. By the Pythagorean theorem, AC=√(12²+16²)=20.\n\n3. Since AB∥CD, triangles AOB and COD are similar. Thus AO:OC=AB:CD=24:8=3:1. The whole diagonal is four equal ratio-parts, so OC is one part, or\n\n5. Check: AO=15 and OC=5 add to AC=20 and have the required ratio 3:1."
      },
      "zh-Hans": {
        "prompt": "等腰梯形ABCD中，AB平行于CD。下底AB长24，上底CD长8，高为12。对角线AC与BD交于O。求OC的长度。",
        "hint": "先求两侧各自的水平伸出长度，再用勾股定理求对角线AC。",
        "working": "1. 等腰梯形两底的长度差是16，平均分到两侧，所以每侧的水平伸出长度为8。从A到C的水平距离是8+8=16。\n2. AC是直角三角形的斜边，两条直角边长为12和16。根据勾股定理，AC=√(12²+16²)=20。\n3. 因为AB∥CD，三角形AOB与COD相似，所以AO:OC=AB:CD=24:8=3:1。整条对角线对应4份，OC占1份，因此OC=5。检验：AO=15、OC=5，两段之和是AC=20，长度比也确为3:1。"
      }
    }
  },
  {
    "number": 18,
    "answer": "13",
    "tags": [
      "functional-equation",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "함수 f는 양의 정수에서 정수로 가며, 모든 양의 정수 m,n에 대해 f(mn)=f(m)+f(n)을 만족한다. f(2)=2, f(3)=3, f(5)=1일 때 f(360)을 구하여라.",
        "hint": "먼저 360을 소인수분해하고, 같은 소인수의 곱에 함수식을 반복해서 적용해 보자.",
        "working": "1. 함수식에 m=n=1을 넣으면 f(1)=f(1)+f(1)이므로 f(1)=0이다.\n\n2. 함수식을 반복 적용하면 f(a의 k제곱)=k·f(a)이다.\n\n3. 360=2³·3²·5이므로 f(360)=3f(2)+2f(3)+f(5)=3·2+2·3+1=13이다. 확인: 360=8·9·5이고, f(8)=6, f(9)=6, f(5)=1이므로 f(360)=6+6+1=13으로 같다."
      },
      "en": {
        "prompt": "A function f maps positive integers to integers and satisfies f(mn)=f(m)+f(n) for all positive integers m and n. Given f(2)=2, f(3)=3, and f(5)=1, find f(360).",
        "hint": "Factor 360 into primes, then apply the functional equation repeatedly to each prime power.",
        "working": "1. Setting m=n=1 gives f(1)=f(1)+f(1), so f(1)=0.\n\n2. Repeatedly applying the equation shows that f(a to the kth power)=k·f(a).\n\n3. Since 360=2³·3²·5, f(360)=3f(2)+2f(3)+f(5)=3·2+2·3+1=1\n3. Check: 360=8·9·5, and f(8)=6, f(9)=6, f(5)=1, which again gives f(360)=6+6+1=13."
      },
      "zh-Hans": {
        "prompt": "函数f把正整数映射到整数，并且对所有正整数m、n都满足f(mn)=f(m)+f(n)。已知f(2)=2、f(3)=3、f(5)=1，求f(360)。",
        "hint": "先将360分解为质因数，再对各个质数幂反复使用函数关系式。",
        "working": "1. 令m=n=1，得到f(1)=f(1)+f(1)，所以f(1)=0。\n2. 反复使用函数关系式可得f(a的k次方)=k·f(a)。\n3. 因为360=2³·3²·5，所以f(360)=3f(2)+2f(3)+f(5)=3·2+2·3+1=13。检验：360=8·9·5，且f(8)=6、f(9)=6、f(5)=1，因此f(360)=6+6+1=13，结果一致。"
      }
    }
  },
  {
    "number": 19,
    "answer": "119",
    "tags": [
      "absolute-value",
      "circle",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "원점이 중심이고 반지름이 13인 원 x²+y²=169 위에 두 점 P=(x,y), Q=(u,v)가 있다. y>0, v>0, |x|=5, |u|=12이다. A=(|x|,y), B=(|u|,v), C=(-|u|,v), D=(-|x|,y)로 정할 때, 사각형 ABCD의 넓이를 구하여라.",
        "hint": "먼저 원의 방정식과 절댓값 조건으로 y와 v를 구하자. 사각형은 가운데 직사각형과 양쪽의 직각삼각형으로 나눌 수 있다.",
        "working": "1. P가 원 위에 있고 |x|=5이므로 y²=169−25=144이다. y>0이므로 y=12이다. Q에 대해서도 v²=169−144=25이고 v>0이므로 v=5이다.\n\n2. 꼭짓점은 A=(5,12), B=(12,5), C=(−12,5), D=(−5,12)이다. 가운데에 너비 10, 높이 7인 직사각형이 있어 넓이는 70이다.\n\n3. 양쪽에 밑변과 높이가 각각 7인 직각삼각형이 하나씩 있다. 두 삼각형의 넓이를 합치면 한 변이 7인 정사각형의 넓이와 같아 49이다. 따라서 사각형의 넓이는 70+49=119이다. 확인: 사각형을 가로 24, 세로 7인 직사각형에 넣으면 넓이는 168이고, 바깥의 두 모서리 삼각형을 합친 넓이 49를 빼도 119이다."
      },
      "en": {
        "prompt": "Points P=(x,y) and Q=(u,v) lie on the circle x²+y²=169, centered at the origin with radius 13. Suppose y>0, v>0, |x|=5, and |u|=12. Set A=(|x|,y), B=(|u|,v), C=(−|u|,v), and D=(−|x|,y). Find the area of quadrilateral ABCD.",
        "hint": "Use the circle equation and the absolute-value conditions to find y and v. Then split the quadrilateral into a middle rectangle and two right triangles.",
        "working": "1. Since P is on the circle and |x|=5, y²=169−25=14\n4. Because y>0, y=1\n2. For Q, v²=169−144=25, and v>0 gives v=5.\n\n2. The vertices are A=(5,12), B=(12,5), C=(−12,5), and D=(−5,12). The middle rectangle is 10 units wide and 7 units high, so its area is 70.\n\n3. On each side is a right triangle with legs 7 and 7. Together, the two triangles have the area of a 7-by-7 square, which is 49. Thus the quadrilateral's area is 70+49=119. Check: the quadrilateral fits in a 24-by-7 rectangle of area 168; removing the two outer corner triangles, whose combined area is 49, leaves 119."
      },
      "zh-Hans": {
        "prompt": "点P=(x,y)和Q=(u,v)都在圆x²+y²=169上，该圆以原点为圆心、半径为13。已知y>0、v>0、|x|=5、|u|=12。设A=(|x|,y)，B=(|u|,v)，C=(−|u|,v)，D=(−|x|,y)。求四边形ABCD的面积。",
        "hint": "先利用圆的方程和绝对值条件求出y、v，再把四边形分成中间的长方形和两侧的直角三角形。",
        "working": "1. P在圆上且|x|=5，所以y²=169−25=144。又因为y>0，得到y=12。对Q有v²=169−144=25；因为v>0，所以v=5。\n2. 四个顶点分别是A=(5,12)、B=(12,5)、C=(−12,5)、D=(−5,12)。中间的长方形宽10、高7，面积是70。\n3. 两侧各有一个直角三角形，两条直角边都是7。两个三角形的面积合起来等于边长为7的正方形面积，即49。因此四边形面积为70+49=119。检验：四边形可放入一个宽24、高7、面积为168的长方形；减去两个角上的三角形，它们的总面积是49，剩下119。"
      }
    }
  },
  {
    "number": 20,
    "answer": "1800",
    "tags": [
      "arrangements-with-restrictions",
      "bijection"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 7까지의 숫자가 적힌 서로 다른 카드 7장을 한 줄로 배열한다. 1번 카드와 2번 카드는 이웃하지 않고, 1번 카드가 2번 카드보다 앞에 오도록 배열하는 방법은 몇 가지인가?",
        "hint": "먼저 1번 카드와 2번 카드가 이웃하지 않는 배열을 모두 센 뒤, 두 카드의 이름을 서로 바꾸는 대응을 생각해 보자.",
        "working": "1. 제한 없이 배열하는 방법은 7!=5040가지이다. 1번과 2번이 이웃하면 두 카드를 한 묶음으로 보고 배열할 수 있고, 묶음 안의 순서도 두 가지이므로 2·6!=1440가지이다.\n\n2. 따라서 서로 이웃하지 않는 배열은 5040−1440=3600가지이다.\n\n3. 이 배열에서 카드 1과 2의 이름을 서로 바꾸면 이웃 여부는 그대로지만, 1이 앞서는 배열은 2가 앞서는 배열로 바뀐다. 이 대응은 서로 되돌릴 수 있고 짝을 이루는 배열에는 고정된 배열이 없으므로 두 경우의 수는 같다.\n\n4. 3600가지를 똑같이 나누면 원하는 배열은 1800가지이다. 확인: 1이 앞서는 1800가지와 2가 앞서는 1800가지를 합하면 허용된 배열 3600가지가 된다."
      },
      "en": {
        "prompt": "Seven distinct cards numbered 1 through 7 are arranged in a row. How many arrangements have cards 1 and 2 nonadjacent, with card 1 appearing before card 2?",
        "hint": "Count all arrangements in which 1 and 2 are nonadjacent, then consider the map that swaps the labels 1 and 2.",
        "working": "1. There are 7!=5040 total arrangements. If 1 and 2 are adjacent, treat them as a block; there are 6! ways to arrange the block and other cards, and two orders within the block, for 2·6!=1440 arrangements.\n\n2. So 5040−1440=3600 arrangements have 1 and 2 nonadjacent.\n\n3. Swapping the labels 1 and 2 preserves nonadjacency but changes which card appears first. This map is reversible and pairs every arrangement with 1 before 2 with one having 2 before 1; no arrangement is paired with itself.\n\n4. The two cases split the 3600 arrangements equally, so the requested count is 1800. Check: 1800 arrangements with 1 first plus 1800 with 2 first gives all 3600 allowed arrangements."
      },
      "zh-Hans": {
        "prompt": "将分别标有1到7的七张不同卡片排成一行。要求1号卡片和2号卡片不相邻，且1号卡片排在2号卡片之前。这样的排列有多少种？",
        "hint": "先计算1号和2号不相邻的全部排列，再考虑交换1号和2号标签所形成的对应关系。",
        "working": "1. 不加限制时共有7!=5040种排列。如果1号和2号相邻，把它们看作一个整体，与其他卡片一起排列有6!种；这个整体内部还有两种顺序，所以相邻的排列有2·6!=1440种。\n2. 因此，1号和2号不相邻的排列有5040−1440=3600种。\n3. 交换1号和2号的标签不会改变它们是否相邻，却会交换谁排在前面。这个对应可以反向操作，因此会把1号在前的排列与2号在前的排列两两配对，没有排列会与自身配对。\n4. 两种情况各占3600种排列的一半，所求为1800种。检验：1号在前的1800种与2号在前的1800种相加，正好是允许的3600种排列。"
      }
    }
  },
  {
    "number": 21,
    "answer": "12",
    "tags": [
      "equiangular-polygon",
      "equilateral-triangle",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "정육각형 ABCDEF의 한 변의 길이가 4입니다. 삼각형 ACE의 넓이를 구하세요.",
        "hint": "정육각형의 중심에서 꼭짓점까지의 거리와, 한 칸 건너 있는 두 꼭짓점 사이의 거리를 생각해 보세요.",
        "working": "1) 정육각형의 중심을 O라 하면 중심각은 각각 60°입니다. 중심과 이웃한 두 꼭짓점이 만드는 삼각형은 정삼각형이므로 OA=4입니다.\n2) A와 C 사이의 중심각은 120°입니다. O에서 AC에 내린 수선의 발을 M이라 하면, 이등변삼각형의 성질로 AM=MC이고 ∠OAM=30°입니다. 30°-60°-90° 삼각형에서 AM=2√3이므로 AC=4√3입니다.\n3) 같은 이유로 CE와 EA도 4√3이므로 삼각형 ACE는 정삼각형입니다. 넓이는 (√3/4)(4√3)²=12√3입니다.\n4) 확인: 세 변이 모두 4√3이고, 정삼각형 넓이 공식에 대입한 값은 12√3입니다. 따라서 넓이는 12√3이고, √3의 계수는 12이다."
      },
      "en": {
        "prompt": "A regular hexagon ABCDEF has side length 4. Find the coefficient of √3 in the area of triangle ACE.",
        "hint": "Consider the distance from the hexagon's center to a vertex, then the distance between vertices with one vertex between them.",
        "working": "1) Let O be the center. Each central angle is 60°. The triangle formed by O and two neighboring vertices is equilateral, so OA=4.\n2) The central angle ∠AOC is 120°. Drop a perpendicular from O to AC, meeting it at M. Since triangle AOC is isosceles, AM=MC and ∠OAM=30°. The 30°-60°-90° triangle gives AM=2√3, so AC=4√3.\n3) By the same reasoning, CE=EA=4√3, so triangle ACE is equilateral. Its area is (√3/4)(4√3)²=12√3.\n4) Check: all three sides are 4√3, and substituting that side length into the equilateral-triangle area formula gives 12√3. Therefore the area is 12√3, and the requested coefficient is 12."
      },
      "zh-Hans": {
        "prompt": "正六边形 ABCDEF 的边长为 4。求三角形 ACE 的面积。",
        "hint": "先想一想正六边形中心到顶点的距离，再求隔一个顶点的两个顶点之间的距离。",
        "working": "1) 设正六边形的中心为 O。每个圆心角都是 60°。中心 O 与两个相邻顶点组成的三角形是等边三角形，所以 OA=4。\n2) ∠AOC=120°。从 O 向 AC 作垂线，垂足为 M。因为三角形 AOC 是等腰三角形，所以 AM=MC，且∠OAM=30°。由 30°-60°-90° 三角形的边长关系，AM=2√3，因此 AC=4√3。\n3) 同理，CE=EA=4√3，所以三角形 ACE 是等边三角形。它的面积为 (√3/4)(4√3)²=12√3。\n4) 检查：三条边都为 4√3，代入等边三角形面积公式后得到 12√3。 因此面积为12√3，题目所求的√3系数是12。"
      }
    }
  },
  {
    "number": 22,
    "answer": "32",
    "tags": [
      "mean",
      "diophantine-equation",
      "factoring"
    ],
    "version": {
      "ko": {
        "prompt": "세 양의 정수의 산술평균은 19입니다. 그중 하나가 9이고, 나머지 두 수의 곱은 512입니다. 나머지 두 수 중 큰 수를 구하세요.",
        "hint": "평균으로 세 수의 합을 구한 뒤, 나머지 두 수의 합과 곱으로 정수 방정식을 세우세요.",
        "working": "1) 세 수의 평균이 19이므로 합은 3×19=57입니다. 한 수가 9이므로 나머지 두 수의 합은 48입니다.\n2) 나머지 두 수를 x와 y라 하면 x+y=48, xy=512입니다. y=48−x를 곱 조건에 넣으면 x(48−x)=512입니다.\n3) 정리하고 인수분해하면 x²−48x+512=0, 즉 (x−16)(x−32)=0입니다. 따라서 두 수는 16과 32이고 큰 수는 32입니다.\n4) 확인: 9+16+32=57이므로 평균은 19이고, 16×32=512입니다."
      },
      "en": {
        "prompt": "The arithmetic mean of three positive integers is 19. One integer is 9, and the product of the other two is 512. Find the larger of those two integers.",
        "hint": "Use the mean to find the sum of all three integers, then form an integer equation using the sum and product of the remaining two.",
        "working": "1) A mean of 19 gives a total sum of 3×19=57. After removing the integer 9, the other two sum to 48.\n2) Let the other integers be x and y. Then x+y=48 and xy=512. Substitute y=48−x into the product equation: x(48−x)=512.\n3) Rearranging and factoring gives x²−48x+512=0, or (x−16)(x−32)=0. The two integers are 16 and 32, so the larger is 32.\n4) Check: 9+16+32=57, giving mean 19, and 16×32=512."
      },
      "zh-Hans": {
        "prompt": "三个正整数的算术平均数是 19。其中一个数是 9，另外两个数的乘积是 512。求另外两个数中较大的数。",
        "hint": "先用平均数求出三个数的总和，再根据另外两个数的和与积列出整数方程。",
        "working": "1) 三个数的平均数是 19，所以它们的总和为 3×19=57。去掉其中的 9，另外两个数的和是 48。\n2) 设另外两个数为 x 和 y，则 x+y=48，xy=512。把 y=48−x 代入乘积条件，得到 x(48−x)=512。\n3) 整理并因式分解：x²−48x+512=0，即 (x−16)(x−32)=0。因此这两个数是 16 和 32，较大的数是 32。\n4) 检查：9+16+32=57，平均数确为 19；并且 16×32=512。"
      }
    }
  },
  {
    "number": 23,
    "answer": "9",
    "tags": [
      "random-walk",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "한 사람이 위치 0에서 출발해 정확히 6번 이동합니다. 한 번 이동할 때마다 오른쪽으로 한 칸(R) 또는 왼쪽으로 한 칸(L) 갑니다. 이동 중 위치가 음수가 되면 안 되고, 마지막 위치는 2여야 합니다. 가능한 이동 순서는 몇 가지인가요?",
        "hint": "오른쪽 이동과 왼쪽 이동의 횟수부터 정하고, 두 번의 왼쪽 이동 중 첫 번째가 몇 번째인지에 따라 나누어 세어 보세요.",
        "working": "1) 오른쪽 이동 횟수를 r, 왼쪽 이동 횟수를 l이라 하면 r+l=6이고 r−l=2입니다. 따라서 r=4, l=2입니다.\n2) 두 번의 왼쪽 이동 위치를 i<j라 하겠습니다. 첫 이동부터 왼쪽이면 위치가 음수가 되므로 i는 2 이상입니다. 첫 왼쪽 이동이 2번째이면 두 번째 왼쪽 이동은 4·5·6번째에 올 수 있어 3가지입니다.\n3) 첫 왼쪽 이동이 3·4·5번째인 경우, 두 번째 이동은 각각 4·5·6번째, 5·6번째, 6번째에 올 수 있습니다. 따라서 경우의 수는 3+3+2+1=9입니다.\n4) 확인: 모든 경우에 오른쪽 4번, 왼쪽 2번이므로 끝 위치는 2이고, 센 위치 쌍은 어느 순간에도 위치가 음수가 되지 않도록 합니다."
      },
      "en": {
        "prompt": "A walker starts at position 0 and makes exactly 6 unit steps, each either one unit right (R) or one unit left (L). The position must never be negative, and the final position must be 2. How many step sequences are possible?",
        "hint": "First determine how many steps go in each direction. Then split into cases according to when the first left step occurs.",
        "working": "1) Let r be the number of right steps and l the number of left steps. Then r+l=6 and r−l=2, so r=4 and l=2.\n2) Let the two left steps occur at positions i<j. The first step cannot be left, so i≥2. If the first left step is step 2, the second can be step 4, 5, or 6: 3 choices.\n3) If the first left step is step 3, 4, or 5, the second can be at steps 4, 5, or 6; steps 5 or 6; or step 6, respectively. The total is 3+3+2+1=9.\n4) Check: every counted sequence has four right steps and two left steps, so it ends at 2; the allowed pairs of left-step positions also keep every intermediate position nonnegative."
      },
      "zh-Hans": {
        "prompt": "一名行者从位置 0 出发，恰好走 6 步。每步向右走一格（R）或向左走一格（L）。行走过程中位置不能小于 0，最后必须到达位置 2。共有多少种可能的步序？",
        "hint": "先确定两个方向各走几步，再按第一次向左走发生在第几步分类计数。",
        "working": "1) 设向右走 r 步、向左走 l 步，则 r+l=6，r−l=2，所以 r=4、l=2。\n2) 设两次向左走分别发生在第 i 步和第 j 步，且 i<j。第一步不能向左，因此 i≥2。若第一次向左走在第 2 步，第二次可以在第 4、5 或 6 步，共 3 种。\n3) 若第一次向左走在第 3、4、5 步，第二次分别可以在第 4、5、6 步；第 5 或 6 步；第 6 步。因此总数是 3+3+2+1=9。\n4) 检查：每种计数结果都包含 4 次向右和 2 次向左，所以最终位置为 2；所列的向左步数位置也保证途中位置不小于 0。"
      }
    }
  },
  {
    "number": 24,
    "answer": "10",
    "tags": [
      "parallel-lines",
      "distance-formula",
      "rectangle"
    ],
    "version": {
      "ko": {
        "prompt": "직사각형 ABCD의 아랫변 AB는 A(-1, 2), B(5, 2)를 끝점으로 하고, 윗변 CD는 직선 y=10 위에 있습니다. 두 가로변은 평행한 직선 y=2와 y=10 위에 있습니다. 직사각형의 대각선 길이를 구하세요.",
        "hint": "평행한 두 직선 사이의 세로 거리와 아랫변의 길이를 구한 뒤, 대각선 양 끝점 사이의 거리를 계산하세요.",
        "working": "1) 아랫변의 길이는 5−(−1)=6입니다. 평행한 직선 y=2와 y=10 사이의 세로 거리는 10−2=8입니다.\n2) 직사각형이므로 대각선 AC의 양 끝점은 A(-1, 2), C(5, 10)입니다.\n3) 두 점 사이의 거리 공식으로 AC=√((5−(−1))²+(10−2)²)=√(6²+8²)=10입니다.\n4) 확인: 가로 6, 세로 8인 직사각형의 대각선은 거리 공식으로 10이므로 조건에 맞습니다."
      },
      "en": {
        "prompt": "In rectangle ABCD, the lower side AB has endpoints A(-1, 2) and B(5, 2), and the opposite side CD lies on the line y=10. The two horizontal sides lie on the parallel lines y=2 and y=10. Find the rectangle's diagonal length.",
        "hint": "Find the vertical distance between the parallel lines and the length of the lower side, then calculate the distance between opposite vertices.",
        "working": "1) The lower side has length 5−(−1)=6. The vertical distance between the parallel lines y=2 and y=10 is 10−2=8.\n2) Since ABCD is a rectangle, the endpoints of diagonal AC are A(-1, 2) and C(5, 10).\n3) By the distance formula, AC=√((5−(−1))²+(10−2)²)=√(6²+8²)=10.\n4) Check: a rectangle with side lengths 6 and 8 has diagonal 10 by the distance formula, as required."
      },
      "zh-Hans": {
        "prompt": "矩形 ABCD 的下边 AB 端点为 A(-1, 2) 和 B(5, 2)，对边 CD 位于直线 y=10 上。两条水平边分别位于平行直线 y=2 和 y=10 上。求矩形对角线的长度。",
        "hint": "先求两条平行直线之间的竖直距离和下边的长度，再计算两个相对顶点之间的距离。",
        "working": "1) 下边的长度是 5−(−1)=6。平行直线 y=2 与 y=10 之间的竖直距离是 10−2=8。\n2) 因为 ABCD 是矩形，对角线 AC 的端点是 A(-1, 2) 和 C(5, 10)。\n3) 根据两点间距离公式，AC=√((5−(−1))²+(10−2)²)=√(6²+8²)=10。\n4) 检查：边长为 6 和 8 的矩形按距离公式计算，对角线长为 10，符合条件。"
      }
    }
  },
  {
    "number": 25,
    "answer": "168",
    "tags": [
      "arrangements-with-restrictions",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "서로 다른 여섯 글자 A, B, C, D, E, F를 한 줄로 배열합니다. E는 양 끝에 올 수 없고, C는 D보다 앞에 와야 하며, A와 B는 이웃하면 안 됩니다. 조건을 모두 만족하는 배열은 몇 가지인가요?",
        "hint": "먼저 A와 B의 이웃 여부를 나누어 세고, 각 경우에서 E의 위치와 C, D의 순서를 반영하세요.",
        "working": "1) A와 B의 이웃 조건을 잠시 빼면, E는 가운데 네 자리 중 하나에 놓이고 나머지 다섯 글자는 5!가지로 배열됩니다. C와 D를 맞바꾸면 조건이 보존되므로 C가 D보다 앞서는 배열은 절반인 4×5!/2=240가지입니다.\n2) 이제 A와 B가 이웃하는 배열을 셉니다. AB를 한 묶음으로 보면 두 글자의 순서는 2가지이고, 묶음과 나머지 네 글자는 5!가지로 배열되어 총 2×5!=240가지입니다.\n3) 이 중 E가 양 끝에 있는 경우는 끝자리 2곳을 고르고, 나머지 네 묶음을 배열하고, AB의 순서를 정해 2×4!×2=96가지입니다. 따라서 E가 가운데에 있고 A와 B가 이웃하는 배열은 240−96=144가지입니다. C와 D를 맞바꾸어 절반을 취하면 72가지입니다.\n4) 확인: E가 가운데에 있고 C가 D보다 앞서는 전체 240가지에서, A와 B가 이웃하는 72가지를 빼면 168가지입니다."
      },
      "en": {
        "prompt": "Arrange the six distinct letters A, B, C, D, E, and F in a row. E cannot be at either end, C must come before D, and A and B cannot be adjacent. How many arrangements satisfy all three rules?",
        "hint": "First count arrangements with E interior and C before D, then subtract the cases where A and B are adjacent.",
        "working": "1) Temporarily ignore the A-B adjacency rule. E has 4 interior positions, and the other five letters can be arranged in 5! ways. Swapping C and D preserves the other condition, so half have C before D: 4×5!/2=240.\n2) Count the arrangements in this set where A and B are adjacent. Treat AB as one block: there are 2 orders inside the block and 5! arrangements of the block and the other four letters, giving 2×5!=240 total.\n3) Of these, E is at an end in 2×4!×2=96 arrangements: choose the end, arrange the remaining four units, and choose the AB order. Thus 240−96=144 have E interior. Swapping C and D halves this to 72 with C before D.\n4) Check: subtracting the 72 forbidden adjacent cases from the 240 arrangements with E interior and C before D leaves 240−72=168."
      },
      "zh-Hans": {
        "prompt": "将互不相同的六个字母 A、B、C、D、E、F 排成一行。E 不能在两端，C 必须排在 D 前面，且 A 和 B 不能相邻。满足全部条件的排列有多少种？",
        "hint": "先计算 E 在中间且 C 排在 D 前面的排列数，再减去 A、B 相邻的情况。",
        "working": "1) 先暂时不考虑 A、B 相邻的限制。E 有 4 个中间位置可选，其余五个字母有 5! 种排列。交换 C 和 D 不影响其他条件，因此 C 在 D 前面的排列占一半，共 4×5!/2=240 种。\n2) 计算这组排列中 A、B 相邻的情况。把 AB 看成一个整体，整体内部有 2 种次序；这个整体与另外四个字母共有 5! 种排列，所以总数为 2×5!=240。\n3) 其中 E 在两端的排列有 2×4!×2=96 种：先选一个端点，再排列剩下的四个单位，并确定 AB 的内部次序。因此 E 在中间的有 240−96=144 种。交换 C、D 后取一半，得到 C 在 D 前面的 72 种。\n4) 检查：从 E 在中间且 C 在 D 前面的 240 种排列中，减去 A、B 相邻的 72 种，得到 240−72=168 种。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'amc10' && Number(year) === 2021 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
