// GFIELD-authored, item-specific analogous practice linked to 2020 AMC 12A questions.
// Original-question concepts are mapped from the contest source inventory.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "60",
    "tags": [
      "percentage",
      "fraction"
    ],
    "version": {
      "ko": {
        "prompt": "물탱크에 용량의 3/5만큼 물이 들어 있다. 처음 들어 있던 물의 25%를 덜어 내고 18 L를 더 넣었더니 물탱크가 용량의 3/4만큼 찼다. 물탱크의 용량은 몇 L인가?",
        "hint": "물을 덜어 낸 뒤 남은 양을 용량의 분수로 나타내고, 추가한 물이 그 양과 3/4 용량 사이의 차임을 이용하자.",
        "working": "1. 처음 물의 양은 용량의 3/5이다.\n2. 그중 25%를 덜어 내면 처음 양의 3/4가 남으므로, 남은 물은 용량의 (3/4)×(3/5)=9/20이다.\n3. 추가한 18 L는 용량의 3/4−9/20=3/10에 해당한다.\n4. 용량을 C L라 두면 (3/10)C=18이므로 C=60이다."
      },
      "en": {
        "prompt": "A tank is 3/5 full. After 25% of the water that was initially in it is removed, 18 liters are added, and the tank is then 3/4 full. What is the tank's capacity in liters?",
        "hint": "Express the remaining water as a fraction of the tank's capacity; the added water fills the gap from that level to 3/4 full.",
        "working": "1. Initially, the tank contains 3/5 of its capacity.\n2. Removing 25% leaves 3/4 of that water, or (3/4)×(3/5)=9/20 of the tank's capacity.\n3. The added 18 liters make up the difference 3/4−9/20=3/10 of the capacity.\n4. If the capacity is C liters, then (3/10)C=18, so C=60."
      },
      "zh-Hans": {
        "prompt": "一个水箱原来装有相当于其容量 3/5 的水。取出原有水量的 25% 后，再加入 18 升，水箱恰好装到容量的 3/4。水箱的容量是多少升？",
        "hint": "先把取水后剩下的水量表示为水箱容量的一部分，再利用加入的水量正好补足到 3/4 容量这一差值。",
        "working": "1. 水箱最初有相当于容量 3/5 的水。\n2. 取出其中的 25% 后，剩下原有水量的 3/4，即容量的 (3/4)×(3/5)=9/20。\n3. 加入的 18 升恰好补足容量的 3/4 与 9/20 之间的差，即容量的 3/4−9/20=3/10。\n4. 设水箱容量为 C 升，则 (3/10)C=18，所以 C=60。"
      }
    }
  },
  {
    "number": 2,
    "answer": "3",
    "tags": [
      "pythagorean-theorem",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 P=(-2,1), Q=(x,13)이고 x>-2이다. 두 점 사이의 거리가 13일 때 x의 값을 구하여라.",
        "hint": "두 좌표의 차이를 직각삼각형의 두 직각변으로 보고, Q가 P의 오른쪽에 있다는 조건으로 수평 거리의 부호를 정하자.",
        "working": "1. 두 점의 세로 좌표 차이는 12이고, 수평 거리는 x+2>0이다.\n2. 피타고라스 정리, 즉 거리 공식에 따라 (x+2)²+12²=13²이다.\n3. 따라서 (x+2)²=25이다. x+2>0이므로 x+2=5이다.\n4. 그러므로 x=3이다."
      },
      "en": {
        "prompt": "In the coordinate plane, P=(-2,1) and Q=(x,13), where x>-2. The distance between the points is 13. Find x.",
        "hint": "Treat the coordinate differences as the legs of a right triangle, and use the condition that Q is to the right of P to choose the positive horizontal distance.",
        "working": "1. The vertical difference is 12, and the horizontal distance is x+2>0.\n2. By the Pythagorean theorem, equivalently the distance formula, (x+2)²+12²=13².\n3. Thus (x+2)²=25. Since x+2>0, x+2=5.\n4. Therefore, x=3."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，P=(-2,1)，Q=(x,13)，且 x>-2。两点间的距离为 13，求 x。",
        "hint": "把两个坐标差看作直角三角形的两条直角边，并利用 Q 在 P 右侧这一条件确定水平距离的正负。",
        "working": "1. 两点的纵坐标差为 12，水平距离为 x+2>0。\n2. 根据勾股定理，也就是两点间的距离公式，有 (x+2)²+12²=13²。\n3. 因此 (x+2)²=25。由于 x+2>0，所以 x+2=5。\n4. 所以 x=3。"
      }
    }
  },
  {
    "number": 3,
    "answer": "44/5",
    "tags": [
      "rate",
      "unit-conversion"
    ],
    "version": {
      "ko": {
        "prompt": "택배 기사가 멈추지 않고 20분 동안 시속 6 km로 이동한 뒤, 이어서 10분 동안 초속 4 m로 이동했다. 전체 30분 동안의 평균 속력을 km/h 단위로 구하여라.",
        "hint": "두 구간의 속력을 직접 평균내지 말고, 단위를 맞춰 이동 거리를 합한 다음 전체 시간을 기준으로 평균 속력을 구하자.",
        "working": "1. 첫 구간의 이동 거리는 6×(20/60)=2 km이다.\n2. 4 m/s는 4×3600÷1000=14.4 km/h이므로, 둘째 구간의 이동 거리는 14.4×(10/60)=2.4 km이다.\n3. 전체 이동 거리는 4.4 km이고 전체 시간은 30/60=0.5 h이다.\n4. 평균 속력은 4.4÷0.5=8.8=44/5 km/h이다."
      },
      "en": {
        "prompt": "A courier travels at a constant 6 km/h for 20 minutes and then at a constant 4 m/s for 10 minutes, without stopping. Find the average speed over the full 30 minutes, in km/h.",
        "hint": "Do not average the two speed values directly. Convert units, add the distances traveled, and use the full elapsed time.",
        "working": "1. The first distance is 6×(20/60)=2 km.\n2. Since 4 m/s=4×3600÷1000=14.4 km/h, the second distance is 14.4×(10/60)=2.4 km.\n3. The total distance is 4.4 km, and the total time is 30/60=0.5 h.\n4. The average speed is 4.4÷0.5=8.8=44/5 km/h."
      },
      "zh-Hans": {
        "prompt": "一名快递员先以 6 km/h 的速度行驶 20 分钟，再以 4 m/s 的速度行驶 10 分钟，中途不停。求这 30 分钟内的平均速率，单位为 km/h。",
        "hint": "不要直接平均两段的速度；先统一单位并合并路程，再用全程时间求平均速率。",
        "working": "1. 第一段路程为 6×(20/60)=2 km。\n2. 4 m/s=4×3600÷1000=14.4 km/h，所以第二段路程为 14.4×(10/60)=2.4 km。\n3. 全程路程为 4.4 km，总时间为 30/60=0.5 h。\n4. 平均速率为 4.4÷0.5=8.8=44/5 km/h。"
      }
    }
  },
  {
    "number": 4,
    "answer": "80",
    "tags": [
      "multiplication-principle",
      "divisibility",
      "digits"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 9까지의 숫자 중 서로 다른 세 개를 사용해 세 자리 정수를 만든다. 백의 자리 숫자가 짝수이고 이 정수가 3의 배수인 경우는 모두 몇 개인가?",
        "hint": "숫자를 3으로 나눈 나머지에 따라 묶자. 짝수인 백의 자리 숫자를 먼저 정한 뒤, 나머지 두 자리의 가능한 나머지 조합을 순서 있게 세자.",
        "working": "1. 1부터 9까지의 숫자는 나머지 0, 1, 2인 수로 각각 {3,6,9}, {1,4,7}, {2,5,8}로 나뉜다.\n2. 백의 자리 숫자 a는 2, 4, 6, 8 중 하나다. a가 속한 나머지류에는 사용 가능한 숫자가 두 개 남고, 다른 두 나머지류에는 각각 세 개가 있다.\n3. 나머지 두 자리의 숫자 b,c는 b+c가 −a와 같은 나머지를 가져야 한다. 둘 다 a와 같은 나머지류에서 고르는 순서 있는 방법은 2×1가지이고, 다른 두 나머지류에서 하나씩 고르는 방법은 2×3×3가지다. 따라서 각 a마다 2×1+2×3×3=20가지다.\n4. 백의 자리 숫자를 고르는 방법이 네 가지이므로 전체 개수는 4×20=80이다."
      },
      "en": {
        "prompt": "How many three-digit integers can be formed using three distinct digits from 1 through 9 if the hundreds digit is even and the integer is divisible by 3?",
        "hint": "Group the digits by their remainders upon division by 3. Fix an even hundreds digit first, then count the compatible ordered remainder pairs for the other two places.",
        "working": "1. The digits 1 through 9 fall into residue classes {3,6,9}, {1,4,7}, and {2,5,8}, with remainders 0, 1, and 2, respectively.\n2. The hundreds digit a is one of 2, 4, 6, and 8. Its residue class has two available digits left, while each of the other two classes has three.\n3. The other digits b and c must satisfy b+c≡−a (mod 3). Choosing both from a's residue class gives 2×1 ordered pairs; choosing one from each of the other two classes gives 2×3×3 ordered pairs. Thus there are 2×1+2×3×3=20 choices for each a.\n4. There are four choices for a, so the total is 4×20=80."
      },
      "zh-Hans": {
        "prompt": "用 1 至 9 中互不相同的三个数字组成一个三位整数。若百位数字是偶数，且该整数能被 3 整除，这样的整数共有多少个？",
        "hint": "按数字除以 3 所得的余数分类。先固定一个偶数百位数字，再按顺序统计另外两位可以组成的余数组合。",
        "working": "1. 1 至 9 的数字按余数 0、1、2 分别分为 {3,6,9}、{1,4,7}、{2,5,8}。\n2. 百位数字 a 是 2、4、6、8 之一。a 所属的余数类还剩两个可用数字，另外两个余数类各有三个数字。\n3. 另外两位数字 b、c 必须满足 b+c 与 −a 除以 3 的余数相同。两位都选自 a 所属的余数类，有 2×1 种有序选法；分别选自另外两个余数类，有 2×3×3 种有序选法。因此每个 a 对应 2×1+2×3×3=20 种选法。\n4. 百位数字有四种选择，所以总数为 4×20=80。"
      }
    }
  },
  {
    "number": 5,
    "answer": "28",
    "tags": [
      "magic-square",
      "arithmetic-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "3×3 마방진의 아홉 칸에는 첫째 항이 8이고 아홉째 항이 48인 등차수열의 아홉 항이 각각 한 번씩 들어 있다. 각 행, 각 열, 두 대각선의 합은 모두 같다. 가운데 칸의 수를 구하여라.",
        "hint": "등차수열의 대칭성을 이용해 아홉 수의 총합을 구한 뒤, 중심을 지나는 네 직선의 합에서 각 칸이 몇 번 세어지는지 비교하자.",
        "working": "1. 공차는 (48−8)÷8=5이므로, 아홉 항의 합은 9×(8+48)÷2=252이다.\n2. 모든 행의 공통 합을 M이라 하면 세 행이 아홉 칸을 모두 포함하므로 3M=252, 즉 M=84이다.\n3. 가운데 행, 가운데 열, 두 대각선의 합을 더하면 4M이다. 이 네 직선은 가운데 칸을 네 번, 나머지 칸을 각각 한 번씩 포함하므로 그 합은 252+3c이다. 여기서 c는 가운데 칸의 수다.\n4. 따라서 4×84=252+3c이고, 이를 풀면 c=28이다."
      },
      "en": {
        "prompt": "A 3×3 magic square contains exactly the nine terms of an arithmetic sequence whose first term is 8 and ninth term is 48, each used once. Every row, every column, and both diagonals have the same sum. Find the center entry.",
        "hint": "Use the symmetry of the arithmetic sequence to find the total of the nine entries, then compare how often each entry appears when you add the four lines through the center.",
        "working": "1. The common difference is (48−8)÷8=5, so the sum of the nine terms is 9×(8+48)÷2=252.\n2. Let M be the common line sum. The three rows contain all nine entries, so 3M=252 and M=84.\n3. Add the middle row, middle column, and two diagonals. Their sum is 4M. These four lines contain the center entry c four times and every other entry once, so their sum is 252+3c.\n4. Thus 4×84=252+3c, which gives c=28."
      },
      "zh-Hans": {
        "prompt": "一个 3×3 幻方的九个格子恰好各放入一个等差数列的九项；该数列的第一项是 8，第九项是 48。每一行、每一列以及两条对角线的和都相等。求中心格中的数。",
        "hint": "先利用等差数列的对称性求九个数的总和，再比较中心所在的四条线相加时每个格子被计算的次数。",
        "working": "1. 公差为 (48−8)÷8=5，因此九项的总和是 9×(8+48)÷2=252。\n2. 设每条线的共同和为 M。三行恰好包含全部九个数，所以 3M=252，即 M=84。\n3. 把中间一行、中间一列和两条对角线的和相加，得到 4M。这四条线把中心格中的数 c 计算了四次，其余每个数各计算一次，因此总和也是 252+3c。\n4. 于是 4×84=252+3c，解得 c=28。"
      }
    }
  },
  {
    "number": 6,
    "answer": "11/2",
    "tags": [
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "정수 k가 2부터 12까지 변한다. 각 k에 대해 aₖ를 분자가 2의 k제곱이고 분모가 2의 k제곱과 2의 (14−k)제곱의 합인 분수로 정의한다. a₂+a₃+⋯+a₁₂의 값을 구하여라.",
        "hint": "k와 14−k에 해당하는 두 항을 짝지어 보자.",
        "working": "1. k를 14−k로 바꾸면 분모는 그대로이고 분자의 두 거듭제곱이 서로 바뀐다. 따라서 aₖ+a₁₄₋ₖ=1이다.\n2. (2,12), (3,11), (4,10), (5,9), (6,8)에 해당하는 항을 짝지으면 각 쌍의 합은 1이다.\n3. 가운데 남은 k=7에서는 두 거듭제곱이 같으므로 a₇=1/2이다. 구하는 합은 5+1/2=11/2이다."
      },
      "en": {
        "prompt": "For each integer k from 2 through 12, let aₖ be the fraction whose numerator is 2 to the power k and whose denominator is the sum of 2 to the power k and 2 to the power 14−k. Find a₂+a₃+⋯+a₁₂.",
        "hint": "Pair the term at k with the term at 14−k.",
        "working": "1. Replacing k with 14−k leaves the denominator unchanged and switches the numerator to the other power of 2 in the denominator. Therefore aₖ+a₁₄₋ₖ=1.\n2. Pairing indices (2,12), (3,11), (4,10), (5,9) and (6,8) gives five pairs, each with sum 1.\n3. At the remaining index k=7 the powers of 2 are equal, so a₇=1/2. The total is 5+1/2=11/2."
      },
      "zh-Hans": {
        "prompt": "对每个从 2 到 12 的整数 k，设 aₖ 是一个分数，分子为 2 的 k 次方，分母为 2 的 k 次方与 2 的 (14−k) 次方之和。求 a₂+a₃+⋯+a₁₂。",
        "hint": "把下标为 k 和 14−k 的两项配成一对。",
        "working": "1. 将 k 换成 14−k，分母不变，分子换成分母中的另一个 2 的幂，所以 aₖ+a₁₄₋ₖ=1。\n2. 将下标 (2,12)、(3,11)、(4,10)、(5,9)、(6,8) 配对，每对的和都是 1。\n3. 剩下的下标为 k=7，此时分母中的两个幂相等，所以 a₇=1/2。总和为 5+1/2=11/2。"
      }
    }
  },
  {
    "number": 7,
    "answer": "630",
    "tags": [
      "surface-area",
      "sum-of-first-n-squares"
    ],
    "version": {
      "ko": {
        "prompt": "서로 떨어져 있는 직각기둥 6개가 있다. k=1, 2, 3, 4, 5, 6 각각에 대해, k번째 직각기둥의 밑면은 한 변의 길이가 k cm인 정사각형이고 높이는 k+1 cm이다. 6개 직각기둥의 표면적의 합을 제곱센티미터 단위로 구하여라.",
        "hint": "먼저 각 기둥의 정사각형 면과 옆면을 구분한 뒤, k에 따라 생기는 합의 패턴을 살펴라.",
        "working": "1. k번째 직각기둥에는 넓이가 k²인 정사각형 면 2개와 넓이가 각각 k(k+1)인 직사각형 옆면 4개가 있다.\n2. 따라서 그 표면적은 2k²+4k(k+1)=6k²+4k이다.\n3. 전체 표면적은 6(1²+2²+3²+4²+5²+6²)+4(1+2+3+4+5+6)이다.\n4. 처음 여섯 자연수의 제곱의 합은 (6·7·13)/6=91이고 합은 21이므로, 전체 표면적은 6·91+4·21=630 cm²이다."
      },
      "en": {
        "prompt": "There are six separate right prisms. For each k=1, 2, 3, 4, 5, 6, the kth prism has a square base with side length k cm and height k+1 cm. Find the sum of the surface areas of the six prisms, in square centimeters.",
        "hint": "Separate each prism’s square faces from its side faces first; then look for the pattern as k varies.",
        "working": "1. The kth prism has two square faces of area k² each and four rectangular side faces of area k(k+1) each.\n2. Its surface area is therefore 2k²+4k(k+1)=6k²+4k.\n3. The total surface area is 6(1²+2²+3²+4²+5²+6²)+4(1+2+3+4+5+6).\n4. The sum of the first six squares is (6·7·13)/6=91, and the first six integers sum to 21. Thus the total surface area is 6·91+4·21=630 cm²."
      },
      "zh-Hans": {
        "prompt": "有六个彼此分开的直棱柱。对于 k=1、2、3、4、5、6， 第 k 个棱柱的底面是边长为 k 厘米的正方形，高为 k+1 厘米。求这六个棱柱的表面积总和，单位为平方厘米。",
        "hint": "先把每个棱柱的正方形底面与侧面分开计算，再观察 k 变化时各部分形成的求和规律。",
        "working": "1. 第 k 个棱柱有两个面积各为 k² 的正方形面，以及四个面积各为 k(k+1) 的矩形侧面。\n2. 因此，它的表面积为 2k²+4k(k+1)=6k²+4k。\n3. 表面积总和为 6(1²+2²+3²+4²+5²+6²)+4(1+2+3+4+5+6)。\n4. 前六个正整数的平方和为 (6·7·13)/6=91，整数和为 21。因此表面积总和为 6·91+4·21=630 平方厘米。"
      }
    }
  },
  {
    "number": 8,
    "answer": "105/2",
    "tags": [
      "median-data",
      "perfect-square",
      "counting-integers-in-a-range"
    ],
    "version": {
      "ko": {
        "prompt": "1부터 100까지의 정수 중 완전제곱수가 아닌 수들을 오름차순으로 나열한 자료의 중앙값을 구하여라.",
        "hint": "먼저 자료에 남는 수의 개수를 센 뒤 가운데 순서를 찾아라. 양 끝값을 평균 내는 것으로 시작하지 마라.",
        "working": "1. 1부터 100까지에는 완전제곱수가 1²부터 10²까지 10개 있으므로 자료에는 90개가 남는다.\n2. 자료의 원소 수가 짝수이므로 중앙값은 45번째와 46번째 수의 평균이다.\n3. 1부터 51까지의 완전제곱수는 7개이므로 그 구간에는 자료의 수가 51−7=44개 있다. 52와 53은 완전제곱수가 아니므로 각각 45번째와 46번째 수이다.\n4. 따라서 중앙값은 (52+53)/2=105/2이다."
      },
      "en": {
        "prompt": "Find the median of the data set formed by listing, in increasing order, all integers from 1 through 100 that are not perfect squares.",
        "hint": "Count how many entries remain, then locate the middle positions; do not start by averaging the endpoints.",
        "working": "1. There are ten perfect squares from 1 through 100, namely 1² through 10², so 90 entries remain.\n2. With an even number of entries, the median is the average of the 45th and 46th entries.\n3. There are seven perfect squares from 1 through 51, so 44 entries in that interval remain in the data set. Since 52 and 53 are not squares, they are the 45th and 46th entries.\n4. The median is therefore (52+53)/2=105/2."
      },
      "zh-Hans": {
        "prompt": "将 1 到 100 之间所有不是完全平方数的整数按从小到大排列，求所得数据集的中位数。",
        "hint": "先数出筛选后还剩多少个数，再确定中间位置；不要一开始就取区间两端的平均数。",
        "working": "1. 1 到 100 之间有 10 个完全平方数，即 1² 到 10²，因此数据集中还剩 90 个数。\n2. 数据个数为偶数，所以中位数是第 45 个数与第 46 个数的平均数。\n3. 1 到 51 之间有 7 个完全平方数，因此该区间内有 51−7=44 个数保留在数据集中。52 和 53 都不是完全平方数，所以它们分别是第 45 个和第 46 个数。\n4. 因此，中位数为 (52+53)/2=105/2。"
      }
    }
  },
  {
    "number": 9,
    "answer": "3/64",
    "tags": [
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "각은 모두 도 단위이다. (sin 20° · sin 40° · sin 80°)²의 값을 구하여라.",
        "hint": "각각의 사인값을 따로 구하려 하지 말고, 60°를 중심으로 대칭인 두 각을 먼저 묶어라.",
        "working": "1. x=20°라 두면 sin 20° · sin 40° · sin 80°=sin x · sin(60°−x) · sin(60°+x)이다.\n2. 사인 덧셈정리로 sin(60°+x)sin(60°−x)=sin²60°−sin²x=3/4−sin²x이다.\n3. 또한 sin 3x=sin(2x+x)=sin 2x cos x+cos 2x sin x=3 sin x−4 sin³x이다.\n4. 따라서 4 sin 20° · sin 40° · sin 80°=sin 3x=sin 60°=√3/2이므로 곱은 √3/8이다.\n5. 구하는 값은 그 곱의 제곱이므로 3/64이다."
      },
      "en": {
        "prompt": "All angles are in degrees. Evaluate (sin 20° · sin 40° · sin 80°)².",
        "hint": "Instead of evaluating each sine separately, first pair the two angles symmetric about 60°.",
        "working": "1. Let x=20°. Then sin 20° · sin 40° · sin 80°=sin x · sin(60°−x) · sin(60°+x).\n2. The sine addition formulas give sin(60°+x)sin(60°−x)=sin²60°−sin²x=3/4−sin²x.\n3. Also, sin 3x=sin(2x+x)=sin 2x cos x+cos 2x sin x=3 sin x−4 sin³x.\n4. Therefore, 4 sin 20° · sin 40° · sin 80°=sin 3x=sin 60°=√3/2, so the product is √3/8.\n5. The requested value is the square of that product, namely 3/64."
      },
      "zh-Hans": {
        "prompt": "所有角均以度为单位。求 (sin 20° · sin 40° · sin 80°)²。",
        "hint": "不要分别计算每个正弦值；先把关于 60° 对称的两个角配成一组。",
        "working": "1. 设 x=20°，则 sin 20° · sin 40° · sin 80°=sin x · sin(60°−x) · sin(60°+x)。\n2. 利用正弦和角公式可得 sin(60°+x)sin(60°−x)=sin²60°−sin²x=3/4−sin²x。\n3. 另外，sin 3x=sin(2x+x)=sin 2x cos x+cos 2x sin x=3 sin x−4 sin³x。\n4. 因此，4 sin 20° · sin 40° · sin 80°=sin 3x=sin 60°=√3/2，所以乘积为 √3/8。\n5. 所求值是该乘积的平方，即 3/64。"
      }
    }
  },
  {
    "number": 10,
    "answer": "1/16",
    "tags": [
      "logarithm",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "양의 실수 x가 (log₂ x)(log₄(16x))=6를 만족한다. 이 방정식의 모든 해의 곱을 구하여라.",
        "hint": "두 로그의 밑을 2로 맞춘 뒤 log₂ x를 t로 놓아 보자.",
        "working": "1. t=log₂ x로 놓으면 밑의 변환과 로그의 성질에 의해 log₄(16x)=(t+4)/2이다.\n2. t(t+4)/2=6를 정리하면 t²+4t−12=0이고, 인수분해하면 (t+6)(t−2)=0이다.\n3. t=−6 또는 2이므로 x=1/64 또는 4이다. 두 값 모두 양수이고, 곱은 4/64=1/16이다."
      },
      "en": {
        "prompt": "A positive real number x satisfies (log₂ x)(log₄(16x))=6. Find the product of all solutions.",
        "hint": "Express both logarithms in base 2, then substitute t=log₂ x.",
        "working": "1. Let t=log₂ x. By change of base and the logarithm product rule, log₄(16x)=(t+4)/2.\n2. The equation becomes t(t+4)/2=6, so t²+4t−12=0. Factoring gives (t+6)(t−2)=0.\n3. Thus t=−6 or 2, giving x=1/64 or 4. Both are positive, and their product is 4/64=1/16."
      },
      "zh-Hans": {
        "prompt": "正实数 x 满足 (log₂ x)(log₄(16x))=6。求这个方程所有解的积。",
        "hint": "把两个对数都化成以 2 为底，再设 t=log₂ x。",
        "working": "1. 设 t=log₂ x。由换底公式和对数的运算法则，log₄(16x)=(t+4)/2。\n2. 方程化为 t(t+4)/2=6，整理得 t²+4t−12=0，因式分解得 (t+6)(t−2)=0。\n3. 因此 t=−6 或 2，对应 x=1/64 或 4。两者均为正数，积为 4/64=1/16。"
      }
    }
  },
  {
    "number": 11,
    "answer": "9",
    "tags": [
      "random-walk",
      "system-of-equations",
      "symmetry"
    ],
    "version": {
      "ko": {
        "prompt": "정수 직선 위에서 0에서 시작한다. 매 단계마다 독립적으로 확률 1/2로 오른쪽 또는 왼쪽으로 한 칸 이동하며, 처음으로 −3 또는 3에 도달하면 멈춘다. 이동한 단계 수의 기댓값을 구하여라.",
        "hint": "서로 거울 대칭인 위치의 기댓값을 같게 놓고, 각 위치에서 다음 한 걸음을 살펴보자.",
        "working": "1. k에서 시작해 멈출 때까지 걸리는 단계 수의 기댓값을 Eₖ라 하자. 대칭성에 의해 E₋₁=E₁, E₋₂=E₂이고, E₋₃=E₃=0이다.\n2. 한 단계 뒤를 조건으로 하면 E₀=1+E₁, E₁=1+(E₀+E₂)/2, E₂=1+E₁/2이다.\n3. E₂를 두 번째 식에 대입하면 E₁=3/2+E₀/2+E₁/4이므로 3E₁=6+2E₀이다.\n4. E₀=1+E₁을 대입하면 3(E₀−1)=6+2E₀이므로 E₀=9이다."
      },
      "en": {
        "prompt": "A random walk starts at 0 on the integer line. At each step, it independently moves one unit right or left with probability 1/2 each, and stops upon first reaching −3 or 3. Find the expected number of steps taken.",
        "hint": "Pair mirror-image positions by symmetry, then look one step ahead from each remaining position.",
        "working": "1. Let Eₖ be the expected number of steps to stop when starting at k. By symmetry, E₋₁=E₁ and E₋₂=E₂, while E₋₃=E₃=0.\n2. Conditioning on the next step gives E₀=1+E₁, E₁=1+(E₀+E₂)/2, and E₂=1+E₁/2.\n3. Substituting E₂ into the equation for E₁ gives E₁=3/2+E₀/2+E₁/4, so 3E₁=6+2E₀.\n4. Using E₀=1+E₁ gives 3(E₀−1)=6+2E₀, hence E₀=9."
      },
      "zh-Hans": {
        "prompt": "一个随机游走从整数数轴上的 0 开始。每一步都独立地以概率 1/2 向右或向左移动一个单位，第一次到达 −3 或 3 时停止。求所走步数的期望值。",
        "hint": "利用镜像对称的位置有相同期望，再从每个剩下的位置向前看一步。",
        "working": "1. 设从 k 开始到停止所需步数的期望为 Eₖ。由对称性，E₋₁=E₁、E₋₂=E₂，而 E₋₃=E₃=0。\n2. 按下一步的位置分类，得 E₀=1+E₁，E₁=1+(E₀+E₂)/2，E₂=1+E₁/2。\n3. 将 E₂ 代入 E₁ 的方程，得 E₁=3/2+E₀/2+E₁/4，因此 3E₁=6+2E₀。\n4. 代入 E₀=1+E₁，得 3(E₀−1)=6+2E₀，所以 E₀=9。"
      }
    }
  },
  {
    "number": 12,
    "answer": "-3",
    "tags": [
      "slope",
      "transformation",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 P(1, 2), Q(5, 4)를 지나는 직선을 L이라 하자. 변환 T는 각 점 (x, y)를 (2y, −3x)로 보낸다. T(L)의 기울기를 구하여라.",
        "hint": "직선 위의 한 점씩 대입하기보다, 직선의 방향을 나타내는 벡터가 변환 후 어떻게 되는지 살펴보자.",
        "working": "1. L의 방향 벡터는 Q−P=(4, 2)이고, 따라서 L의 기울기는 2/4=1/2이다.\n2. T는 변위 벡터 (Δx, Δy)를 (2Δy, −3Δx)로 보낸다.\n3. 그러므로 L의 방향 벡터 (4, 2)는 T(L)에서 (4, −12)가 된다.\n4. 이 벡터의 가로 성분은 4이므로 T(L)의 기울기는 −12/4=−3이다."
      },
      "en": {
        "prompt": "In the coordinate plane, let L be the line through P(1, 2) and Q(5, 4). A transformation T sends each point (x, y) to (2y, −3x). Find the slope of T(L).",
        "hint": "Rather than transforming the two points separately, track how the line’s direction vector changes.",
        "working": "1. A direction vector for L is Q−P=(4, 2), so L has slope 2/4=1/2.\n2. The transformation sends a displacement vector (Δx, Δy) to (2Δy, −3Δx).\n3. Thus the direction vector (4, 2) becomes (4, −12) on T(L).\n4. The slope of T(L) is therefore −12/4=−3."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，直线 L 经过 P(1, 2) 和 Q(5, 4)。变换 T 把每个点 (x, y) 映到 (2y, −3x)。求 T(L) 的斜率。",
        "hint": "不必分别代入两个点；先观察直线的方向向量经过变换后如何改变。",
        "working": "1. L 的一个方向向量是 Q−P=(4, 2)，所以 L 的斜率为 2/4=1/2。\n2. 变换 T 把位移向量 (Δx, Δy) 映到 (2Δy, −3Δx)。\n3. 因此，方向向量 (4, 2) 在 T(L) 上变为 (4, −12)。\n4. 所以 T(L) 的斜率为 −12/4=−3。"
      }
    }
  },
  {
    "number": 13,
    "answer": "12",
    "tags": [
      "radical",
      "exponent"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대해 √32의 n제곱과 4의 (n+3)제곱이 같다. n을 구하여라.",
        "hint": "양변을 밑이 2인 거듭제곱으로 나타내 보자.",
        "working": "1. √32=2²√2이므로 √32의 n제곱은 2의 (5n/2)제곱이다.\n2. 4=2²이므로 4의 (n+3)제곱은 2의 (2n+6)제곱이다. 두 거듭제곱의 밑이 2이고 값이 같으므로 5n/2=2n+6이다.\n3. 양변에 2를 곱하면 5n=4n+12이므로 n=12이다. 이때 두 거듭제곱의 지수는 모두 30이다."
      },
      "en": {
        "prompt": "For a positive integer n, the nth power of √32 equals 4 raised to the (n+3)rd power. Find n.",
        "hint": "Write both sides as powers of 2.",
        "working": "1. Since √32=2²√2, the nth power of √32 is 2 raised to 5n/2.\n2. Since 4=2², the (n+3)rd power of 4 is 2 raised to 2n+6. Equal powers of base 2 have equal exponents, giving 5n/2=2n+6.\n3. Multiplying by 2 gives 5n=4n+12, hence n=12. Both exponents are then 30."
      },
      "zh-Hans": {
        "prompt": "正整数 n 满足 √32 的 n 次方等于 4 的 (n+3) 次方。求 n。",
        "hint": "把等式两边都写成以 2 为底的幂。",
        "working": "1. 因为 √32=2²√2，√32 的 n 次方等于 2 的 (5n/2) 次方。\n2. 因为 4=2²，4 的 (n+3) 次方等于 2 的 (2n+6) 次方。底数相同且幂相等，故 5n/2=2n+6。\n3. 两边乘 2 得 5n=4n+12，因此 n=12。此时两边的指数都是 30。"
      }
    }
  },
  {
    "number": 14,
    "answer": "3/4",
    "tags": [
      "regular-polygon",
      "area-ratio"
    ],
    "version": {
      "ko": {
        "prompt": "중심이 O이고 외접원의 반지름이 R인 정십이각형 D가 있다. D의 꼭짓점 중 하나씩 건너뛰어 이은 정육각형을 H라 하자. H의 넓이를 D의 넓이로 나눈 값의 제곱을 구하여라.",
        "hint": "두 도형에 같은 외접반지름을 사용하여 중심에서 꼭짓점으로 나누고, 각 도형의 넓이를 중심 삼각형들의 넓이로 비교하자.",
        "working": "1. 정십이각형은 중심각 30°인 삼각형 12개로 나뉜다. 각 삼각형의 넓이는 (1/2)R²sin30°=R²/4이므로 D의 넓이는 3R²이다.\n2. H는 중심각 60°인 삼각형 6개로 나뉘며, 각 삼각형은 한 변의 길이가 R인 정삼각형이다. 따라서 H의 넓이는 6·(√3/4)R²=(3√3/2)R²이다.\n3. H의 넓이를 D의 넓이로 나눈 값은 √3/2이다.\n4. 구하는 값은 (√3/2)²=3/4이다."
      },
      "en": {
        "prompt": "A regular dodecagon D has center O and circumradius R. Let H be the regular hexagon formed by taking every other vertex of D. Find the square of the ratio of the area of H to the area of D.",
        "hint": "Use the same circumradius for both polygons: divide each into triangles with vertex O, then compare their areas.",
        "working": "1. The dodecagon splits into 12 triangles with central angle 30°. Each has area (1/2)R²sin30°=R²/4, so D has area 3R².\n2. H splits into 6 triangles with central angle 60°. Each is equilateral with side R, so H has area 6·(√3/4)R²=(3√3/2)R².\n3. The ratio of the area of H to the area of D is √3/2.\n4. The requested square is (√3/2)²=3/4."
      },
      "zh-Hans": {
        "prompt": "正十二边形 D 的中心为 O，外接圆半径为 R。取 D 每隔一个顶点的顶点组成正六边形 H。求 H 的面积与 D 的面积之比的平方。",
        "hint": "两个多边形共用同一个外接圆半径；把它们分别分成以 O 为顶点的三角形，再比较面积。",
        "working": "1. 正十二边形可分成 12 个圆心角为 30° 的三角形。每个三角形的面积是 (1/2)R²sin30°=R²/4，因此 D 的面积为 3R²。\n2. H 可分成 6 个圆心角为 60° 的三角形。每个都是边长为 R 的等边三角形，因此 H 的面积为 6·(√3/4)R²=(3√3/2)R²。\n3. H 的面积与 D 的面积之比为 √3/2。\n4. 所求的平方为 (√3/2)²=3/4。"
      }
    }
  },
  {
    "number": 15,
    "answer": "20",
    "tags": [
      "complex-number",
      "factoring",
      "distance-formula"
    ],
    "version": {
      "ko": {
        "prompt": "복소평면에서 방정식 z⁴+4=0의 네 근 r=a+bi를 각각 점 (a,b)로 나타낸다. 점 (2,0)에서 이 네 점까지의 유클리드 거리 네 개의 곱을 구하여라.",
        "hint": "먼저 사차식을 두 이차식으로 인수분해해 근을 정리한 뒤, 각 거리를 복소수 차의 크기로 보자.",
        "working": "1. 합과 곱의 차 공식을 이용하면 z⁴+4=(z²−2z+2)(z²+2z+2)이다.\n2. 두 이차식의 근은 각각 1±i와 −1±i이다.\n3. 거리 공식에 따라 점 (2,0)에서 1±i에 해당하는 점까지의 거리는 각각 √2이고, −1±i에 해당하는 점까지의 거리는 각각 √10이다.\n4. 네 거리의 곱은 (√2)²(√10)²=20이다."
      },
      "en": {
        "prompt": "In the complex plane, represent each of the four roots r=a+bi of z⁴+4=0 by the point (a,b). Find the product of the four Euclidean distances from (2,0) to these points.",
        "hint": "First factor the quartic to organize its roots; then view each distance as the modulus of a complex-number difference.",
        "working": "1. A difference-of-squares factorization gives z⁴+4=(z²−2z+2)(z²+2z+2).\n2. The roots of these two quadratics are 1±i and −1±i.\n3. By the distance formula, the distances from (2,0) to the points for 1±i are each √2, while those to the points for −1±i are each √10.\n4. The product of the four distances is (√2)²(√10)²=20."
      },
      "zh-Hans": {
        "prompt": "在复平面上，把方程 z⁴+4=0 的四个根 r=a+bi 分别表示为点 (a,b)。求点 (2,0) 到这四个点的欧氏距离之积。",
        "hint": "先把四次式因式分解以整理出各根，再把每段距离看成复数之差的模。",
        "working": "1. 利用平方差公式，z⁴+4=(z²−2z+2)(z²+2z+2)。\n2. 这两个二次式的根分别是 1±i 和 −1±i。\n3. 根据距离公式，点 (2,0) 到 1±i 对应的点的距离各为 √2，到 −1±i 对应的点的距离各为 √10。\n4. 四段距离之积为 (√2)²(√10)²=20。"
      }
    }
  },
  {
    "number": 16,
    "answer": "41/1600",
    "tags": [
      "geometric-probability",
      "circle-area",
      "lattice-point"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 0≤x≤10, 0≤y≤10인 정사각형 안의 점 하나를 균일하게 무작위로 고른다. 정수 m,n이 1≤m,n≤9이고 m+n이 짝수일 때마다, 격자점 (m,n)을 중심으로 하고 반지름이 1/4인 원판을 둔다. 고른 점이 이 원판들 중 하나에 들어갈 확률에서 π의 계수를 구하여라.",
        "hint": "격자점 중심을 먼저 세고 원판들이 겹치지 않는지 확인한 뒤, 원판들의 전체 넓이를 정사각형의 넓이와 비교하자.",
        "working": "1. 1부터 9까지의 홀수는 5개, 짝수는 4개이다. m+n이 짝수이려면 두 좌표의 짝홀이 같아야 하므로 중심의 수는 5²+4²=41이다.\n2. 서로 다른 격자점 사이의 거리는 적어도 1이므로 반지름 1/4인 원판들은 서로 겹치지 않는다. 중심 좌표는 모두 1부터 9까지여서 원판은 정사각형 안에 완전히 들어간다.\n3. 원판 하나의 넓이는 π(1/4)²=π/16이다. 따라서 확률은 (41π/16)/100=41π/1600이다.\n4. 그러므로 확률에서 π의 계수는 41/1600이다."
      },
      "en": {
        "prompt": "A point is chosen uniformly at random from the square 0≤x≤10, 0≤y≤10. For every lattice point (m,n) with integers 1≤m,n≤9 and m+n even, draw a disk of radius 1/4 centered there. Find the coefficient of π in the probability that the chosen point lies in one of these disks.",
        "hint": "Count the eligible grid centers and check that their disks do not overlap before comparing their total area with the square's area.",
        "working": "1. There are 5 odd and 4 even integers from 1 through 9. The coordinates must have the same parity, so there are 5²+4²=41 eligible centers.\n2. Distinct lattice points are at least 1 unit apart, so disks of radius 1/4 do not overlap. Each center is at least 1 unit from the square's boundary, so every disk lies entirely inside it.\n3. Each disk has area π(1/4)²=π/16. Thus the probability is (41π/16)/100=41π/1600.\n4. The coefficient of π is 41/1600."
      },
      "zh-Hans": {
        "prompt": "在正方形 0≤x≤10、0≤y≤10 内均匀随机选取一点。对每个满足 1≤m,n≤9 且 m+n 为偶数的整数对 (m,n)，以格点 (m,n) 为圆心画一个半径为 1/4 的圆盘。求所选点落在这些圆盘之一内的概率中 π 的系数。",
        "hint": "先数出符合条件的格点，并确认圆盘互不重叠，再比较圆盘总面积与正方形面积。",
        "working": "1. 从 1 到 9 有 5 个奇数和 4 个偶数。m+n 为偶数时两个坐标奇偶性相同，因此符合条件的圆心有 5²+4²=41 个。\n2. 不同格点之间的距离至少为 1，所以半径为 1/4 的圆盘互不重叠。每个圆心到正方形边界至少有 1 个单位，因此圆盘都完全位于正方形内。\n3. 每个圆盘的面积为 π(1/4)²=π/16。因此所求概率为 (41π/16)/100=41π/1600。\n4. 概率中 π 的系数是 41/1600。"
      }
    }
  },
  {
    "number": 17,
    "answer": "8",
    "tags": [
      "shoelace-formula",
      "logarithm",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "x>1이고 t=log₂ x라 하자. 좌표평면에 세 점 A=(1, 2), B=(t+3, t+2), C=(2, t+4)가 있다. 삼각형 ABC의 넓이가 11일 때 x를 구하여라.",
        "hint": "A를 원점으로 평행이동한 뒤 세 꼭짓점의 좌표로 넓이를 구해 보자.",
        "working": "1. A가 원점으로 오도록 평행이동하면 다른 두 꼭짓점은 (t+2, t), (1, t+2)가 된다.\n2. 신발끈 공식으로 삼각형의 넓이를 구하면 ½|(t+2)²−t|=½|t²+3t+4|이다. t>0이므로 절댓값 안의 식은 양수이다.\n3. 넓이가 11이므로 t²+3t−18=0, 즉 (t−3)(t+6)=0이다. 양의 해는 t=3이므로 x=2³=8이다."
      },
      "en": {
        "prompt": "Let x>1 and t=log₂ x. The points A=(1, 2), B=(t+3, t+2) and C=(2, t+4) form a triangle of area 11. Find x.",
        "hint": "Translate A to the origin and use the coordinates of the vertices to find the area.",
        "working": "1. Translate A to the origin. The remaining vertices become (t+2, t) and (1, t+2).\n2. The shoelace formula gives the area as ½|(t+2)²−t|=½|t²+3t+4|. The expression inside the absolute value is positive since t>0.\n3. Setting the area equal to 11 gives t²+3t−18=0, or (t−3)(t+6)=0. The positive solution is t=3, so x=2³=8."
      },
      "zh-Hans": {
        "prompt": "设 x>1，t=log₂ x。平面直角坐标系中，A=(1, 2)、B=(t+3, t+2)、C=(2, t+4)。若三角形 ABC 的面积是 11，求 x。",
        "hint": "把 A 平移到原点，再用三个顶点的坐标求面积。",
        "working": "1. 将 A 平移到原点，另两个顶点变为 (t+2, t) 和 (1, t+2)。\n2. 用鞋带公式得面积为 ½|(t+2)²−t|=½|t²+3t+4|。因为 t>0，绝对值内的式子为正。\n3. 将面积设为 11，得 t²+3t−18=0，即 (t−3)(t+6)=0。正根为 t=3，所以 x=2³=8。"
      }
    }
  },
  {
    "number": 18,
    "answer": "156",
    "tags": [
      "coordinate-geometry",
      "circle",
      "area-decomposition"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 C의 방정식은 x²+y²=169이다. 원 C와 직선 y=5의 교점을 x좌표가 작은 순서대로 P,Q라 하고, C의 가장 아래 점을 R이라 하자. O=(0,0)일 때, 삼각형 PQR에서 삼각형 POQ를 제외한 부분의 넓이를 구하여라.",
        "hint": "먼저 원과 직선의 교점 및 원의 가장 아래 점을 좌표로 구한 다음, 두 삼각형의 넓이 차로 나누어 생각하자.",
        "working": "1. 원의 반지름은 13이다. y=5를 대입하면 x²+25=169이므로 교점은 P=(-12,5), Q=(12,5)이고 R=(0,-13)이다.\n2. O는 삼각형 PQR 안에 있다. 밑변 PQ의 길이는 24이고 R에서 직선 y=5까지의 거리는 18이므로 삼각형 PQR의 넓이는 1/2×24×18=216이다.\n3. 삼각형 POQ도 밑변이 PQ이고 O에서 y=5까지의 거리는 5이므로 그 넓이는 1/2×24×5=60이다.\n4. 구하는 넓이는 216−60=156이다."
      },
      "en": {
        "prompt": "In the coordinate plane, circle C has equation x²+y²=169. Let P and Q be its intersections with the line y=5, ordered by increasing x-coordinate, and let R be the lowest point of C. With O=(0,0), find the area inside triangle PQR but outside triangle POQ.",
        "hint": "Find the intersection points and the circle's lowest point first, then decompose the desired area as a difference of two triangles.",
        "working": "1. The circle has radius 13. Substituting y=5 gives x²+25=169, so P=(-12,5), Q=(12,5), and R=(0,-13).\n2. O lies inside triangle PQR. Its base PQ has length 24, and the perpendicular distance from R to y=5 is 18, so the area of PQR is 1/2×24×18=216.\n3. Triangle POQ has the same base PQ, and O is 5 units from y=5. Its area is 1/2×24×5=60.\n4. The desired area is 216−60=156."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上，圆 C 的方程为 x²+y²=169。设圆 C 与直线 y=5 的交点按 x 坐标从小到大依次为 P、Q，并设 R 为圆 C 最低点。令 O=(0,0)，求三角形 PQR 内部但在三角形 POQ 外部的部分的面积。",
        "hint": "先求交点和圆的最低点坐标，再把所求面积表示为两个三角形面积之差。",
        "working": "1. 圆的半径为 13。代入 y=5 得 x²+25=169，所以 P=(-12,5)、Q=(12,5)，且 R=(0,-13)。\n2. O 在三角形 PQR 内。底边 PQ 长 24，R 到直线 y=5 的垂直距离为 18，因此三角形 PQR 的面积为 1/2×24×18=216。\n3. 三角形 POQ 也以 PQ 为底边，O 到 y=5 的距离为 5，所以其面积为 1/2×24×5=60。\n4. 所求面积为 216−60=156。"
      }
    }
  },
  {
    "number": 19,
    "answer": "6",
    "tags": [
      "number-base",
      "power-of-2",
      "factoring"
    ],
    "version": {
      "ko": {
        "prompt": "정수 b≥2와 양의 정수 n에 대하여, b진법 수 100이 2ⁿ+1과 같다고 한다. b+n의 값을 구하여라.",
        "hint": "진법 표기를 십진식으로 바꾸고, b의 양옆 정수를 인수로 묶으면 차가 2인 거듭제곱들을 비교할 수 있다.",
        "working": "1. b진법 수 100의 값은 b²이므로 b²−1=2ⁿ이다.\n2. 인수분해하면 (b−1)(b+1)=2ⁿ이다. 두 인수는 각각 2의 거듭제곱이어야 한다. 또한 2ⁿ은 짝수이므로 b는 홀수이고, 따라서 두 인수는 모두 짝수이다.\n3. 두 짝수 거듭제곱의 차는 2이다. 작은 인수가 4 이상이면 다음으로 큰 2의 거듭제곱과의 차가 적어도 4이므로 불가능하다. 따라서 두 인수는 2와 4이고, b=3이다.\n4. (b−1)(b+1)=8=2³이므로 n=3이다. 따라서 b+n=3+3=6이다."
      },
      "en": {
        "prompt": "For an integer base b≥2 and a positive integer n, suppose the numeral 100 in base b equals 2ⁿ+1. Find b+n.",
        "hint": "Convert the numeral to its value, then factor using the integers on either side of b; those powers of 2 differ by 2.",
        "working": "1. The value of 100 in base b is b², so b²−1=2ⁿ.\n2. Factoring gives (b−1)(b+1)=2ⁿ. Each factor must be a power of 2. Since 2ⁿ is even, b is odd, so both factors are even.\n3. The two even powers of 2 differ by 2. If the smaller were at least 4, the gap to the next larger power of 2 would be at least 4. Thus the factors are 2 and 4, giving b=3.\n4. Their product is 8=2³, so n=3. Hence b+n=3+3=6."
      },
      "zh-Hans": {
        "prompt": "设整数底数 b≥2，正整数 n，且 b 进制数 100 的值等于 2ⁿ+1。求 b+n。",
        "hint": "先把这个进制数换成数值，再用 b 两侧的整数因式分解；这两个 2 的幂相差 2。",
        "working": "1. b 进制数 100 的值是 b²，所以 b²−1=2ⁿ。\n2. 因式分解得 (b−1)(b+1)=2ⁿ。两个因数都必须是 2 的幂。由于 2ⁿ 是偶数，b 为奇数，因此两个因数都是偶数。\n3. 这两个偶数次幂相差 2。若较小的因数至少为 4，它与下一个较大的 2 的幂之差至少为 4，不可能。因此两个因数是 2 和 4，得到 b=3。\n4. 两个因数的乘积为 8=2³，所以 n=3。因此 b+n=3+3=6。"
      }
    }
  },
  {
    "number": 20,
    "answer": "8",
    "tags": [
      "transformation",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x에 대하여 |(x−3)²−4|=2x를 만족하는 모든 해의 합을 구하여라.",
        "hint": "대칭축에 맞춰 변수를 평행이동한 뒤, 제곱식의 부호에 따라 경우를 나누자.",
        "working": "1. u=x−3으로 치환하면 |u²−4|=2u+6이다.\n2. u²−4≥0이면 u≤−2 또는 u≥2이다. 이때 u²−4=2u+6이므로 u²−2u−10=0이고, u=1±√11이다. √11>3이므로 1−√11<−2이고, 1+√11>2이므로 두 해 모두 이 경우에 해당한다.\n3. u²−4<0이면 −2<u<2이다. 이때 4−u²=2u+6이므로 u²+2u+2=0인데, 판별식이 −4라서 실근이 없다.\n4. 따라서 x=4±√11이고, 모든 해의 합은 8이다."
      },
      "en": {
        "prompt": "Find the sum of all real solutions x of |(x−3)²−4|=2x.",
        "hint": "Shift the variable to the quadratic's center, then split according to the sign of the centered expression.",
        "working": "1. Set u=x−3. The equation becomes |u²−4|=2u+6.\n2. If u²−4≥0, then u≤−2 or u≥2. We solve u²−4=2u+6, giving u²−2u−10=0 and u=1±√11. Since √11>3, 1−√11<−2; also 1+√11>2, so both roots satisfy this case.\n3. If u²−4<0, then −2<u<2. We solve 4−u²=2u+6, giving u²+2u+2=0. Its discriminant is −4, so it has no real roots.\n4. Thus x=4±√11, and the sum of all solutions is 8."
      },
      "zh-Hans": {
        "prompt": "求满足 |(x−3)²−4|=2x 的所有实数解 x 的和。",
        "hint": "先把变量平移到二次式的对称中心，再按平移后二次式的符号分类讨论。",
        "working": "1. 令 u=x−3，原方程化为 |u²−4|=2u+6。\n2. 若 u²−4≥0，则 u≤−2 或 u≥2。解 u²−4=2u+6，得 u²−2u−10=0，因此 u=1±√11。因为 √11>3，所以 1−√11<−2；又 1+√11>2，故两个根都符合这一种情况。\n3. 若 u²−4<0，则 −2<u<2。解 4−u²=2u+6，得 u²+2u+2=0。其判别式为 −4，因此没有实根。\n4. 所以 x=4±√11，所有解的和为 8。"
      }
    }
  },
  {
    "number": 21,
    "answer": "3",
    "tags": [
      "least-common-multiple",
      "greatest-common-divisor",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "최대공약수가 18이고 최소공배수가 7560인 양의 정수의 무순서 쌍 {a,b}를 생각하자. a<b가 되도록 이름을 붙였을 때, a를 18로 나눈 몫에 서로 다른 소인수가 정확히 두 종류 있는 쌍은 몇 개인가?",
        "hint": "먼저 두 수를 최대공약수로 나누어 서로소인 두 인수로 바꾸고, 소인수분해의 거듭제곱 블록을 나누어 보자.",
        "working": "1. x=a ÷ 18, y=b ÷ 18이라 두면 최대공약수(x,y)=1이고 최소공배수(a,b)=18xy이므로 xy=7560 ÷ 18=420이다.\n2. 420=2²×3×5×7=4×3×5×7이다. x와 y가 서로소이므로 각 블록 4, 3, 5, 7은 통째로 x 또는 y에 들어간다.\n3. x에 정확히 두 블록이 들어가므로 후보는 12, 15, 20, 21, 28, 35이다. a<b는 x<y와 같고, 이는 x²<420을 뜻한다. 조건을 만족하는 후보는 12, 15, 20이다.\n4. 각 후보는 하나의 무순서 쌍을 정하므로 답은 3이다."
      },
      "en": {
        "prompt": "Consider unordered pairs {a,b} of positive integers whose greatest common divisor is 18 and least common multiple is 7560. Label each pair so that a<b. How many such pairs have exactly two distinct prime divisors in the quotient a divided by 18?",
        "hint": "First divide both integers by their greatest common divisor to get coprime factors; then distribute the prime-power blocks.",
        "working": "1. Let x=a ÷ 18 and y=b ÷ 18. Then gcd(x,y)=1 and lcm(a,b)=18xy, so xy=7560 ÷ 18=420.\n2. Factor 420=2²×3×5×7=4×3×5×7. Since x and y are coprime, each block 4, 3, 5, 7 must go wholly into x or wholly into y.\n3. Exactly two blocks must go into x, so the candidates are 12, 15, 20, 21, 28, 35. The condition a<b is equivalent to x<y, or x²<420. The candidates satisfying it are 12, 15, 20.\n4. Each candidate determines one unordered pair, so the answer is 3."
      },
      "zh-Hans": {
        "prompt": "考虑正整数的无序对 {a,b}，其中最大公因数为18，最小公倍数为7560。将每一对标记成 a<b。若 a 除以18所得的商恰有两种不同的质因数，这样的无序对有多少对？",
        "hint": "先用最大公因数同时约去两个数，得到互质的两个因数；再分配完整的质数幂因子块。",
        "working": "1. 设 x=a ÷ 18，y=b ÷ 18。则 gcd(x,y)=1，且 lcm(a,b)=18xy，所以 xy=7560 ÷ 18=420。\n2. 分解 420=2²×3×5×7=4×3×5×7。由于 x 与 y 互质，因子块 4、3、5、7 必须各自完整地分给 x 或 y。\n3. x 恰好得到两个因子块，因此候选值为 12、15、20、21、28、35。a<b 等价于 x<y，也就是 x²<420。符合条件的候选值是 12、15、20。\n4. 每个候选值对应一个无序对，因此答案是 3。"
      }
    }
  },
  {
    "number": 22,
    "answer": "-1",
    "tags": [
      "complex-number",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "i²=-1이라 하고 z=(1+√3 i) ÷ 2라 하자. S=Σ_{k=0}^{2026} z^k로 정의하고, S의 실수부를 Re(S)라 하자. 2Re(S)를 구하여라.",
        "hint": "z의 거듭제곱이 주기를 이룬다는 점을 이용해 전체 항을 완전히 묶이는 주기와 나머지로 나누자.",
        "working": "1. z²=(-1+√3 i) ÷ 2이고 z³=-1이므로 z⁶=1이다. 또한 z^{k+3}=-z^k이므로 여섯 항씩 묶은 합은 0이다.\n2. 항의 개수는 2027=337×6+5이다. 337개의 완전한 묶음 뒤에 남는 합은 1+z+z²+z³+z⁴이다.\n3. 이 다섯 항의 실수부 합은 1+1/2−1/2−1−1/2=−1/2이다.\n4. 따라서 2Re(S)=2×(−1/2)=−1이다."
      },
      "en": {
        "prompt": "Let i²=-1 and z=(1+√3 i) ÷ 2. Define S=Σ_{k=0}^{2026} z^k, and let Re(S) denote the real part of S. Find 2Re(S).",
        "hint": "Use the cycle in the powers of z: group the terms into complete cycles, then handle the leftover terms.",
        "working": "1. We have z²=(-1+√3 i) ÷ 2 and z³=-1, so z⁶=1. Also, z^{k+3}=-z^k, so each block of six consecutive terms sums to 0.\n2. There are 2027 terms, and 2027=337×6+5. After 337 complete blocks, the remaining sum is 1+z+z²+z³+z⁴.\n3. The sum of the real parts of these five terms is 1+1/2−1/2−1−1/2=−1/2.\n4. Therefore, 2Re(S)=2×(−1/2)=−1."
      },
      "zh-Hans": {
        "prompt": "设 i²=-1，z=(1+√3 i) ÷ 2。定义 S=Σ_{k=0}^{2026} z^k，并用 Re(S) 表示 S 的实部。求 2Re(S)。",
        "hint": "利用 z 的幂具有周期性：先分组成完整周期，再处理剩下的项。",
        "working": "1. z²=(-1+√3 i) ÷ 2，且 z³=-1，所以 z⁶=1。又因为 z^{k+3}=-z^k，每六个连续项的和为0。\n2. 一共有 2027 项，而 2027=337×6+5。337 个完整周期后，剩下的和是 1+z+z²+z³+z⁴。\n3. 这五项的实部之和为 1+1/2−1/2−1−1/2=−1/2。\n4. 因此 2Re(S)=2×(−1/2)=−1。"
      }
    }
  },
  {
    "number": 23,
    "answer": "5/9",
    "tags": [
      "dice-probability",
      "optimization",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "공정한 정육면체 주사위를 한 번 굴리기 전에 정수 t∈{1,2,3,4,5,6}을 선택한다. 첫 번째 눈이 r일 때 r≥t이면 그 눈을 최종 결과로 하고, r<t이면 주사위를 한 번 더 굴려 두 번째 눈만 최종 결과로 한다. 최종 결과가 5 이상일 확률을 최대화하도록 t를 선택할 때, 그 최대 확률은 얼마인가?",
        "hint": "첫 번째 눈을 그대로 유지하는 경우와 다시 굴리는 경우로 나누자. t를 올리면 낮은 눈은 다시 굴릴 수 있지만, t=6에서는 첫 눈 5도 유지하지 못한다.",
        "working": "1. 1≤t≤5일 때, 바로 성공하는 첫 눈은 5와 6 두 가지다. 첫 눈이 t보다 작은 t−1가지 경우에는 다시 굴리며, 두 번째 눈이 5 이상일 확률은 1/3이다. 따라서 P(t)=[2+(t−1)/3]/6이다.\n2. 이 식은 t가 커질수록 증가하므로 1≤t≤5에서는 t=5일 때 최대이다. P(5)=(2+4/3)/6=5/9이다.\n3. t=6이면 첫 눈이 6인 한 가지 경우는 성공하고, 나머지 다섯 경우에는 다시 굴린다. 따라서 P(6)=(1+5/3)/6=4/9이다.\n4. 4/9<5/9이므로 전체 최대 확률은 5/9이다."
      },
      "en": {
        "prompt": "Before rolling a fair six-sided die, choose an integer t∈{1,2,3,4,5,6}. If the first roll is r≥t, keep it as the final result. If r<t, roll once more and use only the second roll as the final result. What is the greatest possible probability of a final result of at least 5?",
        "hint": "Separate outcomes where the first roll is kept from those where it is rerolled. Raising t allows more low rolls to be rerolled, but at t=6 the first roll of 5 is no longer kept.",
        "working": "1. For 1≤t≤5, the two immediately successful first rolls are 5 and 6. In each of the t−1 cases with a first roll below t, the reroll succeeds with probability 1/3. Thus P(t)=[2+(t−1)/3]/6.\n2. This increases with t, so among 1≤t≤5 it is largest at t=5. Then P(5)=(2+4/3)/6=5/9.\n3. If t=6, the first roll of 6 succeeds, while the other five first-roll outcomes lead to a reroll. Thus P(6)=(1+5/3)/6=4/9.\n4. Since 4/9<5/9, the greatest possible probability is 5/9."
      },
      "zh-Hans": {
        "prompt": "掷一枚公平的六面骰子之前，先选一个整数 t∈{1,2,3,4,5,6}。若第一次掷出的点数 r≥t，就保留该点数作为最终结果；若 r<t，就再掷一次，并只把第二次的点数作为最终结果。最终结果至少为5的最大可能概率是多少？",
        "hint": "把第一次掷出的点数分成保留和重掷两类。提高 t 会让更多较小点数有机会重掷，但 t=6 时第一次掷出5也不再保留。",
        "working": "1. 当 1≤t≤5 时，第一次就成功的点数有5和6，共两种。第一次点数小于 t 的情况有 t−1 种；每种情况下重掷成功的概率是1/3。因此 P(t)=[2+(t−1)/3]/6。\n2. P(t) 随 t 增大而增大，所以在 1≤t≤5 中，t=5 时最大。此时 P(5)=(2+4/3)/6=5/9。\n3. 若 t=6，第一次掷出6时成功，其余五种第一次结果都会重掷。因此 P(6)=(1+5/3)/6=4/9。\n4. 因为 4/9<5/9，最大可能概率是 5/9。"
      }
    }
  },
  {
    "number": 24,
    "answer": "27",
    "tags": [
      "equilateral-triangle",
      "quadratic"
    ],
    "version": {
      "ko": {
        "prompt": "한 변의 길이가 12인 정삼각형 ABC에서 P는 선분 BC 위의 점이고 AP²=117이다. BP·PC의 값을 구하여라.",
        "hint": "A에서 BC에 내린 높이를 그리자. 높이의 발은 BC의 중점이므로 피타고라스 정리로 BP에 관한 이차식을 얻을 수 있다.",
        "working": "1. A에서 BC에 내린 수선의 발을 D라 하자. 정삼각형이므로 BD=6이고 AD²=AB²−BD²=144−36=108이다.\n2. x=BP라 두면 DP=|x−6|이다. 피타고라스 정리에 따라 117=AP²=108+(x−6)²이므로 (x−6)²=9이다.\n3. 따라서 x=3 또는 x=9이며, 두 값 모두 P가 선분 BC 위에 있도록 한다.\n4. BP·PC=x(12−x)=27이므로 답은 27이다."
      },
      "en": {
        "prompt": "In equilateral triangle ABC with side length 12, point P lies on segment BC and AP²=117. Find BP·PC.",
        "hint": "Draw the altitude from A to BC. Its foot is the midpoint of BC, so the Pythagorean theorem gives a quadratic in BP.",
        "working": "1. Let D be the foot of the perpendicular from A to BC. Since ABC is equilateral, BD=6 and AD²=AB²−BD²=144−36=108.\n2. Let x=BP. Then DP=|x−6|. By the Pythagorean theorem, 117=AP²=108+(x−6)², so (x−6)²=9.\n3. Thus x=3 or x=9, and both values place P on segment BC.\n4. Therefore BP·PC=x(12−x)=27, so the answer is 27."
      },
      "zh-Hans": {
        "prompt": "在边长为12的等边三角形 ABC 中，点 P 在线段 BC 上，且 AP²=117。求 BP·PC。",
        "hint": "从 A 向 BC 作高。垂足是 BC 的中点，因此可用勾股定理得到关于 BP 的二次方程。",
        "working": "1. 设 D 为 A 到 BC 的垂足。因为 ABC 是等边三角形，BD=6，且 AD²=AB²−BD²=144−36=108。\n2. 设 x=BP，则 DP=|x−6|。由勾股定理，117=AP²=108+(x−6)²，所以 (x−6)²=9。\n3. 因此 x=3 或 x=9，这两个值都使 P 在线段 BC 上。\n4. 所以 BP·PC=x(12−x)=27，答案是27。"
      }
    }
  },
  {
    "number": 25,
    "answer": "6300",
    "tags": [
      "floor-and-ceiling-functions",
      "quadratic",
      "summation"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x에 대하여 ⌊x⌋는 x 이하인 가장 큰 정수이고, ⌈x⌉는 x 이상인 가장 작은 정수라 하자. S=Σ_{k=1}^{30}(⌊(k²+k) ÷ 3⌋+⌈(k²−k) ÷ 3⌉)일 때 S를 구하여라.",
        "hint": "바닥 함수와 천장 함수를 적용하기 전 두 분자를 먼저 합치고, 반올림으로 생기는 차이만 k를 3으로 나눈 나머지에 따라 분류하자.",
        "working": "1. 두 분자의 합은 2k²이므로 기준값은 2k² ÷ 3이다. 나머지에 따른 바닥·천장의 차이를 따로 계산한다.\n2. k≡0 (mod 3)이면 항은 2k² ÷ 3이다. k≡1이면 (2k²−2) ÷ 3이고, k≡2이면 (2k²+1) ÷ 3이다.\n3. 1부터 30까지 각 나머지 종류는 10번씩 나온다. 따라서 S=(2×Σ_{k=1}^{30}k²−20+10) ÷ 3이다.\n4. Σ_{k=1}^{30}k²=30×31×61 ÷ 6=9455이므로 S=(2×9455−10) ÷ 3=6300이다."
      },
      "en": {
        "prompt": "For a real number x, let ⌊x⌋ be the greatest integer less than or equal to x, and let ⌈x⌉ be the least integer greater than or equal to x. If S=Σ_{k=1}^{30}(⌊(k²+k) ÷ 3⌋+⌈(k²−k) ÷ 3⌉), find S.",
        "hint": "Add the two numerators before rounding, then classify only the rounding adjustments according to k modulo 3.",
        "working": "1. The two numerators add to 2k², giving a baseline of 2k² ÷ 3. Compute the floor-and-ceiling adjustment according to the remainder.\n2. If k≡0 (mod 3), the summand is 2k² ÷ 3. If k≡1, it is (2k²−2) ÷ 3; if k≡2, it is (2k²+1) ÷ 3.\n3. Each residue class occurs 10 times from 1 to 30. Hence S=(2×Σ_{k=1}^{30}k²−20+10) ÷ 3.\n4. Since Σ_{k=1}^{30}k²=30×31×61 ÷ 6=9455, we get S=(2×9455−10) ÷ 3=6300."
      },
      "zh-Hans": {
        "prompt": "对实数 x，定义 ⌊x⌋为不大于 x 的最大整数，⌈x⌉为不小于 x 的最小整数。若 S=Σ_{k=1}^{30}(⌊(k²+k) ÷ 3⌋+⌈(k²−k) ÷ 3⌉)，求 S。",
        "hint": "先把取整前的两个分子相加，再按 k 除以3的余数分类计算取整造成的差值。",
        "working": "1. 两个分子之和是 2k²，因此基准值为 2k² ÷ 3。接着按余数计算向下取整和向上取整带来的差值。\n2. 若 k≡0 (mod 3)，该项为 2k² ÷ 3；若 k≡1，该项为 (2k²−2) ÷ 3；若 k≡2，该项为 (2k²+1) ÷ 3。\n3. 从1到30，每种余数各出现10次。因此 S=(2×Σ_{k=1}^{30}k²−20+10) ÷ 3。\n4. 因为 Σ_{k=1}^{30}k²=30×31×61 ÷ 6=9455，所以 S=(2×9455−10) ÷ 3=6300。"
      }
    }
  }
];
  const bank = Object.fromEntries(items.map(item => [item.number, Object.freeze(item)]));
  function forPaper(program, year, form) {
    if (program === 'amc12' && Number(year) === 2020 && String(form || '').toUpperCase() === 'A') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  root.GFIELDAMCItemPractice = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = root.GFIELDAMCItemPractice;
})(typeof globalThis === 'undefined' ? this : globalThis);
