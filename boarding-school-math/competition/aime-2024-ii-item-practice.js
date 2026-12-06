// GFIELD-authored item-specific practice linked to 2024 AIME II questions.
// Three locale versions preserve the official solution method unless a better rigorous route is justified.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "inclusion-exclusion",
      "venn-diagram",
      "double-counting"
    ],
    "answer": "231",
    "version": {
      "ko": {
        "prompt": "GFIELD 창의 캠프에는 학생 420명이 참가했다. 모든 학생은 안전 교육을 이수했고, 코딩·디자인·로봇 활동은 각각 선택하여 이수했다. 코딩 이수자는 250명, 디자인 이수자는 210명, 로봇 활동 이수자는 180명이다. 안전 교육을 포함한 네 활동 중 정확히 두 활동을 이수한 학생은 172명이고, 정확히 세 활동을 이수한 학생은 141명이다. 안전 교육만 이수한 학생에게는 기념 토큰 1개를, 네 활동을 모두 이수한 학생에게는 기념 토큰 3개를 지급하고 나머지 학생에게는 지급하지 않는다. 지급할 기념 토큰은 모두 몇 개인가?",
        "hint": "활동별 이수자 수를 더한 값에서 학생 수 420을 빼 보자. 정확히 두 활동, 세 활동, 네 활동을 이수한 학생은 이 차이에 각각 얼마씩 기여하는가?",
        "working": "1. 네 활동의 이수자 수를 합하면 420+250+210+180=1060이다. 이것은 학생을 서로 다른 활동마다 한 번씩 센 총횟수이다.\n2. 모든 학생이 안전 교육을 이수했으므로, 각 학생을 우선 한 번씩 센 420을 빼면 추가로 센 횟수는 1060−420=640이다. 정확히 k개 활동을 이수한 학생은 이 차이에 k−1만큼 기여한다.\n3. 네 활동을 모두 이수한 학생 수를 x라 하면 172+2·141+3x=640이다. 따라서 3x=186이므로 x=62이다.\n4. 안전 교육만 이수한 학생은 420−172−141−62=45명이다. 따라서 지급할 토큰은 45·1+62·3=231개이다."
      },
      "en": {
        "prompt": "A GFIELD creativity camp has 420 students. Every student completes safety training and may also complete any of three optional activities: coding, design, and robotics. The numbers completing coding, design, and robotics are 250, 210, and 180, respectively. Counting safety training as one of the four activities, exactly 172 students complete two activities and exactly 141 students complete three activities. A student who completes only safety training receives 1 souvenir token, while a student who completes all four activities receives 3 tokens. No other students receive tokens. How many tokens are distributed?",
        "hint": "Add the four activity participation counts, then subtract 420. How much does a student completing two, three, or four activities contribute to this difference?",
        "working": "1. Adding the participation counts gives 420+250+210+180=1060. This counts each student once for every activity that student completes.\n2. Since everyone completes safety training, subtracting one count per student leaves 1060−420=640 excess counts. A student completing exactly k activities contributes k−1 excess counts.\n3. Let x be the number completing all four activities. Then 172+2·141+3x=640. Thus 3x=186 and x=62.\n4. The number completing only safety training is 420−172−141−62=45. The total number of tokens is therefore 45·1+62·3=231."
      },
      "zh-Hans": {
        "prompt": "GFIELD 创意营共有420名学生。每名学生都完成安全培训，并可自由选择完成编程、设计和机器人活动。完成编程、设计和机器人活动的人数分别为250、210和180。把安全培训也算作一项活动，恰好完成两项活动的学生有172名，恰好完成三项活动的学生有141名。只完成安全培训的学生各获1枚纪念代币，四项活动全部完成的学生各获3枚，其余学生不获代币。一共需要发放多少枚代币？",
        "hint": "先将四项活动的参加人数相加，再减去420。恰好完成两项、三项或四项活动的学生，分别为这个差贡献多少？",
        "working": "1. 四项活动的参加人数之和为420+250+210+180=1060。每名学生完成几项活动，就在这个总数中被计算几次。\n2. 所有人都完成安全培训，因此先将每名学生计算一次，再减去这420次，剩下1060−420=640次额外计数。恰好完成k项活动的学生贡献k−1次额外计数。\n3. 设四项活动全部完成的学生有x名，则172+2·141+3x=640。因此3x=186，得到x=62。\n4. 只完成安全培训的学生有420−172−141−62=45名。所以需要发放的代币总数为45·1+62·3=231枚。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "mode",
      "median-data",
      "casework"
    ],
    "answer": "306",
    "version": {
      "ko": {
        "prompt": "GFIELD의 데이터 퍼즐에서 양의 정수로 이루어진 유한한 목록을 만든다. 목록의 합은 34이고, 10이 유일한 최빈값이다. 즉, 10의 출현 횟수는 다른 어떤 수의 출현 횟수보다 많다. 또한 중앙값은 정수이지만 목록에는 등장하지 않는다. 원소 개수가 짝수일 때 중앙값은 크기순으로 정렬한 두 가운데 원소의 평균으로 정의한다. 가능한 목록들 중 모든 원소의 제곱의 합이 가질 수 있는 최댓값을 구하여라.",
        "hint": "원소 개수는 짝수여야 하고, 10은 두 번 또는 세 번 등장한다. 이 두 경우를 나누어 중앙값 조건을 만족하는 목록을 모두 찾은 뒤 제곱의 합을 비교하자.",
        "working": "1. 원소 개수가 홀수이면 중앙값 자체가 목록의 원소이므로, 원소 개수는 짝수이다. 10이 한 번만 등장하면 유일한 최빈값일 수 없고, 네 번 이상 등장하면 합이 34를 초과한다. 따라서 10의 출현 횟수는 2 또는 3이다.\n2. 10이 세 번 등장하면 나머지 원소의 합은 4이고 개수는 홀수이다. 양의 정수이므로 나머지 원소는 한 개 또는 세 개이다. 한 개이면 목록은 (4,10,10,10)이고 중앙값이 10이어서 탈락한다. 세 개이면 합이 4인 양의 정수 세 수는 순서를 제외하고 (1,1,2)뿐이다. 따라서 (1,1,2,10,10,10)은 유일한 최빈값이 10이고 중앙값이 6이므로 조건을 만족한다. 제곱의 합은 1+1+4+300=306이다.\n3. 10이 두 번 등장하면 나머지 원소는 모두 서로 다르고 10도 아니어야 한다. 그 합은 14이고 개수는 양의 짝수이다. 서로 다른 양의 정수 여섯 개의 합은 적어도 1+2+3+4+5+6=21이므로, 나머지 원소는 두 개 또는 네 개이다.\n4. 나머지가 두 개이면 가능한 쌍은 (1,13), (2,12), (3,11), (5,9), (6,8)이다. 처음 세 쌍은 중앙값이 10이고, (5,9)는 중앙값이 9.5이다. 따라서 (6,8,10,10)만 가능하며, 중앙값은 9이고 제곱의 합은 36+64+200=300이다.\n5. 나머지가 네 개이면 가능한 증가수열은 (1,2,3,8), (1,2,4,7), (1,2,5,6), (1,3,4,6), (2,3,4,5)이다. 이 목록은 완전하다. 첫 수가 3 이상이면 합이 적어도 18이고, 첫 수가 1이면 둘째 수는 2 또는 3이어야 하며, 첫 수가 2이면 최소인 (2,3,4,5)만 가능하기 때문이다. 두 개의 10을 덧붙인 목록의 중앙값은 차례로 5.5, 5.5, 5.5, 5, 4.5이다. 따라서 (1,3,4,6,10,10)만 가능하고, 제곱의 합은 1+9+16+36+200=262이다.\n6. 가능한 경우의 제곱의 합은 306, 300, 262이다. 따라서 최댓값은 306이다."
      },
      "en": {
        "prompt": "In a GFIELD data puzzle, a finite list of positive integers has sum 34 and unique mode 10: the number 10 occurs more often than any other value. Its median is an integer that does not occur in the list. For a list of even length, the median is the average of the two middle entries after sorting. What is the greatest possible sum of the squares of all entries?",
        "hint": "The list must have even length, and 10 must occur either twice or three times. Find every list satisfying the median condition in these two cases, then compare their sums of squares.",
        "working": "1. An odd-length list has its median among its entries, so the length is even. If 10 occurred only once, it could not be the unique mode; four or more copies would exceed the total sum 34. Thus 10 occurs twice or three times.\n2. If 10 occurs three times, the remaining entries have sum 4 and odd length. Since they are positive integers, there are either one or three of them. One gives (4,10,10,10), whose median 10 is present, so it fails. Three positive integers with sum 4 must be (1,1,2), up to order. Hence (1,1,2,10,10,10) is valid: its unique mode is 10 and its median is 6. Its sum of squares is 1+1+4+300=306.\n3. If 10 occurs twice, all remaining entries must be distinct and different from 10. They have sum 14 and positive even length. Six distinct positive integers have sum at least 1+2+3+4+5+6=21, so there are either two or four remaining entries.\n4. With two remaining entries, the possible pairs are (1,13), (2,12), (3,11), (5,9), and (6,8). The first three give median 10, while (5,9) gives median 9.5. Only (6,8,10,10) works; its median is 9 and its sum of squares is 36+64+200=300.\n5. With four remaining entries, the possible increasing quadruples are (1,2,3,8), (1,2,4,7), (1,2,5,6), (1,3,4,6), and (2,3,4,5). This enumeration is exhaustive: a first entry of at least 3 forces a sum of at least 18; a first entry of 1 forces the second to be 2 or 3; and a first entry of 2 permits only the minimum quadruple (2,3,4,5). After appending two copies of 10, the medians are respectively 5.5, 5.5, 5.5, 5, and 4.5. Only (1,3,4,6,10,10) works, giving sum of squares 1+9+16+36+200=262.\n6. The possible sums of squares are 306, 300, and 262. Their maximum is 306."
      },
      "zh-Hans": {
        "prompt": "在一道 GFIELD 数据谜题中，一个有限的正整数数列的总和为34，且10是唯一的众数，即10出现的次数比任何其他数都多。这个数列的中位数是整数，却没有在数列中出现。若数据个数为偶数，中位数定义为按大小排列后中间两个数的平均数。所有符合条件的数列中，各项平方和的最大值是多少？",
        "hint": "数据个数必须是偶数，而10只能出现两次或三次。分别找出满足中位数条件的所有数列，再比较平方和。",
        "working": "1. 若数据个数为奇数，中位数必定是其中一项，因此数据个数为偶数。若10只出现一次，它不可能是唯一的众数；若出现至少四次，总和就超过34。因此10出现两次或三次。\n2. 若10出现三次，其余各项之和为4，个数为奇数。由于各项都是正整数，其余数据只能有一个或三个。一个时得到(4,10,10,10)，中位数10已经出现，不符合条件。三个正整数之和为4，忽略次序后只能是(1,1,2)。所以(1,1,2,10,10,10)符合条件：唯一的众数是10，中位数是6。平方和为1+1+4+300=306。\n3. 若10出现两次，其余各项必须互不相同，也不能等于10。它们的和为14，个数为正偶数。六个不同正整数之和至少为1+2+3+4+5+6=21，所以其余数据只能有两个或四个。\n4. 若其余数据有两个，可能的数对为(1,13)、(2,12)、(3,11)、(5,9)、(6,8)。前三个数对得到的中位数都是10，(5,9)得到的中位数是9.5。只有(6,8,10,10)符合条件，中位数为9，平方和为36+64+200=300。\n5. 若其余数据有四个，按递增次序排列的可能结果为(1,2,3,8)、(1,2,4,7)、(1,2,5,6)、(1,3,4,6)、(2,3,4,5)。这些情况没有遗漏：若首项至少为3，总和至少为18；若首项为1，第二项只能为2或3；若首项为2，则只有最小组合(2,3,4,5)可行。加入两个10后，中位数依次为5.5、5.5、5.5、5、4.5。因此只有(1,3,4,6,10,10)符合条件，平方和为1+9+16+36+200=262。\n6. 所有可能的平方和为306、300和262，所以最大值是306。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "digits",
      "place-value",
      "stars-and-bars"
    ],
    "answer": "161",
    "version": {
      "ko": {
        "prompt": "GFIELD의 암호판에는 위아래 두 줄에 각각 네 개씩, 모두 여덟 개의 숫자 칸이 있다. 각 칸에는 0부터 7까지의 숫자 하나를 넣는다. 각 줄을 왼쪽부터 읽어 얻는 두 수의 합은 7777이다. 또한 각 세로열에서 위 숫자를 십의 자리, 아래 숫자를 일의 자리로 읽어 얻는 네 수의 합은 100이다. 줄과 세로열 모두 맨 앞의 0을 허용한다. 두 조건을 만족하도록 암호판을 채우는 방법은 몇 가지인가? 위치가 다른 채움은 서로 다른 방법으로 센다.",
        "hint": "각 숫자가 7 이하라는 사실을 이용하여 두 줄을 더할 때 올림이 없음을 증명하자. 그다음 윗줄 숫자의 합을 구하고, 각 숫자가 7 이하라는 제한을 반영하여 센다.",
        "working": "1. 오른쪽 끝 세로열의 두 숫자 합은 0 이상 14 이하이다. 합의 일의 자리가 7이려면 이 합은 7이어야 한다. 따라서 다음 자리로 올림이 없다. 같은 논리를 오른쪽에서 왼쪽으로 반복하면 각 세로열의 두 숫자 합은 모두 7이다.\n2. 윗줄 숫자를 a₁,a₂,a₃,a₄라 하고 S=a₁+a₂+a₃+a₄라 하자. 아랫줄의 대응 숫자는 7−a₁,7−a₂,7−a₃,7−a₄이므로 아랫줄 숫자의 합은 28−S이다.\n3. 네 세로열에서 만든 수의 합은 10S+(28−S)=28+9S이다. 이것이 100이므로 9S=72, 즉 S=8이다.\n4. 우선 상한을 무시하면 a₁+a₂+a₃+a₄=8의 음이 아닌 정수해는 별과 막대 방법으로 C(11,3)=165개이다. 합이 8이므로 어떤 숫자가 7을 초과하는 경우는 그 숫자가 8이고 나머지 셋이 모두 0인 경우뿐이다. 이 잘못된 해는 위치에 따라 네 개이다.\n5. 따라서 허용되는 윗줄은 165−4=161개이다. 각 윗줄마다 아랫줄이 유일하게 정해지고, 그렇게 정한 암호판은 두 조건을 모두 만족하므로 정답은 161이다."
      },
      "en": {
        "prompt": "A GFIELD code board has two rows of four digit cells each. Every cell contains a digit from 0 through 7. Reading each row from left to right gives two numbers whose sum is 7777. In each of the four columns, reading the upper digit as the tens digit and the lower digit as the units digit gives a number; these four numbers have sum 100. Leading zeroes are allowed in both rows and columns. How many fillings satisfy both conditions? Fillings that differ in any position are considered different.",
        "hint": "Use the digit bound of 7 to prove that adding the rows involves no carries. Then determine the sum of the upper digits and count possibilities, accounting for the upper bound on each digit.",
        "working": "1. The two digits in the rightmost column have sum between 0 and 14. To produce units digit 7, their sum must be 7, so there is no carry. Repeating this argument from right to left proves that the two digits in every column sum to 7.\n2. Let the upper digits be a₁,a₂,a₃,a₄, and put S=a₁+a₂+a₃+a₄. The corresponding lower digits are 7−a₁,7−a₂,7−a₃,7−a₄, whose sum is 28−S.\n3. The sum of the four column numbers is 10S+(28−S)=28+9S. Thus 28+9S=100, giving S=8.\n4. Ignoring the digit upper bound initially, stars and bars gives C(11,3)=165 nonnegative integer solutions to a₁+a₂+a₃+a₄=8. Since their sum is 8, a digit exceeds 7 only when it is 8 and the other three are 0. There are exactly four such invalid solutions, one for each position.\n5. Hence there are 165−4=161 allowed upper rows. Each determines exactly one lower row, and the resulting board satisfies both required sums. The answer is 161."
      },
      "zh-Hans": {
        "prompt": "一块 GFIELD 密码板有上下两行，每行各有四个数字格。每格填入0至7中的一个数字。从左至右读取每行所得的两个数之和为7777。再把每一列的上方数字作为十位数字、下方数字作为个位数字，所得的四个数之和为100。每行及每列都允许以0开头。符合这两个条件的填法有多少种？只要任一位置的数字不同，就视为不同填法。",
        "hint": "利用每个数字都不超过7，先证明两行相加时不会进位。然后求出上方四个数字的和，并在计数时处理每个数字不超过7的限制。",
        "working": "1. 最右一列的两个数字之和介于0与14之间。若所得数的个位数字是7，这两个数字之和只能是7，因此不会进位。从右至左重复同样的论证，可知每列上下两个数字之和都等于7。\n2. 设上方四个数字为a₁,a₂,a₃,a₄，且S=a₁+a₂+a₃+a₄。下方对应的数字就是7−a₁、7−a₂、7−a₃、7−a₄，因此下方四个数字之和为28−S。\n3. 四个按列组成的数之和为10S+(28−S)=28+9S。由28+9S=100，得S=8。\n4. 暂时不考虑数字的上限，利用隔板法，方程a₁+a₂+a₃+a₄=8的非负整数解共有C(11,3)=165组。由于总和为8，某个数字超过7的情况只能是该数字为8，其余三个为0。这样的无效解恰好有四组，分别对应四个位置。\n5. 因此允许的上方一行共有165−4=161种。每种上方一行都唯一确定下方一行，所得填法也满足两个总和条件，所以答案是161。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "logarithm",
      "system-of-equations"
    ],
    "answer": "65",
    "version": {
      "ko": {
        "prompt": "양의 실수 x,y,z가 다음 조건을 만족한다.\nlog₅(x/(yz))=1/3,\nlog₅(y/(xz))=3/4,\nlog₅(z/(xy))=2/5.\n|log₅(x²y³/z)|=m/n이고, m과 n이 서로소인 양의 정수일 때 m+n을 구하여라.",
        "hint": "a=log₅x, b=log₅y, c=log₅z로 놓아 연립일차방정식으로 바꾸자. 두 방정식씩 더하면 한 미지수를 바로 구할 수 있다.",
        "working": "1. a=log₅x, b=log₅y, c=log₅z로 놓는다. 로그의 곱셈·나눗셈 법칙에 따라 조건은 a−b−c=1/3, b−a−c=3/4, c−a−b=2/5가 된다.\n2. 둘째 식과 셋째 식을 더하면 −2a=3/4+2/5=23/20이므로 a=−23/40이다. 첫째 식과 셋째 식을 더하면 −2b=1/3+2/5=11/15이므로 b=−11/30이다. 첫째 식과 둘째 식을 더하면 −2c=1/3+3/4=13/12이므로 c=−13/24이다. 이 계산으로 각 미지수가 유일하게 결정되며, 대입하면 세 식을 모두 만족한다.\n3. 따라서 log₅(x²y³/z)=2a+3b−c=−23/20−11/10+13/24=(−138−132+65)/120=−41/24이다.\n4. 절댓값은 41/24이다. 유클리드 알고리즘에서 41=24+17, 24=17+7, 17=2·7+3, 7=2·3+1이므로 최대공약수는 1이다. 따라서 m=41, n=24이고 m+n=65이다."
      },
      "en": {
        "prompt": "Positive real numbers x,y,z satisfy\nlog₅(x/(yz))=1/3,\nlog₅(y/(xz))=3/4,\nlog₅(z/(xy))=2/5.\nWrite |log₅(x²y³/z)|=m/n, where m and n are relatively prime positive integers. Find m+n.",
        "hint": "Set a=log₅x, b=log₅y, and c=log₅z to obtain a linear system. Adding pairs of equations isolates one unknown at a time.",
        "working": "1. Set a=log₅x, b=log₅y, and c=log₅z. The logarithm product and quotient rules turn the conditions into a−b−c=1/3, b−a−c=3/4, and c−a−b=2/5.\n2. Adding the second and third equations gives −2a=3/4+2/5=23/20, so a=−23/40. Adding the first and third gives −2b=1/3+2/5=11/15, so b=−11/30. Adding the first and second gives −2c=1/3+3/4=13/12, so c=−13/24. These calculations determine all three unknowns uniquely, and substitution verifies all three equations.\n3. Consequently, log₅(x²y³/z)=2a+3b−c=−23/20−11/10+13/24=(−138−132+65)/120=−41/24.\n4. Its absolute value is 41/24. The Euclidean algorithm gives 41=24+17, 24=17+7, 17=2·7+3, and 7=2·3+1, so the greatest common divisor is 1. Thus m=41, n=24, and m+n=65."
      },
      "zh-Hans": {
        "prompt": "正实数x、y、z满足\nlog₅(x/(yz))=1/3，\nlog₅(y/(xz))=3/4，\nlog₅(z/(xy))=2/5。\n将|log₅(x²y³/z)|写成m/n，其中m和n是互质的正整数。求m+n。",
        "hint": "设a=log₅x、b=log₅y、c=log₅z，将条件化为一次方程组。每次把其中两个方程相加，就能单独求出一个未知数。",
        "working": "1. 设a=log₅x、b=log₅y、c=log₅z。根据对数的乘法和除法运算法则，条件化为a−b−c=1/3、b−a−c=3/4、c−a−b=2/5。\n2. 将第二、第三个方程相加，得−2a=3/4+2/5=23/20，所以a=−23/40。将第一、第三个方程相加，得−2b=1/3+2/5=11/15，所以b=−11/30。将第一、第二个方程相加，得−2c=1/3+3/4=13/12，所以c=−13/24。这些计算唯一确定了三个未知数，代入后也满足全部三个方程。\n3. 因此log₅(x²y³/z)=2a+3b−c=−23/20−11/10+13/24=(−138−132+65)/120=−41/24。\n4. 其绝对值为41/24。利用辗转相除法：41=24+17、24=17+7、17=2·7+3、7=2·3+1，可知最大公因数为1。因此m=41、n=24，得到m+n=65。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "similarity",
      "parallel-lines"
    ],
    "answer": "240",
    "version": {
      "ko": {
        "prompt": "GFIELD의 기하 디자인에서 삼각형 ABC의 변의 길이는 AB=90cm, BC=120cm, CA=180cm이다. 변 AB 위에는 A,P,Q,B의 순서로, 변 BC 위에는 B,R,S,C의 순서로, 변 CA 위에는 C,T,U,A의 순서로 점들을 잡는다. 볼록육각형 PQRSTU의 여섯 변의 길이는 모두 같고, QR∥CA, ST∥AB, UP∥BC이다. 이 육각형의 둘레를 cm 단위로 구하여라.",
        "hint": "공통 변의 길이를 s라 하자. 꼭짓점 A와 B에 생기는 작은 삼각형은 원래 삼각형과 닮음이다. AP, PQ, QB를 s로 나타내어 더하자.",
        "working": "1. 육각형의 공통 변의 길이를 s라 하자. UP∥BC이므로 대응각이 같아 삼각형 APU와 ABC는 닮음이다. 대응하는 변의 비는 PU/BC=s/120이므로 AP/AB=s/120, 즉 AP=90s/120이다.\n2. QR∥AC이므로 삼각형 BQR와 BAC도 대응각에 의해 닮음이다. 대응하는 변의 비는 QR/AC=s/180이므로 BQ/BA=s/180, 즉 BQ=90s/180이다.\n3. A,P,Q,B가 이 순서로 한 직선 위에 있으므로 AB=AP+PQ+QB이다. 따라서 90=90s/120+s+90s/180이다. 양변을 90으로 나누면 1=s(1/120+1/90+1/180)=s·(3+4+2)/360=s/40이다. 따라서 s=40cm이다.\n4. 육각형은 길이가 s인 변 여섯 개로 이루어져 있으므로 둘레는 6s=6·40=240cm이다."
      },
      "en": {
        "prompt": "In a GFIELD geometry design, triangle ABC has side lengths AB=90 cm, BC=120 cm, and CA=180 cm. Points lie in the orders A,P,Q,B on AB; B,R,S,C on BC; and C,T,U,A on CA. The convex hexagon PQRSTU has six equal side lengths, with QR parallel to CA, ST parallel to AB, and UP parallel to BC. Find the perimeter of the hexagon in centimetres.",
        "hint": "Let the common side length be s. The small triangles at A and B are similar to the original triangle. Express AP, PQ, and QB in terms of s, then add them.",
        "working": "1. Let the common hexagon side length be s. Since UP is parallel to BC, corresponding angles show that triangles APU and ABC are similar. Their corresponding side ratio is PU/BC=s/120, so AP/AB=s/120 and AP=90s/120.\n2. Since QR is parallel to AC, triangles BQR and BAC are also similar by corresponding angles. Their corresponding side ratio is QR/AC=s/180, so BQ/BA=s/180 and BQ=90s/180.\n3. Because A,P,Q,B lie in that order on a line, AB=AP+PQ+QB. Thus 90=90s/120+s+90s/180. Dividing by 90 gives 1=s(1/120+1/90+1/180)=s·(3+4+2)/360=s/40. Hence s=40 cm.\n4. The hexagon has six sides of length s, so its perimeter is 6s=6·40=240 cm."
      },
      "zh-Hans": {
        "prompt": "在一项 GFIELD 几何设计中，三角形ABC的边长为AB=90厘米、BC=120厘米、CA=180厘米。各点在边上的排列次序分别为：AB上的A、P、Q、B；BC上的B、R、S、C；CA上的C、T、U、A。凸六边形PQRSTU的六条边长度相等，且QR∥CA、ST∥AB、UP∥BC。求这个六边形的周长，单位为厘米。",
        "hint": "设六边形的边长为s。顶点A和B处的小三角形都与原三角形相似。用s表示AP、PQ和QB，再将它们相加。",
        "working": "1. 设六边形的边长为s。由于UP∥BC，对应角相等，所以三角形APU与ABC相似。对应边的比为PU/BC=s/120，因此AP/AB=s/120，即AP=90s/120。\n2. 由于QR∥AC，同理由对应角相等可知三角形BQR与BAC相似。对应边的比为QR/AC=s/180，因此BQ/BA=s/180，即BQ=90s/180。\n3. A、P、Q、B依次在同一直线上，所以AB=AP+PQ+QB。因此90=90s/120+s+90s/180。两边除以90，得到1=s(1/120+1/90+1/180)=s·(3+4+2)/360=s/40，所以s=40厘米。\n4. 六边形有六条长度为s的边，因此周长为6s=6·40=240厘米。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "subsets",
      "power-of-2",
      "number-base"
    ],
    "answer": "25",
    "version": {
      "ko": {
        "prompt": "GFIELD의 암호 실험에서 스위치 12개에 1부터 12까지 번호를 붙였다. 작동 상태는 켜진 스위치 번호들의 공집합이 아닌 부분집합으로 나타낸다. 집합 B⊆{1,2,…,12}를 정한 뒤, 켜진 스위치 중 가장 작은 번호가 B에 속하는 상태만 허용한다. 허용되는 상태가 정확히 1736개일 때, B의 모든 원소의 합을 구하여라.",
        "hint": "켜진 스위치 중 가장 작은 번호가 b라면, b보다 큰 번호의 스위치들은 각각 자유롭게 켜거나 끌 수 있다. 1736을 이진법의 자리값들의 합으로 나타내어 보자.",
        "working": "1. 가장 작은 켜진 번호를 b로 고정하자. 1부터 b−1까지의 스위치는 모두 꺼져 있고 b번은 켜져 있어야 한다. 나머지 12−b개는 자유롭게 선택하므로 이러한 상태는 2^(12−b)개이다.\n2. 서로 다른 최솟값을 갖는 상태들은 겹치지 않는다. 따라서 허용 상태의 수는 Σ_{b∈B}2^(12−b)=1736이다.\n3. 1736=1024+512+128+64+8=2^10+2^9+2^7+2^6+2^3이다. 각 거듭제곱은 한 번씩만 쓰인다.\n4. 서로 다른 2의 거듭제곱으로 나타내는 표현은 유일하다. 실제로 두 표현이 다르면, 차이가 나는 가장 큰 항 2^k는 그보다 작은 모든 항의 합 2^k−1보다 커서 상쇄될 수 없다. 따라서 12−b는 정확히 10, 9, 7, 6, 3이다.\n5. 그러므로 B={2,3,5,6,9}이고, 구하는 합은 2+3+5+6+9=25이다."
      },
      "en": {
        "prompt": "In a GFIELD coding experiment, 12 switches are labelled 1 through 12. An active configuration is represented by a nonempty subset of the labels, indicating the switches that are on. A set B⊆{1,2,…,12} is chosen, and a configuration is permitted exactly when its smallest on-switch label belongs to B. There are exactly 1736 permitted configurations. Find the sum of the elements of B.",
        "hint": "If the smallest on-switch label is b, every switch with a larger label can be chosen independently. Express 1736 as a sum of distinct binary place values.",
        "working": "1. Fix the smallest on-switch label b. Switches 1 through b−1 must be off, and switch b must be on. Each of the remaining 12−b switches is unrestricted, giving 2^(12−b) configurations.\n2. Configurations with different smallest labels are disjoint. Hence Σ_{b∈B}2^(12−b)=1736.\n3. The binary decomposition is 1736=1024+512+128+64+8=2^10+2^9+2^7+2^6+2^3.\n4. This decomposition into distinct powers of 2 is unique: if two such decompositions differed, their largest differing term 2^k would exceed the sum 2^k−1 of all smaller powers, so it could not be cancelled. Thus the values of 12−b are exactly 10, 9, 7, 6, and 3.\n5. Therefore B={2,3,5,6,9}, and the required sum is 2+3+5+6+9=25."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的编码实验中，12个开关分别标有1至12。一个运行状态用非空的编号子集表示，子集内的编号对应已开启的开关。选定集合 B⊆{1,2,…,12} 后，只有当已开启开关的最小编号属于 B 时，该状态才获准使用。若获准使用的状态恰有1736个，求 B 中所有元素的和。",
        "hint": "若已开启开关的最小编号为 b，则编号大于 b 的开关都可以独立选择开或关。尝试把1736写成不同的2的幂之和。",
        "working": "1. 固定最小的已开启编号为 b。编号1至 b−1的开关必须关闭，b号开关必须开启，其余12−b个开关可自由选择，因此共有2^(12−b)个状态。\n2. 最小编号不同的状态互不重叠，所以 Σ_{b∈B}2^(12−b)=1736。\n3. 将1736分解为二进制位值之和：1736=1024+512+128+64+8=2^10+2^9+2^7+2^6+2^3。\n4. 不同的2的幂之和的表示方式是唯一的。若有两种不同表示，最大的不同项2^k大于所有较小幂的总和2^k−1，因而不可能被抵消。因此12−b的值恰为10、9、7、6、3。\n5. 所以 B={2,3,5,6,9}，所求的和为2+3+5+6+9=25。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "modular-arithmetic",
      "digits",
      "optimization"
    ],
    "answer": "621",
    "version": {
      "ko": {
        "prompt": "GFIELD의 다섯 자리 인증번호 N은 다음 조건을 만족한다. 다섯 자리 중 어느 한 자리를 골라 그 숫자만 2로 바꾸면, 바꾼 뒤의 수는 항상 7의 배수이다. 다른 네 자리는 그대로 두며, 원래 숫자가 2인 자리를 고르면 수는 변하지 않는다. 조건을 만족하는 가장 큰 N을 N=1000Q+R, 0≤R<1000으로 나타낼 때, Q+R을 구하여라.",
        "hint": "다섯 번의 자리 교체로 얻는 수들을 모두 더하자. 원래의 각 숫자는 그 합에 네 번씩 등장한다. 먼저 N을 7로 나눈 나머지를 구한 뒤 각 자리의 가능한 숫자를 결정하자.",
        "working": "1. 다섯 교체 결과의 합은 4N+22222이다. 모두 7의 배수이고 22222≡4 (mod 7)이므로 4N+4≡0 (mod 7), 즉 N≡6 (mod 7)이다.\n2. 자릿값이 w이고 원래 숫자가 d인 자리를 바꾼 결과는 N+w(2−d)이다. 따라서 w(d−2)≡6 (mod 7)이어야 한다. 왼쪽부터 다섯 자릿값의 나머지는 각각 4, 6, 2, 3, 1이다.\n3. 이 합동식을 풀면 왼쪽부터 원래 숫자 d는 각각 0, 3, 5, 4, 1과 합동이다(mod 7). 첫 자리는 0일 수 없으므로 7이고, 나머지 가능한 숫자 집합은 차례로 {3}, {5}, {4}, {1,8}이다.\n4. 따라서 가능한 가장 큰 후보는 73548이다. 실제로 73548=7×10506+6이며, 이 숫자의 각 자리는 2단계의 합동식을 만족한다. 그러므로 어느 한 자리를 2로 바꾸어도 나머지는 6−6=0이 되어 조건을 만족한다. 모든 조건 충족 수가 3단계의 자리별 제한을 따르므로 이 후보가 최댓값이다.\n5. 73548=1000×73+548이므로 Q+R=73+548=621이다."
      },
      "en": {
        "prompt": "A five-digit GFIELD access code N has the following property: choosing any one of its five digit positions and replacing just that digit by 2 always produces a multiple of 7. The other four digits remain unchanged; choosing a digit already equal to 2 leaves the number unchanged. For the largest possible N, write N=1000Q+R with 0≤R<1000. Find Q+R.",
        "hint": "Add the five numbers obtained by replacement. Each original digit appears four times in that sum. First determine N modulo 7, then determine the possible digits in each position.",
        "working": "1. The sum of the five replacement numbers is 4N+22222. Each is divisible by 7, and 22222≡4 (mod 7). Thus 4N+4≡0 (mod 7), giving N≡6 (mod 7).\n2. If a position has place value w and original digit d, replacing it gives N+w(2−d). Hence w(d−2)≡6 (mod 7). From left to right, the five place values are congruent to 4, 6, 2, 3, and 1 modulo 7.\n3. Solving these congruences gives digit residues 0, 3, 5, 4, and 1, respectively, modulo 7. The leading digit cannot be 0, so it must be 7. The remaining digit possibilities are {3}, {5}, {4}, and {1,8}.\n4. The largest candidate is therefore 73548. Indeed, 73548=7×10506+6, and every digit satisfies the congruence in Step 2. Every replacement consequently has remainder 6−6=0. Thus this candidate works, and the necessary digit restrictions in Step 3 prove that no larger number works.\n5. Since 73548=1000×73+548, the answer is Q+R=73+548=621."
      },
      "zh-Hans": {
        "prompt": "一个五位数 GFIELD 门禁密码 N 满足以下条件：任选其中一个数位，只把该位数字改成2，所得的数总是7的倍数。其余四位数字保持不变；若所选数字原本就是2，则数值不变。取符合条件的最大 N，并写成 N=1000Q+R，其中0≤R<1000。求 Q+R。",
        "hint": "把五次替换所得的数相加。在这个总和中，每个原来的数字都出现四次。先求 N 除以7的余数，再确定各个数位可填的数字。",
        "working": "1. 五个替换结果的和为4N+22222。它们都是7的倍数，而22222≡4 (mod 7)，所以4N+4≡0 (mod 7)，即 N≡6 (mod 7)。\n2. 设某个数位的位值为 w，原来的数字为 d。替换后得到 N+w(2−d)，故必须满足 w(d−2)≡6 (mod 7)。从左至右，五个位值模7分别为4、6、2、3、1。\n3. 解这些同余式，得到从左至右的数字分别与0、3、5、4、1模7同余。首位不能为0，因此只能是7；其余各位的可选数字依次为{3}、{5}、{4}、{1,8}。\n4. 因而最大的候选数是73548。验证：73548=7×10506+6，且每一位都满足第2步的同余式，所以每次替换后的余数都是6−6=0。此数确实符合条件；而所有符合条件的数都受第3步的数位限制，因此它就是最大值。\n5. 由73548=1000×73+548，得 Q+R=73+548=621。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "3d-geometry",
      "tangent-circles",
      "similarity"
    ],
    "answer": "170",
    "version": {
      "ko": {
        "prompt": "GFIELD가 설계한 고리 모양 입체 T는 반지름이 2인 원판을, 원판과 같은 평면에 있고 원판의 중심에서 거리가 5인 직선 ℓ 둘레로 회전시켜 얻는다. 반지름이 9인 구의 중심을 ℓ 위에서 움직여 두 가지 배치를 만든다. 첫 번째에서는 T 전체가 구 내부에 들어가면서 구면과 한 원을 따라 접한다. 두 번째에서는 T와 구의 내부가 서로 겹치지 않으면서 두 표면이 한 원을 따라 접한다. 이 두 접촉 원이 각각 둘러싸는 평면 원판의 넓이 중 큰 것을 작은 것으로 나눈 값이 기약분수 m/n이다. m+n을 구하여라.",
        "hint": "회전축을 포함하는 평면으로 자르면 반지름 9인 원과 반지름 2인 관의 단면 원을 볼 수 있다. 두 원의 중심 거리를 구한 뒤, 접점과 두 중심의 일직선 관계를 이용하자.",
        "working": "1. ℓ을 포함하는 단면에서 구의 중심을 O, 축 한쪽에 있는 관 단면 원의 중심을 C라 하자. C에서 ℓ까지의 거리는 5이다. 구면과 고리 표면의 접촉은 이 단면에서 반지름 9와 2인 두 원의 접촉으로 나타난다.\n2. 고리 전체가 구에 들어가는 배치에서는 OC+2=9이므로 OC=7이다. 내부가 겹치지 않는 배치에서는 OC−2=9이므로 OC=11이다. 실제로 OC²=5²+h²로 축 방향 거리 h를 정할 수 있으며, 7과 11은 모두 5보다 크므로 두 배치가 가능하다.\n3. 단면의 접점을 P라 하자. 두 원이 접하므로 O, C, P는 일직선이고 OP=9이다. 첫 배치에서는 P가 C 너머에 있고, 두 번째에서는 P가 O와 C 사이에 있다. 어느 경우든 O를 중심으로 한 닮음에 의해 P에서 축까지의 거리는 C에서 축까지의 거리의 9/OC배이다.\n4. P를 축 둘레로 회전시키면 접촉 원이 생긴다. 따라서 두 접촉 원의 반지름은 45/7과 45/11이다. 회전 대칭에 의해 단면에서의 접촉이 전체 접촉 원을 이루며, 각 단면에서 접점이 하나씩이므로 추가 접촉 원은 없다.\n5. 평면 원판의 넓이는 반지름의 제곱에 비례하므로 큰 넓이와 작은 넓이의 비는 ((45/7)/(45/11))²=121/49이다. 이는 기약분수이므로 m+n=121+49=170이다."
      },
      "en": {
        "prompt": "A GFIELD solid ring T is formed by revolving a closed disk of radius 2 about a line ℓ in the disk's plane, with the disk's centre at distance 5 from ℓ. A ball of radius 9 has its centre on ℓ. Consider two placements: in the first, all of T is contained in the ball and their surfaces touch along a circle; in the second, their interiors are disjoint and their surfaces touch along a circle. Each contact circle bounds a planar disk. The larger of these two disk areas divided by the smaller is m/n in lowest terms. Find m+n.",
        "hint": "Take a cross-section through the axis. The sphere gives a circle of radius 9, and a tube cross-section gives a circle of radius 2. Find their centre distances, then use the collinearity of the centres and the tangency point.",
        "working": "1. In a plane through ℓ, let O be the ball's centre and C the centre of the tube cross-section on one side of the axis. The distance from C to ℓ is 5. Surface contact corresponds to tangency between circles of radii 9 and 2 in this cross-section.\n2. For containment, OC+2=9, so OC=7. For disjoint interiors, OC−2=9, so OC=11. Both placements exist: writing h for the axial separation gives OC²=5²+h², which has a real solution for each of these distances.\n3. Let P be the cross-sectional tangency point. Tangent circles have collinear centres and tangency point, with OP=9. In the contained case P lies beyond C; in the exterior case P lies between O and C. In both cases, dilation about O shows that P's distance from the axis is 9/OC times C's distance from the axis.\n4. Rotating P about the axis produces the contact circle. Thus the two contact-circle radii are 45/7 and 45/11. Rotational symmetry gives the entire contact circle, and the unique tangency point on each side of an axial cross-section gives no additional contact circle.\n5. Disk areas are proportional to squared radii. Their larger-to-smaller ratio is ((45/7)/(45/11))²=121/49. This fraction is in lowest terms, so m+n=121+49=170."
      },
      "zh-Hans": {
        "prompt": "GFIELD 设计了一个实心圆环 T：将半径为2的闭圆盘绕同一平面内的直线 ℓ 旋转一周，圆盘中心到 ℓ 的距离为5。一个半径为9的球体，其球心位于 ℓ 上。考虑两种摆放方式：第一种，T 完全位于球体内，两者的表面沿一个圆相切；第二种，两者的内部互不重叠，表面沿一个圆相切。这两个相切圆各自围成一个平面圆盘，较大圆盘面积与较小圆盘面积的比为最简分数 m/n。求 m+n。",
        "hint": "用包含旋转轴的平面作截面，可见半径为9的圆和半径为2的管截面圆。先求两圆的圆心距，再利用两圆心与切点共线的关系。",
        "working": "1. 在包含 ℓ 的截面内，设球心为 O，轴一侧的管截面圆圆心为 C。C 到 ℓ 的距离为5。两个表面相切，对应于截面中半径分别为9和2的两圆相切。\n2. 完全包含的情形满足 OC+2=9，故 OC=7。内部互不重叠的情形满足 OC−2=9，故 OC=11。若沿轴方向的距离为 h，则 OC²=5²+h²；7和11都大于5，所以两种摆放方式均可实现。\n3. 设截面内的切点为 P。两圆相切时，O、C、P 共线，且 OP=9。内切时 P 在 C 的外侧，外切时 P 在 O 与 C 之间。两种情形下，以 O 为中心作位似，可知 P 到轴的距离均为 C 到轴的距离的9/OC倍。\n4. P 绕轴旋转形成相切圆，所以两个相切圆的半径分别为45/7和45/11。旋转对称性保证整个圆均为接触点；而轴截面每侧只有一个切点，因此不会出现额外的相切圆。\n5. 圆盘面积与半径的平方成正比，故较大面积与较小面积的比为((45/7)/(45/11))²=121/49。此分数已是最简分数，因此 m+n=121+49=170。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "arrangements-with-restrictions",
      "extremal-argument",
      "multiplication-principle"
    ],
    "answer": "471",
    "version": {
      "ko": {
        "prompt": "GFIELD의 3행 4열 보드에 빨강, 파랑, 초록 칩을 놓는다. 각 색의 칩은 충분히 많고, 한 칸에는 칩을 최대 하나 놓을 수 있다. 각 행에 놓인 모든 칩은 같은 색이어야 하며, 각 열에 놓인 모든 칩도 같은 색이어야 한다. 현재 칩을 옮기거나 빼지 않고서는 어느 빈칸에도 어떤 색의 칩도 더 놓을 수 없는 배치를 '포화 배치'라고 한다. 포화 배치는 몇 개인가? 행과 열은 위치로 구별하며, 보드를 회전하거나 뒤집어 얻는 배치도 칸별 상태가 다르면 다른 배치로 센다.",
        "hint": "포화 배치에는 빈 행이나 빈 열이 있을 수 있는가? 각 행과 열에 그 안의 칩 색을 붙이면, 어느 교차 칸이 반드시 채워지는지 알 수 있다. 실제로 쓰인 색의 수에 따라 나누어 세자.",
        "working": "1. 포화 배치에는 빈 행이 없다. 빈 행이 있으면 아무 열을 골라 그 열의 색으로 칩을 넣을 수 있고, 그 열도 비어 있으면 아무 색이나 넣을 수 있기 때문이다. 같은 논리로 빈 열도 없다. 따라서 모든 행과 열에는 유일한 색 표지가 있다.\n2. 행과 열의 색이 다르면 그 교차 칸은 비어 있어야 한다. 색이 같으면 포화 조건 때문에 반드시 그 색의 칩이 놓여 있어야 한다. 또한 어떤 행에 쓰인 색은 그 행의 칩이 놓인 열에도 쓰이므로, 행 표지에 등장하는 색의 집합과 열 표지에 등장하는 색의 집합은 같다.\n3. 역으로, 행과 열의 표지에 같은 색 집합이 등장하면, 표지가 같은 교차 칸만 채워 유일한 포화 배치를 얻는다. 모든 행과 열에는 칩이 생기고, 남은 빈칸은 서로 다른 색의 행과 열이 만나는 곳이므로 어떤 칩도 추가할 수 없다. 따라서 이 표지 세기가 배치 세기와 정확히 일치한다.\n4. 한 색만 쓰면 3가지이다. 두 색을 쓰면 색 선택이 3가지, 3행에서 두 색을 모두 쓰는 표지는 2^3−2=6가지, 4열에서는 2^4−2=14가지이므로 3×6×14=252가지이다.\n5. 세 색을 모두 쓰면 3행 표지는 3!=6가지이다. 4열 표지는 포함배제에 의해 3^4−3×2^4+3×1^4=36가지이다. 따라서 이 경우는 6×36=216가지이고, 전체는 3+252+216=471가지이다."
      },
      "en": {
        "prompt": "GFIELD has a board with 3 rows and 4 columns and an unlimited supply of red, blue, and green chips. Each cell may contain at most one chip. All chips in any one row must have the same colour, and all chips in any one column must have the same colour. A placement is called saturated if no chip of any colour can be added to any empty cell without moving or removing existing chips or violating these rules. How many saturated placements are there? Rows and columns are distinguished by position; rotations and reflections are counted separately whenever their cell contents differ.",
        "hint": "Can a saturated placement have an empty row or column? Label each row and column by its chip colour, and determine which intersections must be occupied. Count according to the number of colours actually used.",
        "working": "1. No row can be empty in a saturated placement. If one were empty, choose any column and add a chip matching that column's colour; if the column is also empty, use any colour. Similarly, no column is empty. Every row and column therefore has a unique colour label.\n2. An intersection of differently labelled lines must be empty. An intersection of equally labelled lines must be occupied, since otherwise a matching chip could be added. Also, any colour labelling a row occurs on a chip in some column, and conversely. Thus the sets of colours used by row labels and column labels are equal.\n3. Conversely, choose row and column labels using exactly the same colour set, and fill precisely the equally labelled intersections. Every row and column is nonempty, and each remaining empty cell joins differently coloured lines, so no chip can be added. This gives a bijection between such label choices and saturated placements.\n4. Using one colour gives 3 placements. Using two colours gives 3 choices of colour pair, 2^3−2=6 row labellings using both colours, and 2^4−2=14 column labellings using both. This contributes 3×6×14=252.\n5. Using all three colours gives 3!=6 row labellings. Inclusion–exclusion gives 3^4−3×2^4+3×1^4=36 column labellings using all three colours. This contributes 216, so the total is 3+252+216=471."
      },
      "zh-Hans": {
        "prompt": "GFIELD 有一块3行4列的方格板，以及数量充足的红、蓝、绿三色棋子。每格最多放一枚棋子。每一行内的所有棋子必须同色，每一列内的所有棋子也必须同色。如果在不移动或移走现有棋子的情况下，无法在任何空格加入任何颜色的棋子而仍满足规则，就称该摆法为“饱和摆法”。共有多少种饱和摆法？各行、各列按位置区分；旋转或翻转后，只要各格的状态不同，就算不同摆法。",
        "hint": "饱和摆法中能否出现空行或空列？用棋子的颜色标记每行和每列，再判断哪些交叉格必须放棋子。按实际使用的颜色数分类计算。",
        "working": "1. 饱和摆法中不能有空行。若有空行，可任选一列，在交叉格放入与该列同色的棋子；若该列也为空，则任何颜色都可放。同理，也不能有空列。因此，每行、每列都有唯一的颜色标记。\n2. 行、列标记不同的交叉格必须为空；标记相同的交叉格必须放入该色棋子，否则还能添加棋子。某种颜色若出现在行标记中，该行的一枚棋子就使它也出现在列标记中，反之亦然。因此行标记和列标记使用的颜色集合相同。\n3. 反过来，若行、列标记使用相同的颜色集合，只填满标记相同的交叉格，就得到唯一的饱和摆法。每行、每列都非空，而剩下的空格对应不同颜色的行和列，无法加入任何棋子。因此这种标记方法与饱和摆法一一对应。\n4. 只用一种颜色时，共有3种。使用两种颜色时，有3种颜色组合；3行都用到这两色的标记方法有2^3−2=6种，4列则有2^4−2=14种，所以共有3×6×14=252种。\n5. 三种颜色全部使用时，3行的标记方法有3!=6种。由容斥原理，4列全部用到三色的方法有3^4−3×2^4+3×1^4=36种，因此共有6×36=216种。总数为3+252+216=471。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "incircle-incenter-and-inradius",
      "circumcircle-circumcenter-and-circumradius",
      "trigonometry"
    ],
    "answer": "456",
    "version": {
      "ko": {
        "prompt": "GFIELD의 삼각형 설계 문제에서 삼각형 ABC의 외심은 O, 내심은 I이다. 외접원의 반지름은 10, 내접원의 반지름은 3이며, BI⊥OI이다. AB²+BC²의 값을 구하여라.",
        "hint": "직각삼각형 BIO와 오일러의 관계 OI²=R²−2Rr를 함께 사용하자. B에서 내접원에 그은 접선의 길이는 s−AC이며, 이는 3cot(B/2)와 같다. 여기서 s는 반둘레이다.",
        "working": "1. 오일러의 내심·외심 관계를 쓰면 OI²=10²−2×10×3=40이다. BI⊥OI이고 OB=10이므로 피타고라스 정리에 의해 BI²=OB²−OI²=60이다.\n2. θ=∠ABC/2라 하자. I에서 AB에 내린 수선의 길이는 3이고 BI는 각의 이등분선이므로 sin θ=3/√60이다. 따라서 sin²θ=3/20, cos²θ=17/20이다. 반각의 사인과 코사인은 양수이므로 sin B=2sin θ cos θ=√51/10이고 cos B=1−2sin²θ=7/10이다. 사인 법칙에 따라 b=AC=2×10×sin B=2√51이다.\n3. x=AB, y=BC, s=(x+y+b)/2라 하자. 같은 점에서 내접원에 그은 두 접선의 길이는 같으므로 B에서의 접선 길이는 (x+y−b)/2=s−b이다. 접점에서 생기는 직각삼각형에서 이 길이는 3cot θ=3√(17/3)=√51이다. 따라서 s=b+√51=3√51이다.\n4. 삼각형의 넓이 Δ는 내심에서 세 변으로 나눈 세 삼각형의 넓이 합이므로 Δ=3s=9√51이다. 한편 Δ=(1/2)xy sin B이다. 따라서 xy=2×9√51/(√51/10)=180이다.\n5. 각 B에 대한 코사인 법칙으로 b²=x²+y²−2xy cos B이다. 그러므로 AB²+BC²=x²+y²=(2√51)²+2×180×(7/10)=204+252=456이다."
      },
      "en": {
        "prompt": "In a GFIELD triangle-design problem, triangle ABC has circumcentre O and incentre I. Its circumradius is 10, its inradius is 3, and BI⊥OI. Find AB²+BC².",
        "hint": "Combine the right triangle BIO with Euler's identity OI²=R²−2Rr. If s is the semiperimeter, the tangent length from B to the incircle is s−AC=3cot(B/2).",
        "working": "1. Euler's incenter–circumcenter identity gives OI²=10²−2×10×3=40. Since BI⊥OI and OB=10, the Pythagorean theorem gives BI²=OB²−OI²=60.\n2. Put θ=∠ABC/2. The perpendicular distance from I to AB is 3, and BI bisects angle B, so sin θ=3/√60. Hence sin²θ=3/20 and cos²θ=17/20. Both half-angle functions are positive, giving sin B=2sin θ cos θ=√51/10 and cos B=1−2sin²θ=7/10. By the extended sine rule, b=AC=2×10×sin B=2√51.\n3. Write x=AB, y=BC, and s=(x+y+b)/2. Equal tangent lengths from each vertex imply that the tangent length from B to the incircle is (x+y−b)/2=s−b. The right triangle at the tangency point also gives this length as 3cot θ=3√(17/3)=√51. Thus s=b+√51=3√51.\n4. Joining I to the vertices divides the triangle into three triangles of altitude 3, so its area is Δ=3s=9√51. Also Δ=(1/2)xy sin B. Therefore xy=2×9√51/(√51/10)=180.\n5. The cosine rule at B gives b²=x²+y²−2xy cos B. Consequently AB²+BC²=(2√51)²+2×180×(7/10)=204+252=456."
      },
      "zh-Hans": {
        "prompt": "在 GFIELD 的三角形设计题中，三角形 ABC 的外心为 O，内心为 I。外接圆半径为10，内切圆半径为3，且 BI⊥OI。求 AB²+BC²。",
        "hint": "结合直角三角形 BIO 与欧拉公式 OI²=R²−2Rr。若半周长为 s，则从 B 到内切圆的切线段长为 s−AC，也等于3cot(B/2)。",
        "working": "1. 由内心与外心的欧拉公式，OI²=10²−2×10×3=40。由于 BI⊥OI 且 OB=10，勾股定理给出 BI²=OB²−OI²=60。\n2. 设 θ=∠ABC/2。I 到 AB 的垂直距离为3，且 BI 平分角 B，所以 sin θ=3/√60。因此 sin²θ=3/20，cos²θ=17/20。半角的正弦、余弦均为正，故 sin B=2sin θ cos θ=√51/10，cos B=1−2sin²θ=7/10。由扩展正弦定理，b=AC=2×10×sin B=2√51。\n3. 设 x=AB，y=BC，s=(x+y+b)/2。从同一点引向圆的两条切线段等长，因此从 B 到内切圆的切线段长为(x+y−b)/2=s−b。利用切点处的直角三角形，此长度也等于3cot θ=3√(17/3)=√51。所以 s=b+√51=3√51。\n4. 连接 I 与三个顶点，得到的三个小三角形的高均为3，因此原三角形面积 Δ=3s=9√51。另一方面，Δ=(1/2)xy sin B，所以 xy=2×9√51/(√51/10)=180。\n5. 对角 B 使用余弦定理，得 b²=x²+y²−2xy cos B。因此 AB²+BC²=(2√51)²+2×180×(7/10)=204+252=456。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "diophantine-equation",
      "factoring",
      "symmetry-algebra"
    ],
    "answer": "289",
    "version": {
      "ko": {
        "prompt": "GFIELD가 설계한 세 저장소에 각각 정수 a, b, c개의 토큰을 넣는다. 각 저장소에는 적어도 12개의 토큰이 있고, 전체 토큰은 180개이다. 두 저장소 사이의 상호작용 점수를 ab(a+b)로 정의하며, 세 쌍의 점수 합이 1,296,000이다. 가능한 순서쌍이 아닌 순서 있는 세 수 (a,b,c)의 개수를 구하여라.",
        "hint": "q=ab+bc+ca, p=abc로 놓고 상호작용 점수 합을 나타내어라. 그런 다음 (60−a)(60−b)(60−c)를 전개해 보아라.",
        "working": "1. q=ab+bc+ca, p=abc로 놓는다. (a+b+c)q를 전개하면 주어진 세 쌍의 점수 합에 3abc가 더해진다. 따라서 180q−3p=1,296,000이고, 60q−p=432,000이다.\n2. 곱을 전개하면 (60−a)(60−b)(60−c)=60³−60²(a+b+c)+60q−p이다. 우변은 216,000−648,000+432,000=0이므로 적어도 하나의 수는 60이다.\n3. 역으로 a+b+c=180인 세 수 중 하나가 60이면 위의 곱은 0이다. 같은 전개를 거꾸로 적용하면 60q−p=432,000이고, 주어진 점수 조건도 성립한다. 따라서 정확히 한 수 이상이 60인 경우를 세면 된다.\n4. a=60이면 b+c=120이다. b,c≥12이므로 b는 12부터 108까지의 정수 97개 중 하나이고, 각 b에 대해 c는 유일하다. b=60 또는 c=60인 경우도 각각 97개이다.\n5. 두 좌표가 모두 60이면 나머지 좌표도 60이다. 따라서 세 사건의 각 두 사건 교집합과 세 사건 교집합은 모두 {(60,60,60)}이다. 포함배제 원리에 따라 개수는 3·97−3·1+1=289이다."
      },
      "en": {
        "prompt": "In a GFIELD-designed storage system, three labelled bins contain integers a, b, and c tokens. Each bin contains at least 12 tokens, and there are 180 tokens altogether. The interaction score of two bins containing a and b tokens is ab(a+b). The sum of the interaction scores over the three pairs of bins is 1,296,000. How many ordered triples (a,b,c) are possible?",
        "hint": "Set q=ab+bc+ca and p=abc, and express the total interaction score using q and p. Then expand (60−a)(60−b)(60−c).",
        "working": "1. Set q=ab+bc+ca and p=abc. Expanding (a+b+c)q gives the total interaction score plus 3abc. Hence 180q−3p=1,296,000, so 60q−p=432,000.\n2. Expand the product: (60−a)(60−b)(60−c)=60³−60²(a+b+c)+60q−p. Its value is 216,000−648,000+432,000=0. Thus at least one coordinate equals 60.\n3. Conversely, if a+b+c=180 and one coordinate equals 60, the product is zero. Reversing the expansion yields 60q−p=432,000 and therefore the required interaction score. We must count exactly the triples with at least one coordinate equal to 60.\n4. If a=60, then b+c=120. The restrictions b,c≥12 allow b to be any integer from 12 through 108, giving 97 triples. The events b=60 and c=60 also each contain 97 triples.\n5. If two coordinates equal 60, the third must also equal 60. Each pairwise intersection, and the triple intersection, therefore consists only of (60,60,60). Inclusion–exclusion gives 3·97−3·1+1=289."
      },
      "zh-Hans": {
        "prompt": "在GFIELD设计的储存系统中，三个有编号的箱子分别装有整数 a、b、c 枚代币。每箱至少有12枚，三箱共有180枚。若两个箱子分别有 a 和 b 枚代币，它们的互动分数定义为 ab(a+b)。三对箱子的互动分数总和为1,296,000。求符合条件的有序三元组 (a,b,c) 的个数。",
        "hint": "设 q=ab+bc+ca，p=abc，用它们表示互动分数总和，再展开 (60−a)(60−b)(60−c)。",
        "working": "1. 设 q=ab+bc+ca，p=abc。展开 (a+b+c)q，所得结果等于互动分数总和加上3abc。因此180q−3p=1,296,000，即60q−p=432,000。\n2. 展开可得 (60−a)(60−b)(60−c)=60³−60²(a+b+c)+60q−p=216,000−648,000+432,000=0。因此至少一个数等于60。\n3. 反过来，若 a+b+c=180，且其中一个数为60，则上述乘积为0。利用同一个展开式可得60q−p=432,000，从而满足所需的分数条件。因此，只须计算至少一个数为60的三元组。\n4. 当 a=60 时，b+c=120。由于 b,c≥12，b 可以取12至108的任一整数，共97种，每种都唯一确定 c。同理，b=60 和 c=60 这两个事件也各有97种。\n5. 任意两个数为60时，第三个数也必须为60。因此，每个两事件交集以及三事件交集都只有 (60,60,60)。由容斥原理，所求个数为3·97−3·1+1=289。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "calculus",
      "trigonometry",
      "optimization"
    ],
    "answer": "218",
    "version": {
      "ko": {
        "prompt": "GFIELD 기하 실험에서 길이가 5인 선분의 한 끝점은 양의 x축 위에, 다른 끝점은 양의 y축 위에 놓인다. 가능한 모든 선분의 집합을 F라 하자. A=(3,0), B=(0,4)일 때, 선분 AB의 내부에는 F의 다른 어떤 선분에도 속하지 않는 점 C가 정확히 하나 있다. O=(0,0)이고 OC²=p/q가 기약분수일 때 p+q를 구하여라.",
        "hint": "F의 선분을 양의 절편 5cosθ, 5sinθ로 나타내어라. C=(x,y)에 대하여 f(θ)=x/(5cosθ)+y/(5sinθ)를 생각하면, 다른 선분과의 만남 여부는 f(θ)=1의 해와 연결된다.",
        "working": "1. 0<θ<π/2에 대하여 F의 선분 끝점은 (5cosθ,0), (0,5sinθ)이다. x,y>0인 점이 이 선분 위에 있을 필요충분조건은 f(θ)=x/(5cosθ)+y/(5sinθ)=1이다. AB에 해당하는 각을 θ₀라 하면 cosθ₀=3/5, sinθ₀=4/5이다.\n2. AB의 내부 점에서는 f(θ₀)=1이다. 만약 f′(θ₀)≠0이면 θ₀의 한쪽 가까이에 f(θ)<1인 점이 있다. 그쪽 끝점인 0 또는 π/2로 다가가면 f(θ)→∞이므로, 중간값 정리에 따라 θ₀와 다른 곳에서도 f(θ)=1이다. 따라서 다른 선분에 속하지 않는 점은 반드시 f′(θ₀)=0을 만족한다.\n3. 미분하면 f′(θ)=(x/5)sinθ/cos²θ−(y/5)cosθ/sin²θ이다. 따라서 정지 조건은 x/y=cos³θ₀/sin³θ₀=27/64이다. 이 조건과 x/3+y/4=1을 함께 풀면 x=27/25, y=64/25를 얻는다. 따라서 가능한 점은 하나뿐이다.\n4. 이 점이 실제로 조건을 만족함을 보이자. X=x/5=27/125, Y=y/5=64/125, u=cosθ, v=sinθ로 놓는다. 산술·기하평균 부등식으로 2X/u+u²≥3X^(2/3)=27/25이고, 2Y/v+v²≥3Y^(2/3)=48/25이다.\n5. 두 부등식을 더하고 u²+v²=1을 사용하면 2f(θ)+1≥3, 즉 f(θ)≥1이다. 등호가 성립하려면 u³=X, v³=Y이므로 u=3/5, v=4/5여야 한다. 따라서 f(θ)=1인 각은 θ₀뿐이며, 구한 점은 다른 어떤 선분에도 속하지 않는다.\n6. OC²=(27/25)²+(64/25)²=(729+4096)/625=193/25이다. 193과 25는 서로소이므로 p+q=193+25=218이다."
      },
      "en": {
        "prompt": "In a GFIELD geometry experiment, a segment of length 5 has one endpoint on the positive x-axis and the other on the positive y-axis. Let F be the family of all such segments. For A=(3,0) and B=(0,4), there is exactly one point C in the interior of segment AB that lies on no other segment in F. Let O=(0,0). If OC²=p/q in lowest terms, find p+q.",
        "hint": "Parameterise the positive intercepts as 5cosθ and 5sinθ. For C=(x,y), consider f(θ)=x/(5cosθ)+y/(5sinθ); membership in another segment corresponds to another solution of f(θ)=1.",
        "working": "1. For 0<θ<π/2, a segment in F has endpoints (5cosθ,0) and (0,5sinθ). A point with x,y>0 belongs to this segment exactly when f(θ)=x/(5cosθ)+y/(5sinθ)=1. Write θ₀ for the parameter of AB, so cosθ₀=3/5 and sinθ₀=4/5.\n2. Any interior point of AB satisfies f(θ₀)=1. If f′(θ₀)≠0, then f(θ)<1 at a nearby parameter on one side of θ₀. Towards the endpoint 0 or π/2 on that side, f(θ) tends to infinity. The intermediate value theorem then gives another solution of f(θ)=1. Consequently, a point lying on no other segment must satisfy f′(θ₀)=0.\n3. Differentiating gives f′(θ)=(x/5)sinθ/cos²θ−(y/5)cosθ/sin²θ. Thus the stationary condition is x/y=cos³θ₀/sin³θ₀=27/64. Together with x/3+y/4=1, this gives x=27/25 and y=64/25. There is therefore at most one possible point.\n4. To prove that this point works, set X=x/5=27/125, Y=y/5=64/125, u=cosθ, and v=sinθ. AM–GM gives 2X/u+u²≥3X^(2/3)=27/25 and 2Y/v+v²≥3Y^(2/3)=48/25.\n5. Adding and using u²+v²=1 yields 2f(θ)+1≥3, so f(θ)≥1. Equality requires u³=X and v³=Y, hence u=3/5 and v=4/5. Therefore f(θ)=1 only at θ₀, proving that the point belongs to no other segment.\n6. OC²=(27/25)²+(64/25)²=(729+4096)/625=193/25. This is in lowest terms, so p+q=193+25=218."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的几何实验中，一条长为5的线段，其一个端点在 x 轴正半轴上，另一个端点在 y 轴正半轴上。设所有这类线段组成集合 F。已知 A=(3,0)，B=(0,4)，在线段 AB 的内部恰有一点 C，不在 F 中的任何其他线段上。设 O=(0,0)，且 OC²=p/q 为最简分数，求 p+q。",
        "hint": "把两个正截距写成5cosθ和5sinθ。对于 C=(x,y)，考虑 f(θ)=x/(5cosθ)+y/(5sinθ)。点 C 在另一条线段上，就对应方程 f(θ)=1 有另一个解。",
        "working": "1. 当0<θ<π/2时，F 中的线段端点为 (5cosθ,0) 和 (0,5sinθ)。对于 x,y>0，点 (x,y) 在线段上的充要条件是 f(θ)=x/(5cosθ)+y/(5sinθ)=1。设 AB 对应的参数为θ₀，则cosθ₀=3/5，sinθ₀=4/5。\n2. AB 的任一内部点都满足 f(θ₀)=1。若 f′(θ₀)≠0，则在θ₀某一侧的附近有 f(θ)<1。沿该侧趋近区间端点0或π/2时，f(θ)趋向无穷大。由介值定理，f(θ)=1 必有另一个解。因此，不在其他线段上的点必须满足 f′(θ₀)=0。\n3. 求导得 f′(θ)=(x/5)sinθ/cos²θ−(y/5)cosθ/sin²θ。于是驻点条件给出 x/y=cos³θ₀/sin³θ₀=27/64。再结合 x/3+y/4=1，解得 x=27/25，y=64/25。因此至多只有一个候选点。\n4. 下面证明这个点确实符合条件。设 X=x/5=27/125，Y=y/5=64/125，u=cosθ，v=sinθ。由算术—几何平均值不等式，2X/u+u²≥3X^(2/3)=27/25，且2Y/v+v²≥3Y^(2/3)=48/25。\n5. 两式相加，并利用u²+v²=1，可得2f(θ)+1≥3，即f(θ)≥1。等号成立必须满足u³=X、v³=Y，所以u=3/5，v=4/5。因此f(θ)=1只在θ=θ₀时成立，证明该点不在任何其他线段上。\n6. OC²=(27/25)²+(64/25)²=(729+4096)/625=193/25。此分数已最简，所以p+q=193+25=218。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "roots-of-unity",
      "complex-number",
      "polynomial"
    ],
    "answer": "682",
    "version": {
      "ko": {
        "prompt": "GFIELD가 만든 복소수 곱셈 문제이다. ζ=cos(2π/7)+i sin(2π/7)이고 i²=−1이다. P=∏_{k=0}^{6}(5−4ζ^k+ζ^{2k})라 하자. P는 양의 정수이다. P를 1000으로 나눈 나머지를 구하여라.",
        "hint": "x²−4x+5의 두 근을 구하여라. 7제곱근 전체를 이용하면 ∏_{k=0}^{6}(α−ζ^k)=α⁷−1이다.",
        "working": "1. x²−4x+5=(x−α)(x−β)로 인수분해하자. 여기서 α=2+i, β=2−i이며 두 수는 서로 켤레이다.\n2. ζ⁰,ζ¹,…,ζ⁶은 x⁷−1의 서로 다른 모든 근이다. 따라서 ∏_{k=0}^{6}(α−ζ^k)=α⁷−1이다. 인수가 7개이므로 부호를 바꾸면 ∏_{k=0}^{6}(ζ^k−α)=1−α⁷이다. β에 대해서도 같은 항등식이 성립한다.\n3. 따라서 P=(1−α⁷)(1−β⁷)=|1−α⁷|²이다. 이제 일곱 개의 복잡한 인수를 직접 곱하지 않고 α⁷만 계산하면 된다.\n4. 차례로 α²=3+4i, α⁴=(3+4i)²=−7+24i이다. 따라서 α⁶=(−7+24i)(3+4i)=−117+44i이고, α⁷=(−117+44i)(2+i)=−278−29i이다.\n5. 그러므로 P=|279+29i|²=279²+29²=77,841+841=78,682이다. 1000으로 나눈 나머지는 682이다."
      },
      "en": {
        "prompt": "Consider this GFIELD complex-number product. Let ζ=cos(2π/7)+i sin(2π/7), where i²=−1, and define P=∏_{k=0}^{6}(5−4ζ^k+ζ^{2k}). The value of P is a positive integer. Find its remainder upon division by 1000.",
        "hint": "Find the two roots of x²−4x+5. The complete set of seventh roots of unity gives ∏_{k=0}^{6}(α−ζ^k)=α⁷−1.",
        "working": "1. Factor x²−4x+5=(x−α)(x−β), where α=2+i and β=2−i. These two roots are complex conjugates.\n2. The numbers ζ⁰,ζ¹,…,ζ⁶ are all seven distinct roots of x⁷−1. Hence ∏_{k=0}^{6}(α−ζ^k)=α⁷−1. Reversing all seven factors gives ∏_{k=0}^{6}(ζ^k−α)=1−α⁷. The same identity holds for β.\n3. It follows that P=(1−α⁷)(1−β⁷)=|1−α⁷|². Thus we only need α⁷, rather than a direct multiplication of the seven original factors.\n4. Compute α²=3+4i and α⁴=(3+4i)²=−7+24i. Then α⁶=(−7+24i)(3+4i)=−117+44i, so α⁷=(−117+44i)(2+i)=−278−29i.\n5. Therefore P=|279+29i|²=279²+29²=77,841+841=78,682. Its remainder upon division by 1000 is 682."
      },
      "zh-Hans": {
        "prompt": "考虑以下由GFIELD编写的复数乘积题。设ζ=cos(2π/7)+i sin(2π/7)，其中i²=−1，并设P=∏_{k=0}^{6}(5−4ζ^k+ζ^{2k})。已知P是正整数，求P除以1000所得的余数。",
        "hint": "先求x²−4x+5的两个根。利用全部七次单位根，可得∏_{k=0}^{6}(α−ζ^k)=α⁷−1。",
        "working": "1. 将多项式分解为x²−4x+5=(x−α)(x−β)，其中α=2+i，β=2−i。这两个根互为共轭复数。\n2. ζ⁰,ζ¹,…,ζ⁶是x⁷−1的全部七个互不相同的根。因此∏_{k=0}^{6}(α−ζ^k)=α⁷−1。把七个因子分别变号，得到∏_{k=0}^{6}(ζ^k−α)=1−α⁷。对于β也有同样的恒等式。\n3. 因此P=(1−α⁷)(1−β⁷)=|1−α⁷|²。这样只须计算α⁷，无须直接展开原来的七个因子。\n4. 先算出α²=3+4i，α⁴=(3+4i)²=−7+24i。接着α⁶=(−7+24i)(3+4i)=−117+44i，所以α⁷=(−117+44i)(2+i)=−278−29i。\n5. 于是P=|279+29i|²=279²+29²=77,841+841=78,682。因此，P除以1000所得的余数为682。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "number-base",
      "digits",
      "chinese-remainder-theorem"
    ],
    "answer": "85",
    "version": {
      "ko": {
        "prompt": "GFIELD의 진법 탐구에서, b진법으로 정확히 두 자리인 양의 정수 n의 두 자릿수 합이 √n과 같으면 n을 특별수라고 부른다. 예를 들어 자릿수는 통상적인 조건을 따라 첫 자리는 1 이상 b−1 이하, 둘째 자리는 0 이상 b−1 이하이다. b가 5의 배수인 정수이고 b≥10일 때, 특별수가 적어도 7개 존재하게 하는 가장 작은 진법의 밑 b를 구하여라.",
        "hint": "n=xb+y, s=x+y=√n으로 놓으면 s(s−1)=x(b−1)이다. 서로소인 s와 s−1에 b−1의 각 소수 거듭제곱 인수가 어떻게 나뉘어 들어가는지 생각하여라.",
        "working": "1. n=xb+y, s=x+y=√n, m=b−1로 놓는다. n=s²이고 y=s−x이므로 s²=x(b−1)+s, 즉 s(s−1)=xm이다. 또한 n<b²이므로 정수 s는 s≤b−1=m을 만족하며, s=1이면 x=0이 되어 두 자리 조건에 어긋난다. 따라서 2≤s≤m이다.\n2. 역으로 2≤s≤m이고 m이 s(s−1)을 나누면 x=s(s−1)/m, y=s−x로 정한다. x는 정수이고 1≤x≤s−1≤b−2이다. 따라서 1≤y≤s−1≤b−2이며, xb+y=s²이다. 그러므로 이 s들은 특별수와 일대일로 대응한다.\n3. m의 서로 다른 소인수가 r개라고 하자. 연속한 두 정수 s와 s−1은 서로소이므로, m의 각 소수 거듭제곱 인수 p^e에 대하여 s≡0 또는 1 (mod p^e)여야 한다. 각 선택은 중국인의 나머지 정리에 의해 유일한 나머지류를 주므로 전체는 2^r개이다. 구간 1≤s≤m에는 각 나머지류의 대표가 하나씩 있고, s=1만 제외하므로 특별수는 2^r−1개이다.\n4. 특별수가 적어도 7개이려면 r≥3이어야 한다. 또한 b가 5의 배수라는 조건은 m≡4 (mod 5)와 같다. m=84=2²·3·7은 두 조건을 만족하므로 b=85가 가능하며, 특별수는 정확히 7개이다.\n5. 더 작은 m을 조사하자. 서로 다른 소인수가 네 개이면 m≥2·3·5·7=210이므로 m<84에서는 불가능하다. 서로 다른 소인수가 세 개이고 m<84라면 2는 반드시 소인수이다. 그렇지 않으면 m≥3·5·7=105이다. 3도 소인수이면 세 번째 소수는 5,7,11,13 중 하나이므로 가능한 m은 30,60,42,66,78이다. 3이 소인수가 아니면 최소 곱은 2·5·7=70이고, 다음 소수 조합은 이미 2·5·11=110이므로 가능한 m은 70뿐이다.\n6. 따라서 84보다 작은 후보는 30,42,60,66,70,78이다. 어느 것도 5로 나눈 나머지가 4가 아니므로 더 작은 밑은 불가능하다. 정답은 b=85이다."
      },
      "en": {
        "prompt": "In a GFIELD investigation of number bases, call a positive integer n special in base b if its base-b representation has exactly two digits and the sum of those digits equals √n. The leading digit must be between 1 and b−1, and the units digit between 0 and b−1. Among integer bases b≥10 that are multiples of 5, find the smallest base having at least seven special integers.",
        "hint": "Write n=xb+y and s=x+y=√n. Then s(s−1)=x(b−1). Consider how each prime-power factor of b−1 must divide one of the coprime consecutive integers s and s−1.",
        "working": "1. Write n=xb+y, s=x+y=√n, and m=b−1. Since n=s² and y=s−x, we obtain s²=x(b−1)+s, or s(s−1)=xm. Also n<b² implies that the integer s is at most b−1=m. The value s=1 would force x=0, violating the two-digit condition. Hence 2≤s≤m.\n2. Conversely, suppose 2≤s≤m and m divides s(s−1). Define x=s(s−1)/m and y=s−x. Then x is an integer with 1≤x≤s−1≤b−2. Consequently 1≤y≤s−1≤b−2, and xb+y=s². These values of s therefore correspond bijectively to special integers.\n3. Suppose m has r distinct prime factors. Since gcd(s,s−1)=1, each prime-power factor p^e of m must divide either s or s−1. Thus s≡0 or 1 modulo each p^e. The Chinese remainder theorem gives exactly 2^r residue classes modulo m. Each has one representative in 1≤s≤m; excluding only s=1 leaves 2^r−1 special integers.\n4. At least seven special integers require r≥3. The condition that b is a multiple of 5 is equivalent to m≡4 (mod 5). Now m=84=2²·3·7 satisfies both requirements, so b=85 works and has exactly seven special integers.\n5. To rule out smaller m, four distinct prime factors would require m≥2·3·5·7=210. If m<84 has three distinct prime factors, one must be 2, since otherwise m≥3·5·7=105. If 3 is also a factor, the third prime can only be 5,7,11, or 13; the possible m are 30,60,42,66,78. If 3 is absent, the smallest product is 2·5·7=70, and the next prime combination is already 2·5·11=110, so only m=70 is possible.\n6. The complete list below 84 is therefore 30,42,60,66,70,78. None is congruent to 4 modulo 5. Thus no smaller admissible base works, and the answer is 85."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的进位制探究中，若正整数n在b进制下恰有两位，且这两位数字之和等于√n，就称n为该进制的特殊整数。首位数字须介于1与b−1之间，个位数字须介于0与b−1之间。已知整数b≥10且b是5的倍数，求至少有七个特殊整数的最小进制底数b。",
        "hint": "设n=xb+y，s=x+y=√n，可得s(s−1)=x(b−1)。由于s与s−1互质，考虑b−1的每个素数幂因子必须整除哪一个数。",
        "working": "1. 设n=xb+y，s=x+y=√n，m=b−1。由n=s²及y=s−x，得到s²=x(b−1)+s，即s(s−1)=xm。又因为n<b²，所以整数s≤b−1=m。若s=1，则x=0，不符合两位数的要求。因此2≤s≤m。\n2. 反过来，若2≤s≤m且m整除s(s−1)，定义x=s(s−1)/m，y=s−x。此时x是整数，且1≤x≤s−1≤b−2。因此1≤y≤s−1≤b−2，并有xb+y=s²。所以这些s与特殊整数一一对应。\n3. 设m有r个不同的素因数。由于gcd(s,s−1)=1，m中的每个素数幂因子p^e必须整除s或s−1。因此，对于每个p^e，都有s≡0或1 (mod p^e)。由中国剩余定理，共有2^r个模m的剩余类。在1≤s≤m内，每个剩余类恰有一个代表；只须排除s=1，所以特殊整数共有2^r−1个。\n4. 至少有七个特殊整数，等价于r≥3。又因为b是5的倍数，所以m≡4 (mod 5)。取m=84=2²·3·7即可同时满足两项条件，因此b=85可行，且恰有七个特殊整数。\n5. 下面排除更小的m。若有四个不同的素因数，则m≥2·3·5·7=210。若m<84且有三个不同的素因数，其中必有2，否则m≥3·5·7=105。若也含有3，第三个素数只能是5、7、11或13，所得m为30、60、42、66、78。若不含3，最小乘积是2·5·7=70，下一个素数组合已达2·5·11=110，所以只有m=70。\n6. 因此，小于84的完整候选列表是30、42、60、66、70、78，没有一个除以5余4。所以不存在更小的合适底数，答案为85。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "regular-polygon",
      "counting-shapes-in-figures",
      "casework"
    ],
    "answer": "40",
    "version": {
      "ko": {
        "prompt": "GFIELD의 도형 세기 활동에서 정팔각형의 모든 변과 모든 대각선을 그렸다. 이 선분들의 합집합을 D라 하자. 네 변 전체가 D에 포함되는 서로 다른 직사각형은 몇 개인가? 직사각형의 꼭짓점은 정팔각형의 꼭짓점일 필요가 없으며, 대각선의 교점이어도 된다.",
        "hint": "먼저 서로 수직인 두 변 방향을 고정하여라. 정팔각형의 방향을 달리 잡으면, 한 경우에는 가로·세로 현이 각각 3개이고 다른 경우에는 각각 4개이다. 두 평행선씩 고른 뒤 네 교점이 실제 현 위에 있는지 확인하여라.",
        "working": "1. 외접원을 단위원으로 하고 꼭짓점의 편각을 kπ/4 (k=0,…,7)로 잡는다. 편각 α,β를 잇는 현의 방향은 π를 법으로 (α+β)/2+π/2이다. 따라서 현의 방향은 정확히 jπ/8 (j=0,…,7)의 8종류이며, 서로 수직인 방향쌍은 4개이다. π/4 회전에 의해 이들은 두 종류로 나뉘고, 각 종류에 방향쌍이 2개씩 있다.\n2. 첫째 종류는 수평·수직 방향이다. r=√2/2로 놓으면 수평 현의 높이는 −r,0,r이고, 각각의 가로 반길이는 r,1,r이다. 수직 현도 x좌표가 −r,0,r이며 세로 반길이가 r,1,r이다.\n3. 수평 현 2개와 수직 현 2개를 고르는 방법은 C(3,2)²=9가지이다. 모든 교점은 |x|≤r, |y|≤r을 만족하고, 사용한 각 현의 반길이가 적어도 r이므로 네 변 전체가 현 위에 놓인다. 따라서 첫째 종류의 방향쌍 하나당 직사각형은 9개이다.\n4. 둘째 종류에서는 좌표축을 π/8만큼 회전한다. a=cos(π/8), b=sin(π/8)로 놓으면 꼭짓점은 (±a,±b), (±b,±a)이다. 수평 현의 높이는 −a,−b,b,a이며, 바깥 높이 ±a에서 반길이는 b, 안쪽 높이 ±b에서 반길이는 a이다. 수직 현도 같은 구조이다.\n5. 네 높이 중 2개, 네 x좌표 중 2개를 고르는 방법은 6²=36가지이다. x좌표쌍의 최대 절댓값이 a이고 높이쌍의 최대 절댓값도 a이면, (±a,±a) 꼴의 교점 하나가 생기므로 해당 현의 범위를 벗어난다. 그 밖에는 모두 가능하다. 실제로 높이쌍이 안쪽 {−b,b}이면 수평 반길이는 a이고 모든 수직 현은 |y|≤b까지 닿으며, x좌표쌍이 안쪽인 경우도 대칭적으로 성립한다. 안쪽 쌍은 각 방향에서 1개뿐이므로 불가능한 선택은 5²=25개, 가능한 선택은 36−25=11개이다.\n6. D는 유한 개 선분의 합집합이므로 직사각형의 각 변 방향은 반드시 그중 어떤 현의 방향이어야 한다. 각 직사각형은 유일한 수직 방향쌍과 유일한 네 지지선을 정하므로 빠짐이나 중복이 없다. 총개수는 2·9+2·11=40이다."
      },
      "en": {
        "prompt": "For a GFIELD shape-counting activity, all sides and all diagonals of a regular octagon are drawn. Let D be the union of these segments. How many distinct rectangles have all four of their entire sides contained in D? A rectangle's vertices need not be octagon vertices; they may be intersections of diagonals.",
        "hint": "Fix a pair of perpendicular side directions first. In one orientation there are three horizontal and three vertical chords; in the other type there are four of each. After choosing two parallel chords in each direction, check that all four intersections lie within the actual chords.",
        "working": "1. Use a unit circumcircle, with vertex angles kπ/4 for k=0,…,7. A chord joining angles α and β has direction (α+β)/2+π/2 modulo π. Consequently the chord directions are exactly jπ/8 for j=0,…,7, giving four perpendicular direction pairs. Rotation by π/4 divides these pairs into two types, with two pairs of each type.\n2. The first type is represented by horizontal and vertical directions. Put r=√2/2. The horizontal chords have heights −r,0,r and respective half-lengths r,1,r. The vertical chords likewise have x-coordinates −r,0,r and half-lengths r,1,r.\n3. Choosing two horizontal and two vertical chords gives C(3,2)²=9 choices. Every intersection satisfies |x|≤r and |y|≤r, while each chosen chord has half-length at least r. Thus all four entire sides lie on the chords. There are nine rectangles for each direction pair of this type.\n4. For the second type, rotate the coordinate axes by π/8. Set a=cos(π/8) and b=sin(π/8); the vertices now have coordinates (±a,±b) and (±b,±a). Horizontal chords occur at heights −a,−b,b,a. The outer levels ±a have half-length b, while the inner levels ±b have half-length a. Vertical chords have the same structure.\n5. There are C(4,2)²=36 choices of two heights and two x-coordinates. A choice fails exactly when both coordinate pairs contain an outer level: a corner then has |x|=|y|=a and lies beyond the corresponding chords. All other choices work. Indeed, if the height pair is the inner pair {−b,b}, its horizontal chords have half-length a, and every vertical chord reaches |y|≤b; the case of an inner x-coordinate pair is symmetric. Only one of the six pairs in each direction is entirely inner, so there are 5²=25 failures and 36−25=11 rectangles.\n6. Since D is a finite union of segments, each rectangle side must have the direction of a drawn chord. Each rectangle determines a unique perpendicular direction pair and four unique supporting lines, so none is omitted or counted twice. The total is 2·9+2·11=40."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的图形计数活动中，画出一个正八边形的全部边和全部对角线，设这些线段的并集为D。共有多少个不同的长方形，其四条完整的边都包含在D内？长方形的顶点不一定是正八边形的顶点，也可以是对角线的交点。",
        "hint": "先固定一对互相垂直的边方向。一类方向中，水平弦和竖直弦各有3条；另一类中各有4条。各选两条平行弦后，必须检查四个交点是否都在实际弦段上。",
        "working": "1. 取外接圆为单位圆，八个顶点的辐角为kπ/4，其中k=0,…,7。连接辐角α、β的弦，其方向角模π等于(α+β)/2+π/2。因此弦恰有jπ/8这8种方向，其中j=0,…,7，组成4对互相垂直的方向。利用π/4旋转，可将这4对分成两类，每类有2对。\n2. 第一类以水平和竖直方向为代表。设r=√2/2。水平弦的高度分别为−r、0、r，对应的半长为r、1、r。竖直弦的横坐标同样为−r、0、r，对应的半长也为r、1、r。\n3. 各选两条水平弦和竖直弦，共有C(3,2)²=9种选择。所有交点都满足|x|≤r、|y|≤r，而所用弦的半长至少为r，所以四条完整的边都在弦段上。因此第一类的每对方向产生9个长方形。\n4. 对于第二类，将坐标轴旋转π/8。设a=cos(π/8)，b=sin(π/8)，则顶点坐标为(±a,±b)和(±b,±a)。水平弦的高度为−a、−b、b、a；外侧高度±a的半长为b，内侧高度±b的半长为a。竖直弦也有相同结构。\n5. 从四个高度及四个横坐标中各选两个，共有C(4,2)²=36种选择。当横坐标对与高度对都含有外侧值时，会出现|x|=|y|=a的角点，超出相应弦段；其余选择全部可行。事实上，若高度对为内侧的{−b,b}，水平弦的半长为a，且每条竖直弦都覆盖|y|≤b；横坐标对为内侧时同理。每个方向的6对中，只有1对完全在内侧，所以不合法的选择有5²=25种，合法的有36−25=11种。\n6. D由有限条线段组成，因此长方形每条边的方向必定与某条已画弦相同。每个长方形也唯一确定一对垂直方向及四条支撑直线，所以没有遗漏或重复。总数为2·9+2·11=40。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2024 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
