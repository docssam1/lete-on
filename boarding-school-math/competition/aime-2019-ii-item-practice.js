// GFIELD-authored item-specific analogous practice linked to 2019 AIME II questions.
// Three locale versions; original contest prompts are not reproduced here.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "059",
    "tags": [
      "coordinate-geometry",
      "congruence-geometry",
      "triangle-area"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 좌표평면에서 A=(-1,0), D=(0,0), B=(1,0), C=(x,59)이다. 삼각형 ACD와 BCD는 A↔B, C↔C, D↔D에 대응하여 합동이다. 삼각형 ABC의 넓이를 구하여라.",
        "hint": "합동에서 AC와 BC의 길이가 같다는 점을 좌표 거리로 식으로 나타내 보세요. 그다음 C의 위치와 밑변, 높이를 확인하세요.",
        "working": "대응하는 변이 같으므로 AC=BC이다. 좌표 거리의 제곱을 쓰면 (x+1)²+59²=(x−1)²+59²이다. 양변에서 59²을 없애고 전개하면 x²+2x+1=x²−2x+1이므로 4x=0, 따라서 x=0이다. 이제 C=(0,59)이고 AB는 x축 위의 길이 2인 밑변이며, C에서 AB까지의 수직 높이는 59이다. 삼각형 ABC의 넓이는 밑변과 높이의 곱의 절반이므로 2×59의 절반인 59이다. 확인으로 D가 밑변의 중점이고 CD가 높이이므로 두 합동 삼각형의 넓이는 각각 29.5이고, 합은 59와 일치한다."
      },
      "en": {
        "prompt": "GFIELD original problem: In the coordinate plane, A=(-1,0), D=(0,0), B=(1,0), and C=(x,59). Triangles ACD and BCD are congruent with A corresponding to B, C to C, and D to D. Find the area of triangle ABC.",
        "hint": "Congruence gives AC=BC. Write that equality using coordinate distances, then identify the base and perpendicular height of ABC.",
        "working": "Corresponding sides in the congruent triangles give AC=BC. Squaring the coordinate-distance expressions yields (x+1)²+59²=(x−1)²+59². Cancel 59² and expand: x²+2x+1=x²−2x+1, so 4x=0 and x=0. Thus C=(0,59). Segment AB lies on the x-axis and has length 2, while the perpendicular distance from C to that axis is 59. The area of ABC is one-half of base times height, so it is (2×59)/2=59. As a check, D is the midpoint of AB and CD is the altitude, so the two congruent halves each have area 29.5; together they give 59."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在坐标平面上，A=(-1,0)、D=(0,0)、B=(1,0)、C=(x,59)。△ACD与△BCD全等，对应关系为A对应B、C对应C、D对应D。求△ABC的面积。",
        "hint": "由全等可知AC=BC。把这个等式写成坐标距离的平方，再确定C的位置以及三角形的底和垂直高。",
        "working": "全等三角形的对应边相等，所以AC=BC。用坐标距离的平方表示，得到(x+1)²+59²=(x−1)²+59²。消去两边相同的59²并展开，得x²+2x+1=x²−2x+1，因此4x=0，x=0。于是C=(0,59)。AB在x轴上，长度为2；点C到x轴的垂直距离为59。三角形面积等于底乘高再取一半，所以△ABC的面积是2×59的一半，即59。检验时，D是AB的中点，CD是高；两个全等小三角形面积各为29.5，合起来正好是59。"
      }
    }
  },
  {
    "number": 2,
    "answer": "107",
    "tags": [
      "recursive-probability",
      "recursion"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 공정한 동전을 7번 던진다. n번 던져 앞면이 k번 나온 결과의 수를 C(n,k)라 하고, C(n,k)=C(n−1,k)+C(n−1,k−1)로 재귀적으로 정의하자. 범위를 벗어난 항은 0이고 C(0,0)=1이다. 앞면이 정확히 2번 나오지 않을 확률을 기약분수로 나타낼 때 분자를 구하여라.",
        "hint": "재귀식으로 C(7,2)를 구한 뒤, 7번 던지기의 전체 결과 수에서 그 경우를 제외하세요.",
        "working": "재귀식은 마지막 던짐이 뒷면인 경우와 앞면인 경우로 결과를 나누는 파스칼 관계이다. 이를 반복하면 C(6,1)=6, C(6,2)=C(5,2)+C(5,1)=10+5=15이고, 따라서 C(7,2)=C(6,2)+C(6,1)=15+6=21이다. 7번의 동전 던지기 결과는 각각 앞면 또는 뒷면이므로 모두 2⁷=128가지이며 같은 확률이다. 앞면이 정확히 두 번인 경우를 빼면 조건을 만족하는 결과는 128−21=107가지다. 따라서 확률은 107/128이고, 107은 홀수이므로 128과 공약수가 없어 이미 기약분수이다. 요구한 분자는 107이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A fair coin is tossed 7 times. Let C(n,k) count the outcomes with k heads in n tosses, defined recursively by C(n,k)=C(n−1,k)+C(n−1,k−1), with out-of-range terms zero and C(0,0)=1. Find the numerator, in lowest terms, of the probability of getting a number of heads other than exactly 2.",
        "hint": "Use the recurrence to find C(7,2), then remove those outcomes from the total number of 7-toss sequences.",
        "working": "The recurrence separates sequences by the final toss: it is either a tail, leaving k heads in the first n−1 tosses, or a head, leaving k−1 heads there. Repeated use gives C(6,1)=6 and C(6,2)=C(5,2)+C(5,1)=10+5=15, so C(7,2)=C(6,2)+C(6,1)=15+6=21. There are 2⁷=128 equally likely sequences of seven fair tosses. Exactly 21 have two heads, so 128−21=107 have a head count other than 2. The desired probability is 107/128. Since 107 is odd and 128 is a power of 2, the fraction is already reduced, and its numerator is 107."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一枚公平硬币抛掷7次。令C(n,k)表示抛掷n次恰有k次正面的结果数，并递归定义C(n,k)=C(n−1,k)+C(n−1,k−1)；超出范围的项取0，且C(0,0)=1。求正面次数不等于2的概率约成最简分数后的分子。",
        "hint": "先用递推式求C(7,2)，再从7次抛掷的全部结果中减去这些情况。",
        "working": "递推式按最后一次抛掷分类：最后是反面时，前n−1次仍须有k次正面；最后是正面时，前面须有k−1次正面。反复应用可得C(6,1)=6，且C(6,2)=C(5,2)+C(5,1)=10+5=15，因此C(7,2)=C(6,2)+C(6,1)=15+6=21。公平硬币抛掷7次共有2⁷=128种等可能结果。恰有2次正面的有21种，所以正面次数不是2的有128−21=107种，概率为107/128。由于107是奇数而128是2的幂，两者没有公因数，分数已经最简，所求分子为107。"
      }
    }
  },
  {
    "number": 3,
    "answer": "096",
    "tags": [
      "prime-factorization",
      "factor-counting"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2¹⁰×3⁶×5⁶이다. N의 양의 약수 가운데 완전제곱수인 약수는 몇 개인가?",
        "hint": "약수를 소인수 지수로 나타내고, 완전제곱수가 되려면 각 지수가 어떤 조건을 만족해야 하는지 세어 보세요.",
        "working": "N의 양의 약수는 2ᵃ×3ᵇ×5ᶜ 꼴이며 0≤a≤10, 0≤b≤6, 0≤c≤6이다. 소인수분해의 유일성에 따라 이 약수가 완전제곱수일 필요충분조건은 a,b,c가 모두 짝수인 것이다. a는 0,2,4,6,8,10의 6가지이고, b와 c는 각각 0,2,4,6의 4가지씩이다. 지수 선택은 서로 독립적이므로 완전제곱 약수의 수는 6×4×4=96이다. 예를 들어 2⁶×3⁴×5²는 조건을 만족하고, 지수 하나라도 홀수인 약수는 제곱수가 될 수 없다. 최솟값 1도 0을 세어 포함했으므로 빠진 약수는 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2¹⁰×3⁶×5⁶. How many positive divisors of N are perfect squares?",
        "hint": "Write a divisor using prime exponents. A perfect square requires a specific parity for every exponent.",
        "working": "Every positive divisor of N has the form 2ᵃ×3ᵇ×5ᶜ, where 0≤a≤10, 0≤b≤6, and 0≤c≤6. By unique prime factorization, this divisor is a perfect square exactly when all three exponents are even. The choices for a are 0, 2, 4, 6, 8, and 10, giving 6 options. Each of b and c can be 0, 2, 4, or 6, giving 4 options apiece. The exponent choices are independent, so the count is 6×4×4=96. For a check, a choice such as (a,b,c)=(6,4,2) produces a square divisor, while any odd exponent prevents the number from being a square. The zero exponents include the divisor 1, so every eligible divisor is counted."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设N=2¹⁰×3⁶×5⁶。N的正因数中有多少个完全平方数？",
        "hint": "用质因数的指数表示一个因数；要成为完全平方数，每个指数都必须满足相同的奇偶条件。",
        "working": "N的每个正因数都可写成2ᵃ×3ᵇ×5ᶜ，其中0≤a≤10、0≤b≤6、0≤c≤6。根据质因数分解的唯一性，这个因数是完全平方数，当且仅当a、b、c全为偶数。a可取0、2、4、6、8、10，共6种；b和c各可取0、2、4、6，各有4种。三种指数的选择彼此独立，所以完全平方因数共有6×4×4=96个。检验一个例子，取(a,b,c)=(6,4,2)，所得因数确实是平方数；若任一指数为奇数则不可能是平方数。指数取0时也包括因数1，因此没有漏掉最小的正因数。"
      }
    }
  },
  {
    "number": 4,
    "answer": "187",
    "tags": [
      "dice-probability",
      "perfect-square",
      "parity",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 공정한 6면체 주사위(눈 1~6)와 공정한 58면체 주사위(눈 1~58)를 서로 독립적으로 한 번씩 던진다. 두 눈의 합이 완전제곱수이고 곱이 짝수일 확률을 기약분수 p/q로 나타낼 때 p+q를 구하여라.",
        "hint": "가능한 제곱수 합을 먼저 나열하고, 각 합에서 곱이 짝수가 되는 순서쌍만 홀짝으로 분류하세요.",
        "working": "순서가 있는 전체 결과는 6×58=348가지이다. 두 눈의 합은 2부터 64까지이므로 가능한 완전제곱수는 4, 9, 16, 25, 36, 49, 64이다. 합이 4일 때 곱이 짝수인 쌍은 1개이고, 합이 9일 때는 홀수와 짝수의 합이므로 6개 모두 곱이 짝수다. 합이 16과 36처럼 짝수인 경우에는 두 눈의 홀짝이 같아야 하므로 첫 주사위 눈이 짝수인 3개만 유리하다. 합이 25와 49처럼 홀수이면 눈의 홀짝이 달라 곱은 항상 짝수여서 각각 6개다. 합이 64일 때는 (6,58) 하나뿐이다. 유리한 결과는 1+6+3+6+3+6+1=26개이므로 p/q=26/348=13/174이다. 따라서 p+q=13+174=187이며, 약분 후 13과 174는 공약수가 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: A fair six-sided die labeled 1 through 6 and an independent fair 58-sided die labeled 1 through 58 are rolled once each. The probability that the sum is a perfect square and the product is even is p/q in lowest terms. Find p+q.",
        "hint": "List the possible square sums first. For each sum, use parity to count the ordered outcomes whose product is even.",
        "working": "There are 6×58=348 equally likely ordered outcomes. The sum ranges from 2 to 64, so its possible perfect-square values are 4, 9, 16, 25, 36, 49, and 64. For sum 4, exactly one pair has even product. For an odd sum such as 9, 25, or 49, the dice have opposite parity, so all 6 possible first-die values give an even product: 6 outcomes for each sum. For even sums 16 and 36, the dice have the same parity; an even product requires the first die to be even, giving 3 outcomes for each. At sum 64 only (6,58) is possible, adding 1. The favorable total is 1+6+3+6+3+6+1=26. Thus p/q=26/348=13/174, and p+q=13+174=187. The reduced numerator and denominator have no common factor, confirming the requested value."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：分别独立掷一枚标有1至6的公平六面骰和一枚标有1至58的公平五十八面骰各一次。两骰点数之和为完全平方数且乘积为偶数的概率写成最简分数p/q，求p+q。",
        "hint": "先列出可能的平方数点数和，再按和的奇偶性分类，统计乘积为偶数的有序结果。",
        "working": "有序结果总数为6×58=348种，点数和从2到64，可能的完全平方数只有4、9、16、25、36、49、64。和为4时，乘积为偶数的配对有1种。和为9、25、49时，两点数奇偶不同，乘积必为偶数；每个和对应6种第一枚骰子的点数，因此各有6种。和为16、36时，两点数奇偶相同；乘积要为偶数，第一枚骰子必须为偶数，所以各有3种。和为64时只有(6,58)一种。于是有利结果共1+6+3+6+3+6+1=26种，概率为26/348=13/174，故p+q=13+174=187。13与174没有公因数，说明分数已最简；按平方数逐类统计也覆盖了所有可能。"
      }
    }
  },
  {
    "number": 5,
    "answer": "520",
    "tags": [
      "circular-arrangements",
      "arrangements-with-restrictions",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: A, B, C, D, E, F, G 일곱 사람을 원탁에 앉힌다. 회전만 다른 배치는 같은 것으로 세고 거울상은 다르게 센다. A와 B가 이웃하지 않거나, 이웃하는 경우에는 두 사람을 하나의 묶음으로 보았을 때 그 묶음 바로 다음 자리부터 시계 방향으로 읽은 나머지 다섯 사람의 순서에서 C가 D보다 먼저, D가 E보다 먼저 나오는 배치를 허용한다. 허용되는 원탁 배치의 수를 구하여라.",
        "hint": "A와 B가 이웃하지 않는 경우를 전체 원순열에서 빼세요. 이웃하는 경우는 AB 묶음의 두 방향을 세고, C,D,E의 상대적 순서 조건을 적용하세요.",
        "working": "두 조건은 A와 B의 이웃 여부가 달라 서로 겹치지 않는다. 전체 원탁 배치는 회전을 같게 보므로 6!=720가지이다. A와 B가 이웃하면 두 사람을 한 묶음으로 만든 뒤 나머지 다섯 사람과 함께 여섯 단위를 원형으로 배열하고, 묶음 안의 순서를 정하므로 2×5!=240가지다. 따라서 이웃하지 않는 경우는 720−240=480가지이다. 이제 이웃하는 경우 중 조건을 만족하는 배치를 센다. 묶음의 두 방향은 2가지이고, 묶음 다음부터 나머지 다섯 자리를 읽으면 C,D,E의 상대 순서는 3!=6가지 중 하나만 허용된다. F,G는 남은 두 자리에 2가지로 놓인다. 따라서 2×(5!/3!)=40가지다. 두 경우를 합하면 480+40=520이며, 회전은 고정해 세고 시계 방향을 기준으로 했으므로 거울상을 중복 제거하지 않는다."
      },
      "en": {
        "prompt": "GFIELD original problem: Seven people A, B, C, D, E, F, and G sit around a circular table. Rotations count as the same seating, but reflections count as different. A seating is allowed if A and B are not neighbors, or if they are neighbors and, starting at the seat immediately clockwise after their two-person block, the other five people appear with C before D before E. How many allowed seatings are there?",
        "hint": "Count nonneighboring A and B by subtracting the adjacent case from all circular seatings. In the adjacent case, treat AB as a block, count its two orientations, and impose the relative order on C, D, and E.",
        "working": "The two allowed cases are disjoint. There are 6!=720 circular seatings of seven distinct people when rotations are identified. If A and B are adjacent, combine them into one block; the block and the other five people make six circular units, giving 5! orders, and the block has 2 internal orientations. Thus 240 seatings have A and B adjacent, leaving 720−240=480 with them not adjacent. For the permitted adjacent case, fix the block as the starting point and read the remaining five seats clockwise. Of the 5! orders of those people, the relative order of C, D, and E has 3! possibilities, and exactly one has C before D before E; F and G can occupy the other two places in 2! ways. Including the block orientation gives 2×(5!/3!)=40. The total is 480+40=520. The clockwise reference distinguishes the two directions, so reflected arrangements are not incorrectly identified."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：A、B、C、D、E、F、G七人围坐圆桌。只把旋转后的排列视为相同，镜像排列视为不同。若A与B不相邻，排列就合格；若A与B相邻，则把两人看成一个组合，从该组合顺时针紧接着的座位开始读其余五人，要求C在D之前且D在E之前。求合格的圆桌排列数。",
        "hint": "先用全部圆周排列减去A、B相邻的排列，得到不相邻的情况。相邻时把AB看成一组，分别计算组内两个方向，再处理C、D、E的相对次序。",
        "working": "两种合格情况按A、B是否相邻划分，彼此不重叠。七个不同的人围圆桌坐，旋转视为相同，共有6!=720种。若A、B相邻，把两人合成一个组合，与其余五人共六个单位作圆周排列，有5!种；组合内部可按AB或BA排列，共2×5!=240种。因此A、B不相邻的有720−240=480种。再数相邻且满足次序要求的情况：先固定AB组合作为起点，顺时针读取其余五人。C、D、E的相对次序共有3!种，只有C先于D且D先于E这一种符合；F、G占剩余两位有2!种。组合内部仍有2种方向，所以此类共有2×(5!/3!)=40种。合计480+40=520。顺时针方向固定了次序标准，因此镜像没有被误当成相同排列。"
      }
    }
  },
  {
    "number": 6,
    "answer": "216",
    "tags": [
      "logarithm",
      "system-of-equations",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양수 x, y가 log₆x + log₆y = 3, log₆x − log₆y = 1을 만족한다. xy의 값을 구하여라.",
        "hint": "두 로그값을 u와 v로 놓아 연립방정식으로 바꾼 뒤, 한 식을 다른 식에 대입해 보세요.",
        "working": "로그가 정의되려면 x와 y는 양수입니다. u=log₆x, v=log₆y라고 두면 두 조건은 u+v=3, u−v=1인 연립방정식입니다. 첫째 식에서 u=3−v이므로 둘째 식에 대입하면 3−2v=1, 따라서 v=1이고 u=2입니다. 그러므로 x=6²=36, y=6¹=6이며 xy=36×6=216입니다. 확인하면 로그의 합은 2+1=3, 차는 2−1=1로 두 조건을 모두 만족합니다. 양수 조건도 두 값에서 충족되므로 다른 해를 추가로 제외할 필요가 없습니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Positive numbers x and y satisfy log₆x + log₆y = 3 and log₆x − log₆y = 1. Find xy.",
        "hint": "Set the two logarithms equal to u and v. Then solve the resulting system by substitution.",
        "working": "Because the logarithms are defined, x and y must be positive. Let u=log₆x and v=log₆y; the conditions become the system u+v=3 and u−v=1. From the first equation, u=3−v. Substituting into the second gives 3−2v=1, so v=1 and then u=2. Thus y=6¹=6 and x=6²=36, giving xy=36·6=216. Checking the values, the logarithms add to 2+1=3 and subtract to 2−1=1, exactly as required. Both values are positive, so they are valid inputs to the logarithms and the requested product is 216."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：正数 x、y 满足 log₆x + log₆y = 3，且 log₆x − log₆y = 1。求 xy。",
        "hint": "把两个对数分别设为 u、v，再用代入法解这个二元方程组。",
        "working": "因为对数有定义，x、y 都必须是正数。设 u=log₆x，v=log₆y，原条件就成为方程组 u+v=3、u−v=1。由第一式得 u=3−v，把它代入第二式，得到 3−2v=1，所以 v=1，进而 u=2。于是 y=6¹=6，x=6²=36，所求乘积为 xy=36×6=216。代回检验，两个对数的和是 2+1=3，差是 2−1=1，恰好符合题目条件；x、y 也都是正数，因此都在对数的定义范围内，答案确为 216。"
      }
    }
  },
  {
    "number": 7,
    "answer": "715",
    "tags": [
      "similarity",
      "parallel-lines"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 D는 AB 위에 있고 AD=60, DB=5이다. AC 위의 점 E를 DE가 BC와 평행하도록 잡았다. 삼각형 ADE의 둘레가 660일 때, 삼각형 ABC의 둘레를 구하여라.",
        "hint": "DE와 BC가 평행하므로 작은 삼각형과 큰 삼각형은 닮음입니다. 대응하는 한 변의 길이로 닮음비를 구하세요.",
        "working": "D가 AB 위에 있으므로 AB=AD+DB=60+5=65입니다. DE가 BC와 평행하므로 ∠ADE와 ∠ABC, ∠AED와 ∠ACB가 각각 같고, 두 삼각형 ADE와 ABC는 AA로 닮음입니다. 작은 삼각형에서 큰 삼각형으로의 대응 길이 비는 AD:AB=60:65=12:13입니다. 닮은 도형의 둘레도 같은 비를 따르므로 큰 삼각형의 둘레는 660에 13을 곱한 뒤 12로 나눈 값입니다. 660을 12로 나누면 55이고 55×13=715입니다. 따라서 둘레는 715이며, 다시 715×12/13=660이 되어 주어진 작은 삼각형의 둘레와 일치합니다."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, D lies on AB with AD=60 and DB=5. Point E lies on AC, and DE is parallel to BC. If triangle ADE has perimeter 660, find the perimeter of triangle ABC.",
        "hint": "The parallel lines make triangles ADE and ABC similar. Use the ratio of their corresponding sides to scale the perimeter.",
        "working": "Since D is on AB, the full side AB is 60+5=65. Because DE is parallel to BC, corresponding angles in triangles ADE and ABC are equal, so the triangles are similar. Their small-to-large side ratio is AD:AB=60:65=12:13. Similar triangles have the same ratio for their perimeters, so the perimeter of ABC is 660 multiplied by 13 and then divided by 12. Since 660 divided by 12 is 55, the result is 55·13=715. As a check, scaling 715 by 12/13 gives 660, the stated perimeter of ADE; the parallel-line condition also ensures E is the corresponding point on AC."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形 ABC 中，D 在 AB 上，AD=60、DB=5。点 E 在 AC 上，且 DE 平行于 BC。若三角形 ADE 的周长是 660，求三角形 ABC 的周长。",
        "hint": "平行线使两个三角形相似。先用对应边求出小三角形与大三角形的比例，再按同一比例放大周长。",
        "working": "因为 D 在线段 AB 上，整条 AB 的长度是 AD+DB=60+5=65。DE 平行 BC，所以三角形 ADE 与三角形 ABC 有两组对应角相等，因而相似；小三角形与大三角形的对应边比为 AD:AB=60:65=12:13。相似三角形的周长也按这个比例变化，所以大三角形的周长等于 660 乘 13 再除以 12。660 除以 12 得 55，55×13=715。检验时，把 715 按 12:13 缩小，所得正好是 660，与题目给的小三角形周长一致；平行条件也保证 E 是对应的交点。"
      }
    }
  },
  {
    "number": 8,
    "answer": "053",
    "tags": [
      "roots-of-unity",
      "complex-number",
      "polynomial"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양의 허수부를 갖는 4차 단위근을 i라 하고, 다항식 P(t)=7+2t라 하자. 정수 P(i)P(i³)의 값을 구하여라.",
        "hint": "i⁴=1이고 i²=−1임을 이용해 i³을 먼저 나타낸 뒤, 두 다항식 값을 곱하세요.",
        "working": "4차 단위근 중 허수부가 양수인 수는 i이며 i²=−1, i⁴=1입니다. 따라서 i³=i²·i=−i입니다. 다항식에 각각 대입하면 P(i)=7+2i, P(i³)=P(−i)=7−2i입니다. 곱은 켤레복소수의 곱이므로 (7+2i)(7−2i)=49−(2i)²=49−4(−1)=53입니다. 두 인수의 허수 부분이 서로 없어져 결과가 정수이고, 전개해도 같은 값이 나옵니다. 실제로 P(i)P(i³)=P(i)P(−i)이므로 계산에 사용한 i³ 관계가 맞으며, 요구한 정수는 53입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let i be the fourth root of unity with positive imaginary part, and let P(t)=7+2t. Find the integer P(i)P(i³).",
        "hint": "Use i²=−1 to rewrite i³, then evaluate the polynomial at both roots and multiply.",
        "working": "The fourth root of unity with positive imaginary part is i, so i²=−1 and i⁴=1. Hence i³=i²·i=−i. Substituting into P(t)=7+2t gives P(i)=7+2i and P(i³)=P(−i)=7−2i. Their product is (7+2i)(7−2i)=49−(2i)²=49−4(−1)=53. The imaginary terms cancel because the two values are conjugates, which explains why the result is an integer. As a check, the product is 7²+2²=49+4=53, consistent with i times its conjugate having magnitude squared 1."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设 i 是虚部为正的四次单位根，P(t)=7+2t。求整数 P(i)P(i³)。",
        "hint": "先由 i²=−1 得出 i³，再把这两个复数代入多项式并相乘。",
        "working": "虚部为正的四次单位根是 i，因此 i²=−1、i⁴=1，进而 i³=i²·i=−i。把两个数代入多项式 P(t)=7+2t，得到 P(i)=7+2i，P(i³)=P(−i)=7−2i。两者相乘为 (7+2i)(7−2i)=49−(2i)²=49−4(−1)=53。两个因子互为共轭复数，虚部相消，所以结果确实是整数。也可把它看成 7²+2²=49+4=53；由于 i 的模长为 1，这个检查与前面的展开完全一致，所求值为 53。"
      }
    }
  },
  {
    "number": 9,
    "answer": "472",
    "tags": [
      "factor-counting",
      "prime-factorization",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2⁴·3¹¹·5⁷이다. N의 양의 약수 중 2 또는 3으로 나누어떨어지는 약수는 모두 몇 개인가? 둘 다로 나누어떨어지는 경우도 센다.",
        "hint": "소인수 지수를 기준으로 두 가지 겹치지 않는 경우, 즉 2의 지수가 양수인 경우와 2의 지수는 0이고 3의 지수는 양수인 경우로 나누세요.",
        "working": "약수는 2ᵃ·3ᵇ·5ᶜ 꼴이며 0≤a≤4, 0≤b≤11, 0≤c≤7입니다. 조건을 만족하는 약수를 겹치지 않게 나눕니다. 첫째, a가 1부터 4이면 a 선택은 4가지, b는 12가지, c는 8가지라서 4×12×8=384개입니다. 둘째, 첫 경우가 아니면서 3으로 나누어떨어지려면 a=0, b는 1부터 11, c는 0부터 7이므로 1×11×8=88개입니다. 두 경우는 서로 겹치지 않고 조건을 만족하는 모든 약수를 빠짐없이 셉니다. 합은 384+88=472입니다. 따라서 답은 472개이며, 2와 3으로 모두 나누어지는 약수도 첫째 경우에 한 번 포함됩니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2⁴·3¹¹·5⁷. How many positive divisors of N are divisible by 2 or 3, including divisors divisible by both?",
        "hint": "Split the count into disjoint cases: the exponent of 2 is positive, or the exponent of 2 is zero while the exponent of 3 is positive.",
        "working": "Every divisor has the form 2ᵃ·3ᵇ·5ᶜ, with 0≤a≤4, 0≤b≤11, and 0≤c≤7. Count disjoint cases so divisors divisible by both primes are not counted twice. In case one, a is positive: there are 4 choices for a, 12 choices for b, and 8 choices for c, giving 4·12·8=384 divisors. In case two, a=0 and b is positive: there is 1 choice for a, 11 for b, and 8 for c, giving 1·11·8=88. These cases cover exactly the divisors divisible by at least one of 2 or 3. The total is 384+88=472. A divisor divisible by both is in the first case only, so it is included once, as the wording requires."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设 N=2⁴·3¹¹·5⁷。N 有多少个正因数能被 2 或 3 整除？同时能被两者整除的也要计入。",
        "hint": "按素因数分解中 2 的指数分成不重叠的两类：指数为正；或者指数为零而 3 的指数为正。",
        "working": "N 的每个正因数都可写成 2ᵃ·3ᵇ·5ᶜ，其中 0≤a≤4、0≤b≤11、0≤c≤7。为避免把同时含有 2 和 3 的因数重复计算，分成互不相交的两类。第一类是 a>0，此时 a 有 4 种选择，b 有 12 种，c 有 8 种，共 4×12×8=384 个。第二类是 a=0 但 b>0，此时 a 有 1 种选择，b 有 11 种，c 有 8 种，共 1×11×8=88 个。这两类合起来恰好是能被 2 或 3 整除的所有因数；同时被两者整除的只落在第一类一次。总数为 384+88=472，所以答案是 472。"
      }
    }
  },
  {
    "number": 10,
    "answer": "547",
    "tags": [
      "trigonometry",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 예각 θ에 대해 tan θ=3/4이다. (4 tan θ)⁷¹을 1000으로 나누었을 때의 나머지를 구하여라.",
        "hint": "먼저 삼각비를 이용해 밑을 정수로 만든 다음, 거듭제곱을 제곱을 거듭하는 방법으로 1000을 법으로 계산하세요.",
        "working": "tan θ=3/4이므로 4 tan θ=3이고, 구할 나머지는 3⁷¹을 1000으로 나눈 나머지입니다. 제곱을 거듭하면 3⁸≡561, 3¹⁶≡721, 3³²≡841, 3⁶⁴≡281 (mod 1000)입니다. 71=64+4+2+1이므로 3⁷¹≡281×81×9×3 (mod 1000)입니다. 차례로 281×81의 나머지는 761, 761×9의 나머지는 849, 849×3의 나머지는 547입니다. 이 값은 0 이상 1000 미만이므로 가장 작은 음이 아닌 나머지입니다. 따라서 삼각비에서 얻은 밑과 모듈러 계산을 모두 반영한 답은 547입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: An acute angle θ satisfies tan θ=3/4. Find the remainder when (4 tan θ)⁷¹ is divided by 1000.",
        "hint": "Use the tangent ratio to simplify the base to an integer, then compute the power modulo 1000 by repeated squaring.",
        "working": "Since tan θ=3/4, the base 4 tan θ equals 3, so we need the least nonnegative residue of 3⁷¹ modulo 1000. Repeated squaring gives 3⁸≡561, 3¹⁶≡721, 3³²≡841, and 3⁶⁴≡281 modulo 1000. As 71=64+4+2+1, we combine these powers: 3⁷¹≡281·81·9·3. Reducing after each multiplication gives 281·81≡761, then 761·9≡849, then 849·3≡547 modulo 1000. Because 547 is between 0 and 999, it is already the least nonnegative remainder. This checks both the trigonometric simplification and the modular arithmetic."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：锐角 θ 满足 tan θ=3/4。求 (4 tan θ)⁷¹ 除以 1000 所得的余数。",
        "hint": "先用正切比把底数化成整数，再用反复平方的方法按模 1000 计算幂。",
        "working": "由 tan θ=3/4 可得 4 tan θ=3，所以只需求 3⁷¹ 除以 1000 的最小非负余数。反复平方并每次取模 1000，得到 3⁸≡561、3¹⁶≡721、3³²≡841、3⁶⁴≡281。因为 71=64+4+2+1，故 3⁷¹≡281×81×9×3。逐步取余：281×81 的余数是 761，761×9 的余数是 849，849×3 的余数是 547。547 大于或等于 0 且小于 1000，因此它已经是最小非负余数。这个计算也检查了前面的三角比转换，所求余数确为 547。"
      }
    }
  },
  {
    "number": 11,
    "answer": "011",
    "tags": [
      "tangent-line",
      "similarity",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 중심이 O이고 반지름이 60인 원에 외부점 P에서 두 접선 PA, PB를 그었다. OP=61일 때 두 접선의 공통 길이 PA를 구하여라.",
        "hint": "접점과 중심을 이으면 접선과 직각을 이루어요. 삼각형 OPA에 코사인 법칙을 적용해 보세요.",
        "working": "접점 A에서 반지름 OA와 접선 PA는 수직이므로 ∠OAP=90°입니다. 삼각형 OPA에 코사인 법칙을 적용하면 61²=60²+PA²−2·60·PA·cos90°이고, 따라서 PA²=3721−3600=121입니다. PA는 길이이므로 PA=11입니다. 다른 접선 쪽 삼각형 OPB도 반지름 길이가 60이고 OP가 공통이며 접점에서 직각이므로 두 직각삼각형은 서로 닮음(실제로 합동)입니다. 따라서 PB도 11로, 구한 공통 접선 길이가 조건과 일치합니다."
      },
      "en": {
        "prompt": "GFIELD original problem: A circle centered at O has radius 60. From an exterior point P, tangents PA and PB touch the circle at A and B. If OP=61, find the common tangent length PA.",
        "hint": "Join the center to a point of tangency; that radius is perpendicular to the tangent. Apply the law of cosines to triangle OPA.",
        "working": "At the point of tangency, OA is perpendicular to PA, so angle OAP is 90°. The law of cosines in triangle OPA gives 61²=60²+PA²−2·60·PA·cos90°, hence PA²=3721−3600=121. Since PA is a length, PA=11. The corresponding triangle OPB has the same radius 60, the same side OP=61, and a right angle at B. The two right triangles are congruent, and therefore similar, so PB also equals 11. This confirms that the common tangent length satisfies both tangency conditions."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一个圆的圆心为O，半径为60。过圆外一点P作两条切线PA、PB，切点分别为A、B。已知OP=61，求切线PA的长度。",
        "hint": "连接圆心和切点，半径垂直于切线。对三角形OPA使用余弦定理。",
        "working": "在切点A处，半径OA垂直于切线PA，所以∠OAP=90°。对三角形OPA使用余弦定理，得到61²=60²+PA²−2·60·PA·cos90°，因此PA²=3721−3600=121。PA是长度，取正值，所以PA=11。另一侧的三角形OPB也有半径OB=60、公共边OP=61，并且在B处为直角；两三角形全等，因而相似，所以PB也等于11。这与两条切线的共同长度相符。"
      }
    }
  },
  {
    "number": 12,
    "answer": "047",
    "tags": [
      "recursive-counting",
      "divisibility"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 수열을 a₁=1로 시작하고, a₂부터 a₅₈까지는 바로 앞 항에 3을 더해 차례로 만든다. 이 58개 항 중 5의 배수가 아닌 항은 몇 개인가?",
        "hint": "항들을 5로 나눈 나머지를 차례로 적어 보세요. 나머지는 일정한 주기로 반복됩니다.",
        "working": "재귀 규칙에 따라 aₙ=1+3(n−1)입니다. 항을 만들 때마다 5로 나눈 나머지는 1, 4, 2, 0, 3의 순서로 반복되며, 다섯 항마다 한 번씩 0이 나옵니다. 0번째 항이 아니라 첫째 항부터 세므로 5의 배수는 4번째, 9번째, 14번째처럼 위치가 4로 시작하는 항들입니다. 58번째 항까지 그런 위치는 4부터 54까지 5씩 늘어나는 11개입니다. 따라서 5의 배수가 아닌 항은 58−11=47개입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Start with a₁=1, and recursively form each of a₂ through a₅₈ by adding 3 to the previous term. How many of these 58 terms are not divisible by 5?",
        "hint": "Track the remainders upon division by 5 as the terms are generated. The remainder pattern repeats periodically.",
        "working": "The recursive rule gives aₙ=1+3(n−1). Modulo 5, successive terms have remainders 1, 4, 2, 0, 3, and then the same five-remainder cycle repeats. Thus exactly one term in each cycle of five is divisible by 5. More precisely, those terms occur in positions 4, 9, 14, and so on, through position 54; there are 11 such positions among the first 58. Subtracting these from the total leaves 58−11=47 terms not divisible by 5. The count uses the full recursively generated list, including its first term."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：递推数列从a₁=1开始，从a₂到a₅₈每一项都比前一项大3。这58项中，有多少项不是5的倍数？",
        "hint": "依次观察每一项除以5所得的余数。余数会按固定周期重复。",
        "working": "按照递推规则，aₙ=1+3(n−1)，所以每一项都比前一项增加3。对5取余，余数依次是1、4、2、0、3，之后以5项为周期重复，因此每组完整的5项中恰有1项是5的倍数。更直接地，1+3(n−1)≡0（mod 5）等价于n≡4（mod 5），所以位置是第4、9、14项，一直到第54项，共有11项。前55项包含11个完整周期，剩余第56至58项的余数是1、4、2，不会再产生5的倍数。故不被5整除的项有58−11=47项。"
      }
    }
  },
  {
    "number": 13,
    "answer": "504",
    "tags": [
      "regular-polygon",
      "sector",
      "vector"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 중심이 O이고 반지름이 √7/2인 정십이각형의 꼭짓점을 V₀,…,V₁₁이라 하자. 위치벡터 vᵢ=OVᵢ에 대하여, i≠j인 모든 순서쌍 (i,j)의 |vᵢ−vⱼ|²의 합을 구하여라.",
        "hint": "꼭짓점 벡터의 합은 대칭성 때문에 영벡터예요. 제곱거리의 합을 벡터의 내적으로 펼쳐 보세요.",
        "working": "정십이각형은 중심각이 각각 30°인 같은 부채꼴 12개로 나뉘므로 꼭짓점 벡터들은 원을 대칭적으로 한 바퀴 돕니다. 따라서 v₀+⋯+v₁₁=0이고, 각 벡터의 길이 제곱은 7/4입니다. 순서쌍 전체의 제곱거리 합을 전개하면 ΣᵢΣⱼ|vᵢ−vⱼ|²=2·12·Σᵢ|vᵢ|²−2|Σᵢvᵢ|²입니다. 이는 24·12·7/4=504입니다. i=j인 항은 0이므로 i≠j만 더하라는 조건을 넣어도 값은 바뀌지 않습니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let V₀,…,V₁₁ be the vertices of a regular dodecagon centered at O with circumradius √7/2. For the position vectors vᵢ=OVᵢ, find the sum of |vᵢ−vⱼ|² over all ordered pairs (i,j) with i≠j.",
        "hint": "By symmetry, the sum of all vertex vectors is the zero vector. Expand the squared distances using dot products.",
        "working": "The regular dodecagon divides the full turn into 12 equal central sectors, each measuring 30°, so its vertex vectors balance around O and sum to the zero vector. Each vector has squared length 7/4. Expanding all ordered squared distances gives ΣᵢΣⱼ|vᵢ−vⱼ|²=2·12·Σᵢ|vᵢ|²−2|Σᵢvᵢ|². The second term is zero, and Σᵢ|vᵢ|²=12·7/4. Therefore the requested sum is 24·12·7/4=504. Terms with i=j are zero, so including them in the expansion does not change the requested sum."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设正十二边形的中心为O，外接圆半径为√7/2，顶点为V₀,…,V₁₁。令位置向量vᵢ=OVᵢ，求所有i≠j的有序对(i,j)对应的|vᵢ−vⱼ|²之和。",
        "hint": "利用对称性可知所有顶点向量之和为零向量。把平方距离展开成向量内积来计算。",
        "working": "正十二边形把整周分成12个相等的圆心角扇形，每个扇形的圆心角是30°。顶点向量绕圆心对称分布，所以v₀+⋯+v₁₁为零向量；每个向量的长度平方都是7/4。把所有有序对的平方距离展开，得到ΣᵢΣⱼ|vᵢ−vⱼ|²=2·12·Σᵢ|vᵢ|²−2|Σᵢvᵢ|²。第二项为零，第一项等于24·12·7/4=504。展开时加入i=j的项也没有影响，因为这些项的平方距离本来就是零。"
      }
    }
  },
  {
    "number": 14,
    "answer": "071",
    "tags": [
      "chicken-mcnugget-theorem",
      "modular-arithmetic",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 한 가게는 4개 묶음과 25개 묶음으로만 달걀을 판다. 두 묶음은 각각 여러 개 사거나 하나도 사지 않아도 된다. 이 방식으로 살 수 없는 가장 큰 양의 정수 개수는 얼마인가?",
        "hint": "4로 나눈 나머지를 살펴보세요. 25개 묶음은 4로 나누면 나머지가 1이에요.",
        "working": "살 수 있는 개수는 4a+25b 꼴이며 a,b는 음이 아닌 정수입니다. 71이 이 꼴이라고 가정하면 25≡1 (mod 4)이므로 b≡3 (mod 4)여야 합니다. 따라서 b는 적어도 3이고 25b는 적어도 75이므로 71개는 살 수 없습니다. 반대로 72 이상인 임의의 n에 대해 n을 4로 나눈 나머지에 따라 b를 0, 1, 2, 3 중 그 나머지와 같은 수로 택합니다. 각 경우 n이 최소 72, 73, 74, 75이므로 n−25b는 음이 아닌 4의 배수입니다. 따라서 72 이상은 모두 살 수 있고, 가장 큰 불가능한 수는 71입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: A shop sells eggs only in packs of 4 and packs of 25. You may buy any nonnegative number of either pack size. What is the greatest positive number of eggs that cannot be purchased exactly?",
        "hint": "Work modulo 4. A pack of 25 leaves remainder 1 when its size is divided by 4.",
        "working": "A purchasable amount has the form 4a+25b for nonnegative integers a and b. If 71 had this form, then 25≡1 (mod 4) would force b≡3 (mod 4), so b≥3 and 25b≥75, already exceeding 71. Now take any n≥72 and choose b from 0, 1, 2, 3 to match the remainder of n modulo 4. In the four remainder cases, the least possible n is respectively 72, 73, 74, or 75, so n−25b is nonnegative and divisible by 4. It can therefore be supplied using packs of 4. Every amount at least 72 is possible, while 71 is not, proving the answer."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一家商店只卖每包4个和每包25个的鸡蛋，两种包装都可以购买任意非负数量。用这些包装无法恰好买到的最大正整数个数是多少？",
        "hint": "按除以4的余数分类。25除以4余1，因此25个装会改变总数的余数。",
        "working": "能买到的数量可写成4a+25b，其中a、b是非负整数。若71能这样表示，因为25除以4余1，b除以4也必须余3，所以b至少为3，单是25b就至少有75个，超过71，故71买不到。再取任意n≥72，按n除以4的余数，在0、1、2、3中选取同余的b。四种余数下，n的最小值分别是72、73、74、75，因此n−25b都非负且能被4整除，可用4个装补足。于是72及以上都能买到，而71不能，所求最大值是71。"
      }
    }
  },
  {
    "number": 15,
    "answer": "574",
    "tags": [
      "power-of-a-point",
      "similarity",
      "law-of-cosines"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 원 Γ는 A, B, C를 지나고, 직선 PAB에서 점의 순서는 P-A-B이며 PA=14이다. 삼각형 PCB는 삼각형 SRT와 닮음비 1:2이고 P↔S, C↔R, B↔T에 대응한다. ∠R=90°, RS=18, RT=80이다. P에서 Γ에 그은 접선을 PX라 할 때 PX²을 구하여라.",
        "hint": "먼저 삼각형 SRT에서 코사인 법칙으로 ST를 구하고 닮음비로 PB를 알아내세요. 그다음 한 점의 거듭제곱을 쓰세요.",
        "working": "삼각형 SRT에서 ∠R=90°이므로 코사인 법칙으로 ST²=18²+80²−2·18·80·cos90°=6724, 따라서 ST=82입니다. 닮음 대응에서 PB는 ST에 대응하고 PCB의 크기는 SRT의 절반이므로 PB=41입니다. 점의 순서가 P-A-B이므로 A와 B는 모두 원 위에 있는 두 교점이며, P는 원 바깥에 있습니다. 한 점의 거듭제곱 정리에 따라 접선의 제곱은 PX²=PA·PB입니다. 따라서 PX²=14·41=574입니다. 양의 접선 길이를 구하는 것이 아니라 그 제곱을 물었으므로 답은 574입니다."
      },
      "en": {
        "prompt": "GFIELD original problem: Circle Γ passes through A, B, and C. The points P, A, B lie in that order on a line, and PA=14. Triangle PCB is similar to triangle SRT with scale factor one half from SRT to PCB, with P↔S, C↔R, and B↔T. Given ∠R=90°, RS=18, and RT=80, find PX² if PX is tangent to Γ from P.",
        "hint": "Use the law of cosines to find ST in triangle SRT, then use similarity to find PB. Apply the power-of-a-point theorem.",
        "working": "Since angle R is 90°, the law of cosines in triangle SRT gives ST²=18²+80²−2·18·80·cos90°=6724, so ST=82. Under the stated correspondence, PB matches ST, and the scale factor is one half, hence PB=41. Because P, A, B occur in that order and A and B lie on Γ, they are the two intersections of this secant with the circle, with P outside it. The power-of-a-point theorem now gives PX²=PA·PB=14·41=574. The requested quantity is the square of the tangent length, so no square-root step is needed."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：圆Γ经过A、B、C，P、A、B依次在同一直线上，且PA=14。三角形PCB与三角形SRT相似，从SRT到PCB的相似比为1:2，对应关系为P↔S、C↔R、B↔T。已知∠R=90°、RS=18、RT=80。若PX是从P向圆Γ作的切线，求PX²。",
        "hint": "先用余弦定理求三角形SRT的ST，再利用相似关系求PB，最后使用点的幂定理。",
        "working": "因为∠R=90°，在三角形SRT中使用余弦定理可得ST²=18²+80²−2·18·80·cos90°=6724，所以ST=82。按照题目给出的对应关系，PB对应ST；PCB是SRT的二分之一大小，因此PB=41。P、A、B的顺序是P-A-B，且A、B都在圆上，所以它们是从圆外点P引出的割线与圆的两个交点。由点的幂定理，切线长的平方满足PX²=PA·PB=14·41=574。题目要求的是切线长度的平方，不需要再开平方，答案为574。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2019 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
