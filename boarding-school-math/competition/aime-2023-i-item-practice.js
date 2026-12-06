// GFIELD-authored item-specific practice linked to 2023 AIME I questions.
// Three locale versions preserve the official solution method unless a better rigorous route is justified.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "basic-probability",
      "combinations",
      "pairing-and-grouping"
    ],
    "answer": "197",
    "version": {
      "ko": {
        "prompt": "GFIELD 실험실에는 서로 구별되는 시료 16개가 있으며, 이들은 짝이 정해진 8쌍으로 나뉜다. 이 중 한 쌍은 기준 시료 쌍이다. 로봇이 16개 중 서로 다른 4개를 고르며, 모든 4개짜리 부분집합의 선택 확률은 같다. 기준 시료 쌍에서 적어도 하나가 선택되었다는 사실이 알려졌다. 이 조건에서, 어떤 쌍도 두 시료가 모두 선택되지 않았을 확률을 기약분수 m/n으로 나타낼 때 m+n을 구하여라.",
        "hint": "1. 조건을 만족하는 전체 선택 수는 전체에서 기준 시료를 하나도 고르지 않은 경우를 빼서 센다.\n2. 유리한 선택에서는 기준 시료가 정확히 하나 들어가야 한다. 나머지 세 시료는 서로 다른 세 쌍에서 골라야 한다.\n3. 각 선택 수를 조합으로 나타낸 뒤 조건부확률을 약분한다.",
        "working": "1. 모든 4개짜리 부분집합이 같은 확률로 선택되므로, 주어진 조건을 만족하는 부분집합들 사이에서도 선택 확률은 같다. 조건을 만족하는 선택 수는 C(16,4)−C(14,4)=1820−1001=819이다.\n2. 어떤 쌍도 완성되지 않으면서 기준 시료가 적어도 하나 선택되려면, 기준 시료 두 개 중 정확히 하나를 골라야 한다. 방법은 2가지이다.\n3. 남은 세 시료는 나머지 7쌍 중 서로 다른 3쌍에서 하나씩 골라야 한다. 따라서 유리한 선택 수는 2·C(7,3)·2³=2·35·8=560이다. 각 유리한 선택은 기준 시료, 사용된 세 쌍, 각 쌍에서 고른 시료를 유일하게 결정하므로 빠짐이나 중복이 없다.\n4. 조건부확률은 560/819이다. 두 수의 최대공약수는 7이므로 이는 80/117이며, 80과 117은 서로소이다. 따라서 m+n=80+117=197이다."
      },
      "en": {
        "prompt": "A GFIELD laboratory has 16 individually labelled specimens arranged into 8 matched pairs. One pair is designated as the reference pair. A robot selects 4 distinct specimens, with every 4-element subset equally likely. You are told that at least one specimen from the reference pair was selected. Conditional on this information, the probability that no matched pair has both specimens selected is m/n in lowest terms. Find m+n.",
        "hint": "1. Count the selections satisfying the condition by excluding selections containing neither reference specimen.\n2. A favourable selection contains exactly one reference specimen, followed by one specimen from each of three other pairs.\n3. Divide the favourable count by the conditional sample-space count and reduce the fraction.",
        "working": "1. Since all 4-element subsets are equally likely, those satisfying the given condition remain equally likely after conditioning. Their number is C(16,4)−C(14,4)=1820−1001=819.\n2. A favourable selection must contain exactly one of the two reference specimens: choosing neither violates the condition, while choosing both completes a matched pair. There are 2 choices.\n3. Choose 3 of the other 7 pairs, then choose one specimen from each. The favourable count is therefore 2·C(7,3)·2³=2·35·8=560. Every favourable selection uniquely determines these choices, so this counts every favourable outcome exactly once.\n4. The required probability is 560/819. The greatest common divisor is 7, giving 80/117, whose numerator and denominator are coprime. Hence m+n=80+117=197."
      },
      "zh-Hans": {
        "prompt": "GFIELD实验室有16份各有独立标签的样本，分成8个配对组，每组2份。其中一组被指定为参照组。机器人从16份样本中选出4份不同的样本，每个四元素子集被选中的概率相同。已知选出的样本中至少有一份来自参照组。在此条件下，没有任何一个配对组的两份样本同时被选中的概率为最简分数m/n。求m+n。",
        "hint": "1. 用全部选法减去完全没有选中参照组样本的选法，得到条件下的总选法。\n2. 符合要求的选法必须恰好包含一份参照组样本，其余三份来自三个不同的配对组。\n3. 用符合要求的选法数除以条件下的总选法数，再约分。",
        "working": "1. 所有四元素子集等可能，因此在给定条件下，满足条件的子集仍然等可能。其总数为C(16,4)−C(14,4)=1820−1001=819。\n2. 符合要求的选择必须恰好包含一份参照组样本：一份也不选不满足已知条件，两份都选则违反要求。因此这部分有2种选法。\n3. 从其余7组中选出3组，再从每组中选1份，得到2·C(7,3)·2³=2·35·8=560种选法。每个符合要求的样本集合都唯一确定所选的参照样本、另外三组及各组中的样本，所以没有遗漏或重复。\n4. 所求概率为560/819。分子与分母的最大公因数为7，约分后得到80/117，且80与117互质。因此m+n=80+117=197。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "logarithm",
      "substitution"
    ],
    "answer": "97",
    "version": {
      "ko": {
        "prompt": "양의 실수 b, n이 b≠1이고 다음 두 식을 만족한다. 제곱근은 음이 아닌 실수 제곱근이다.\n√(log_b n)=log_b(n^(3/2)),\nlog_b(n^b/n)=2/9.\nn⁹을 서로소인 양의 정수 j, k에 대해 j/k로 나타낼 때 j+k를 구하여라.",
        "hint": "1. x=log_b n으로 놓고 첫째 식을 √x=(3/2)x로 바꾼다.\n2. y=√x로 놓으면 가능한 x를 빠짐없이 구할 수 있다. 둘째 식으로 불가능한 값을 제외한다.\n3. 둘째 식에서 b를 구하고, n=b^x를 이용하여 n⁹을 계산한다.",
        "working": "1. x=log_b n으로 놓는다. 제곱근이 실수이므로 x≥0이며, 로그의 거듭제곱 법칙에 의해 첫째 식은 √x=(3/2)x이다.\n2. y=√x≥0으로 놓으면 y=(3/2)y², 즉 y(3y−2)=0이다. 따라서 x=0 또는 x=4/9이다. 제곱하지 않고 인수분해했으므로 가능한 값을 모두 구했으며 가짜 해도 생기지 않았다.\n3. 둘째 식은 (b−1)x=2/9이다. x=0이면 왼쪽이 0이 되어 모순이므로 x=4/9이다. 따라서 (b−1)·4/9=2/9에서 b=3/2이다.\n4. 이제 n=b^x=(3/2)^(4/9)로 유일하게 정해진다. 이 값은 양수이고 b는 허용되는 밑이다. 실제로 √x=2/3=(3/2)x이고 (b−1)x=2/9이므로 두 원래 식을 모두 만족한다.\n5. n⁹=(3/2)⁴=81/16이다. 81은 3의 거듭제곱이고 16은 2의 거듭제곱이므로 서로소이다. 따라서 j+k=81+16=97이다."
      },
      "en": {
        "prompt": "Positive real numbers b and n, with b≠1, satisfy the following equations, where the square root is the nonnegative real square root:\n√(log_b n)=log_b(n^(3/2)),\nlog_b(n^b/n)=2/9.\nWrite n⁹=j/k for coprime positive integers j and k. Find j+k.",
        "hint": "1. Set x=log_b n to turn the first equation into √x=(3/2)x.\n2. Substitute y=√x to find all possible values of x, then use the second equation to reject an impossible value.\n3. Determine b from the second equation and evaluate n⁹ using n=b^x.",
        "working": "1. Let x=log_b n. The real square root requires x≥0, and the logarithm power rule turns the first equation into √x=(3/2)x.\n2. Put y=√x≥0. Then y=(3/2)y², so y(3y−2)=0. Thus x=0 or x=4/9. This factorisation finds every possibility without introducing extraneous roots by squaring.\n3. The second equation becomes (b−1)x=2/9. The value x=0 is impossible because it would make the left side zero. Hence x=4/9, and (b−1)·4/9=2/9 gives b=3/2.\n4. Consequently n=b^x=(3/2)^(4/9) is uniquely determined and positive, with an allowed logarithm base. These values satisfy √x=2/3=(3/2)x and (b−1)x=2/9, so they satisfy both original equations.\n5. Therefore n⁹=(3/2)⁴=81/16. Its numerator and denominator are coprime because they are powers of distinct primes. Thus j+k=81+16=97."
      },
      "zh-Hans": {
        "prompt": "正实数b和n满足b≠1以及下列两式，其中平方根取非负实数值：\n√(log_b n)=log_b(n^(3/2))，\nlog_b(n^b/n)=2/9。\n将n⁹写成j/k，其中j、k为互质的正整数。求j+k。",
        "hint": "1. 设x=log_b n，将第一式化为√x=(3/2)x。\n2. 再设y=√x，求出x的所有可能值，并利用第二式排除不合条件的值。\n3. 从第二式求出b，再利用n=b^x计算n⁹。",
        "working": "1. 设x=log_b n。由于平方根必须为实数，x≥0。利用对数的幂法则，第一式化为√x=(3/2)x。\n2. 设y=√x≥0，则y=(3/2)y²，即y(3y−2)=0。因此x=0或x=4/9。这里通过因式分解求解，没有遗漏可能值，也没有因平方而引入增根。\n3. 第二式化为(b−1)x=2/9。若x=0，左边为0，与右边矛盾。因此x=4/9，从而(b−1)·4/9=2/9，解得b=3/2。\n4. 所以n=b^x=(3/2)^(4/9)被唯一确定，且为正数，底数b也符合要求。代回可得√x=2/3=(3/2)x及(b−1)x=2/9，因此两条原式都成立。\n5. n⁹=(3/2)⁴=81/16。81和16分别是不同质数的幂，因此互质。故j+k=81+16=97。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "counting-intersections",
      "combinations",
      "double-counting"
    ],
    "answer": "115",
    "version": {
      "ko": {
        "prompt": "GFIELD의 기하 도안에는 서로 다른 직선 18개가 그려져 있다. 그중 3개는 서로 평행한 한 묶음이고, 다른 4개는 이와 방향이 다른 또 하나의 평행선 묶음이다. 나머지 11개 직선은 서로 평행하지 않으며 앞의 두 묶음의 어느 직선과도 평행하지 않다. 정확히 3개 직선이 지나는 점은 5개, 정확히 4개 직선이 지나는 점은 2개, 정확히 5개 직선이 지나는 점은 1개이다. 6개 이상의 직선이 지나는 점은 없다. 이 도안에서 적어도 두 직선이 만나는 서로 다른 점은 모두 몇 개인가?",
        "hint": "1. 모든 직선 쌍에서 평행한 직선 쌍을 빼면 실제로 만나는 직선 쌍의 수를 얻는다.\n2. 정확히 k개 직선이 지나는 한 점은 직선 쌍 C(k,2)개에 대응한다.\n3. 먼저 정확히 두 직선만 만나는 점의 수를 구한 뒤, 다중 교점은 각각 한 점으로 더한다.",
        "working": "1. 직선 쌍은 모두 C(18,2)=153개이다. 만나지 않는 쌍은 두 평행선 묶음 안에서만 생기므로 C(3,2)+C(4,2)=3+6=9개이다. 따라서 만나는 직선 쌍은 144개이다.\n2. 서로 다른 두 직선은 교점을 최대 하나 갖는다. 정확히 k개 직선이 지나는 점에서는 그중 임의의 두 직선이 그 점에서 만나므로, 그 점은 정확히 C(k,2)개의 직선 쌍을 담당한다.\n3. 주어진 다중 교점이 담당하는 직선 쌍의 수는 5·C(3,2)+2·C(4,2)+C(5,2)=15+12+10=37개이다.\n4. 모든 교점은 정확히 2, 3, 4, 5개 직선이 지나는 점 중 하나이다. 따라서 정확히 두 직선만 만나는 점은 144−37=107개이다. 만나는 직선 쌍은 교점 하나에만 대응하므로 이 계산에는 중복이 없다.\n5. 다중 교점 자체의 수는 5+2+1=8개이다. 따라서 서로 다른 교점의 총수는 107+8=115개이다."
      },
      "en": {
        "prompt": "A GFIELD geometry design contains 18 distinct lines. Three form one family of parallel lines, and four other lines form a second parallel family with a different direction. The remaining 11 lines are pairwise nonparallel and are parallel to none of the lines in either family. There are exactly 5 points incident with exactly 3 lines, exactly 2 points incident with exactly 4 lines, and exactly 1 point incident with exactly 5 lines. No point is incident with 6 or more lines. How many distinct points lie on at least two of the lines?",
        "hint": "1. Subtract parallel pairs from all pairs of lines to count intersecting line pairs.\n2. A point incident with exactly k lines accounts for C(k,2) intersecting pairs.\n3. Find the number of ordinary two-line intersections, then add each higher-multiplicity intersection once.",
        "working": "1. There are C(18,2)=153 pairs of lines. The only parallel pairs lie within the two stated families, giving C(3,2)+C(4,2)=3+6=9 pairs. Thus 144 line pairs intersect.\n2. Two distinct lines have at most one intersection point. At a point incident with exactly k lines, every pair among those lines meets there, so that point accounts for exactly C(k,2) intersecting pairs.\n3. The specified higher-multiplicity points account for 5·C(3,2)+2·C(4,2)+C(5,2)=15+12+10=37 pairs.\n4. Every intersection has multiplicity 2, 3, 4, or 5. Therefore the number of ordinary two-line intersections is 144−37=107. Each intersecting pair belongs to exactly one intersection point, ensuring that the double count neither omits nor repeats a pair.\n5. There are 5+2+1=8 higher-multiplicity points. Counting each as one point gives 107+8=115 distinct intersection points."
      },
      "zh-Hans": {
        "prompt": "GFIELD的一幅几何设计图包含18条不同的直线。其中3条构成一组平行线，另外4条构成方向不同的另一组平行线。其余11条直线两两不平行，也不与前两组中的任何直线平行。图中恰有5个点各通过恰好3条直线，2个点各通过恰好4条直线，以及1个点通过恰好5条直线。没有任何点通过6条或更多直线。图中至少有两条直线相交的不同点共有多少个？",
        "hint": "1. 从所有直线对中减去平行的直线对，求出相交直线对的总数。\n2. 一个恰有k条直线通过的点，对应C(k,2)对相交直线。\n3. 先求只有两条直线通过的交点数，再将每个多线交点各计一次。",
        "working": "1. 共有C(18,2)=153对直线。只有两组平行线内部的直线对不相交，共有C(3,2)+C(4,2)=3+6=9对。因此相交直线共有144对。\n2. 两条不同直线至多有一个交点。一个恰有k条直线通过的点，使这k条直线中的每一对都在该点相交，因此对应恰好C(k,2)对相交直线。\n3. 已知的多线交点对应5·C(3,2)+2·C(4,2)+C(5,2)=15+12+10=37对直线。\n4. 每个交点只可能有2、3、4或5条直线通过。因此只有两条直线通过的交点共有144−37=107个。每对相交直线只对应一个交点，所以此计数没有遗漏或重复。\n5. 多线交点本身共有5+2+1=8个。将每个交点只计一次，得到总数107+8=115。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "prime-factorization",
      "perfect-square",
      "factorial"
    ],
    "answer": "72",
    "version": {
      "ko": {
        "prompt": "10!의 양의 약수 m 중에서 10!/m이 완전제곱수인 것들을 모두 모은 집합을 M이라 하자. S를 M의 모든 원소의 합으로 정의한다. S의 양의 약수는 모두 몇 개인가?",
        "hint": "1. 10!을 소인수분해하고, m의 각 소인수 지수를 문자로 나타낸다.\n2. 10!/m의 지수가 모두 짝수여야 한다는 조건으로 각 지수의 허용값을 정한다.\n3. 허용되는 소인수 거듭제곱들의 합을 곱하여 S를 구한 뒤, S를 소인수분해하여 약수 개수를 센다.",
        "working": "1. 10!의 소인수분해는 2⁸·3⁴·5²·7이다. 따라서 각 양의 약수는 m=2ᵃ3ᵇ5ᶜ7ᵈ로 유일하게 표현되며, 0≤a≤8, 0≤b≤4, 0≤c≤2, 0≤d≤1이다.\n2. 10!/m이 완전제곱수가 될 필요충분조건은 8−a, 4−b, 2−c, 1−d가 모두 짝수인 것이다. 따라서 a∈{0,2,4,6,8}, b∈{0,2,4}, c∈{0,2}, d=1이다. 각 조건은 서로 독립적이다.\n3. 분배법칙과 소인수분해의 유일성에 의해 S=(1+2²+2⁴+2⁶+2⁸)(1+3²+3⁴)(1+5²)·7=341·91·26·7이다. 이 곱의 각 항은 허용되는 m 하나에 정확히 대응한다.\n4. 341=11·31, 91=7·13, 26=2·13이므로 S=2·7²·11·13²·31이다.\n5. S의 양의 약수는 각 소인수의 지수를 독립적으로 선택하여 유일하게 정해진다. 따라서 약수 개수는 (1+1)(2+1)(1+1)(2+1)(1+1)=2·3·2·3·2=72이다."
      },
      "en": {
        "prompt": "Let M be the set of positive divisors m of 10! for which 10!/m is a perfect square. Define S to be the sum of all elements of M. How many positive divisors does S have?",
        "hint": "1. Factorise 10! and represent m using its prime exponents.\n2. Require every exponent in 10!/m to be even, giving independent lists of allowed exponents in m.\n3. Multiply the sums of the allowed prime powers to obtain S, then factorise S and count its divisors.",
        "working": "1. The prime factorisation is 10!=2⁸·3⁴·5²·7. Every positive divisor has a unique representation m=2ᵃ3ᵇ5ᶜ7ᵈ, with 0≤a≤8, 0≤b≤4, 0≤c≤2, and 0≤d≤1.\n2. The quotient 10!/m is a perfect square if and only if 8−a, 4−b, 2−c, and 1−d are all even. Thus a∈{0,2,4,6,8}, b∈{0,2,4}, c∈{0,2}, and d=1. These restrictions are independent.\n3. By the distributive law, S=(1+2²+2⁴+2⁶+2⁸)(1+3²+3⁴)(1+5²)·7=341·91·26·7. Unique prime factorisation ensures that each term in this expansion corresponds to exactly one allowed m.\n4. Since 341=11·31, 91=7·13, and 26=2·13, we obtain S=2·7²·11·13²·31.\n5. A positive divisor of S is uniquely specified by independently choosing each prime exponent from zero to its exponent in S. Hence the divisor count is (1+1)(2+1)(1+1)(2+1)(1+1)=2·3·2·3·2=72."
      },
      "zh-Hans": {
        "prompt": "设M为所有满足以下条件的正整数m所组成的集合：m是10!的因数，且10!/m是完全平方数。设S为M中所有元素的和。S共有多少个正因数？",
        "hint": "1. 将10!分解质因数，并用各质因数的指数表示m。\n2. 要使10!/m为完全平方数，其各质因数的指数都必须是偶数，据此列出m中各指数的允许值。\n3. 将各质因数允许幂次的和相乘得到S，再分解S并计算正因数个数。",
        "working": "1. 10!=2⁸·3⁴·5²·7。每个正因数都唯一写成m=2ᵃ3ᵇ5ᶜ7ᵈ，其中0≤a≤8，0≤b≤4，0≤c≤2，0≤d≤1。\n2. 10!/m是完全平方数，当且仅当8−a、4−b、2−c、1−d全为偶数。因此a∈{0,2,4,6,8}，b∈{0,2,4}，c∈{0,2}，d=1。这些条件互相独立。\n3. 利用分配律，S=(1+2²+2⁴+2⁶+2⁸)(1+3²+3⁴)(1+5²)·7=341·91·26·7。根据质因数分解的唯一性，展开式中的每一项恰好对应一个符合条件的m。\n4. 由于341=11·31，91=7·13，26=2·13，可得S=2·7²·11·13²·31。\n5. S的每个正因数都由各质因数的指数唯一确定，而每个指数可以独立地从0选到S中对应的指数。因此正因数个数为(1+1)(2+1)(1+1)(2+1)(1+1)=2·3·2·3·2=72。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "circle",
      "coordinate-geometry",
      "trigonometric-identity"
    ],
    "answer": "90",
    "version": {
      "ko": {
        "prompt": "반지름이 3인 원에 정사각형 ABCD가 내접하며, 꼭짓점은 원을 따라 A, B, C, D 순서로 놓여 있다. 점 P가 이 원 위를 움직일 때, 3(PA·PC)+4(PB·PD)의 최댓값을 구하여라. 여기서 PA 등은 두 점 사이의 거리이다.",
        "hint": "1. 원의 중심을 원점으로 놓고 정사각형의 꼭짓점을 좌표축 위에 둔다.\n2. P=(3cosθ,3sinθ)로 놓아 PA·PC와 PB·PD를 구한 뒤, 두 곱의 제곱합을 계산한다.\n3. u=PA·PC, v=PB·PD로 놓고 (3u+4v)²≤25(u²+v²)를 이용한다. 등호 조건을 만족하는 P가 실제로 존재하는지도 확인한다.",
        "working": "1. 회전과 평행이동은 거리를 바꾸지 않으므로 A=(3,0), B=(0,3), C=(−3,0), D=(0,−3)으로 놓을 수 있다. 원 위의 모든 점은 P=(3cosθ,3sinθ)로 표현된다.\n2. PA²=18(1−cosθ), PC²=18(1+cosθ)이므로 u=PA·PC=18|sinθ|이다. 마찬가지로 PB²=18(1−sinθ), PD²=18(1+sinθ)이므로 v=PB·PD=18|cosθ|이다.\n3. 따라서 삼각함수 항등식에 의해 u²+v²=18²(sin²θ+cos²θ)=324이다. 이 식은 P의 모든 위치에서 성립한다.\n4. 25(u²+v²)−(3u+4v)²=(4u−3v)²≥0이다. u,v≥0이므로 3u+4v≤√(25·324)=90이다. 등호가 성립할 필요충분조건은 4u=3v이다.\n5. P=(12/5,9/5)를 택하면 원 위의 점이며 cosθ=4/5, sinθ=3/5이다. 이때 u=54/5, v=72/5이므로 4u=3v이고 3u+4v=90이다. 따라서 상한은 실제로 달성되며 최댓값은 90이다."
      },
      "en": {
        "prompt": "Square ABCD is inscribed in a circle of radius 3, with its vertices appearing in the order A, B, C, D around the circle. As P varies over the circle, find the maximum value of 3(PA·PC)+4(PB·PD), where PA and the other symbols denote distances.",
        "hint": "1. Centre the circle at the origin and place the square's vertices on the coordinate axes.\n2. Write P=(3cosθ,3sinθ), calculate the two products of opposite-vertex distances, and find their sum of squares.\n3. With u=PA·PC and v=PB·PD, use (3u+4v)²≤25(u²+v²). Check that a point on the circle attains equality.",
        "working": "1. Rigid motions preserve all distances, so take A=(3,0), B=(0,3), C=(−3,0), and D=(0,−3). Every point on the circle has the form P=(3cosθ,3sinθ).\n2. We have PA²=18(1−cosθ) and PC²=18(1+cosθ), giving u=PA·PC=18|sinθ|. Similarly, PB²=18(1−sinθ) and PD²=18(1+sinθ), so v=PB·PD=18|cosθ|.\n3. The trigonometric identity sin²θ+cos²θ=1 now gives u²+v²=18²=324 for every allowed P.\n4. Since 25(u²+v²)−(3u+4v)²=(4u−3v)²≥0, and u,v≥0, we obtain 3u+4v≤√(25·324)=90. Equality holds if and only if 4u=3v.\n5. The point P=(12/5,9/5) lies on the circle and has cosθ=4/5 and sinθ=3/5. It gives u=54/5 and v=72/5, so the equality condition holds and 3u+4v=90. Thus the bound is attained, proving that the maximum is 90."
      },
      "zh-Hans": {
        "prompt": "正方形ABCD内接于半径为3的圆，四个顶点沿圆周依次为A、B、C、D。点P在圆周上移动。求3(PA·PC)+4(PB·PD)的最大值，其中PA等符号表示两点之间的距离。",
        "hint": "1. 将圆心设为原点，并把正方形的四个顶点放在坐标轴上。\n2. 设P=(3cosθ,3sinθ)，分别计算到两组对角顶点的距离乘积，再求这两个乘积的平方和。\n3. 设u=PA·PC，v=PB·PD，利用(3u+4v)²≤25(u²+v²)。还要验证圆周上确实存在达到等号的点。",
        "working": "1. 平移和旋转不改变距离，因此可设A=(3,0)，B=(0,3)，C=(−3,0)，D=(0,−3)。圆周上每个点都可表示为P=(3cosθ,3sinθ)。\n2. PA²=18(1−cosθ)，PC²=18(1+cosθ)，所以u=PA·PC=18|sinθ|。同理，PB²=18(1−sinθ)，PD²=18(1+sinθ)，所以v=PB·PD=18|cosθ|。\n3. 由恒等式sin²θ+cos²θ=1，得到u²+v²=18²=324。这个关系对所有允许的点P都成立。\n4. 因为25(u²+v²)−(3u+4v)²=(4u−3v)²≥0，且u、v均非负，所以3u+4v≤√(25·324)=90。等号成立当且仅当4u=3v。\n5. 取P=(12/5,9/5)，则P在圆周上，且cosθ=4/5，sinθ=3/5。此时u=54/5，v=72/5，满足4u=3v，并有3u+4v=90。因此上界能够达到，所求最大值为90。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "expected-value",
      "recursive-probability",
      "optimization"
    ],
    "answer": "34",
    "version": {
      "ko": {
        "prompt": "GFIELD가 만든 신호 예측 게임에는 주황 신호 2개와 청록 신호 3개가 들어 있다. 다섯 신호는 가능한 모든 색 배열이 같은 확률이 되도록 섞인다. 플레이어는 다음 신호를 공개하기 직전에 그 색을 예측하며, 공개된 신호는 제거된다. 맞히면 2점, 틀리면 −1점을 받고, 다섯 번 모두 예측해야 한다. 이전에 공개된 신호를 이용하여 전략을 정할 수 있다. 최대로 가능한 총점의 기댓값을 기약분수 m/n으로 나타낼 때, m+n을 구하여라.",
        "hint": "예측 자체는 남은 신호의 구성에 영향을 주지 않는다. 먼저 남은 두 색의 개수에 따른 최대 정답 횟수의 기댓값을 구한 뒤 점수로 환산하여라.",
        "working": "1. 주황 신호 r개, 청록 신호 b개가 남았을 때 앞으로 맞힐 수 있는 횟수의 최대 기댓값을 E(r,b)라 하자. 경계값은 E(r,0)=r, E(0,b)=b이다.\n2. 어떤 색을 예측하든 공개 후의 상태 분포는 같다. 따라서 현재 정답 확률이 더 높은, 개수가 많은 색을 예측하는 것이 최적이다. 각 다음 상태에서도 같은 논리를 적용하므로 이는 전체 게임에 대해서도 최적이다. r,b>0일 때 E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b)이다.\n3. 이 점화식과 색의 대칭성을 이용하면 E(1,1)=3/2, E(1,2)=2/3+[2+2(3/2)]/3=7/3, E(1,3)=3/4+[3+3(7/3)]/4=13/4, E(2,2)=1/2+7/3=17/6을 얻는다.\n4. 따라서 E(2,3)=3/5+[2(13/4)+3(17/6)]/5=18/5이다.\n5. 정답 횟수가 C이면 총점은 2C−(5−C)=3C−5이다. 그러므로 최대 기대 총점은 3(18/5)−5=29/5이다. 이는 기약분수이므로 m+n=29+5=34이다."
      },
      "en": {
        "prompt": "A GFIELD-designed signal prediction game contains two amber signals and three teal signals, shuffled so that every colour sequence is equally likely. Immediately before each signal is revealed, a player predicts its colour; the revealed signal is then removed. A correct prediction earns 2 points and an incorrect prediction earns −1 point. The player must make all five predictions and may use all previous reveals when choosing a prediction. Write the largest possible expected total score as m/n in lowest terms. Find m+n.",
        "hint": "A prediction does not change the remaining signals. First optimise the expected number of correct predictions using the two remaining colour counts, then convert that number into points.",
        "working": "1. Let E(r,b) be the maximum expected number of future correct predictions with r amber and b teal signals remaining. The boundary values are E(r,0)=r and E(0,b)=b.\n2. The distribution of the next state is independent of the prediction. Thus choosing the more numerous colour maximises the immediate success probability without sacrificing future opportunities. Applying this argument at every state proves global optimality. For r,b>0, E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b).\n3. The recurrence and colour symmetry give E(1,1)=3/2, E(1,2)=2/3+[2+2(3/2)]/3=7/3, E(1,3)=3/4+[3+3(7/3)]/4=13/4, and E(2,2)=1/2+7/3=17/6.\n4. Consequently, E(2,3)=3/5+[2(13/4)+3(17/6)]/5=18/5.\n5. If C predictions are correct, the total score is 2C−(5−C)=3C−5. Its largest expectation is therefore 3(18/5)−5=29/5. This fraction is reduced, so m+n=34."
      },
      "zh-Hans": {
        "prompt": "GFIELD设计了一个信号预测游戏：两个橙色信号和三个青色信号随机排列，每一种颜色排列出现的概率相同。每次揭晓下一个信号前，玩家必须预测它的颜色；揭晓后，该信号便被移除。猜对得2分，猜错得−1分。玩家必须完成全部五次预测，并可根据已揭晓的信号调整策略。将总得分的最大期望值写成最简分数m/n，求m+n。",
        "hint": "预测不会改变剩余信号的组成。先用两种颜色的剩余数量，递推求出最多能猜对多少次的期望值，再换算成得分。",
        "working": "1. 设E(r,b)为剩下r个橙色信号和b个青色信号时，未来猜对次数的最大期望值。边界条件为E(r,0)=r及E(0,b)=b。\n2. 不论预测哪种颜色，揭晓后进入各个状态的概率都相同。因此，预测数量较多的颜色能提高本次猜对的概率，又不会影响之后的机会。在每个状态采用这个选择便得到整体最优策略。对于r,b>0，E(r,b)=max(r,b)/(r+b)+[rE(r−1,b)+bE(r,b−1)]/(r+b)。\n3. 利用递推式和两种颜色的对称性，得到E(1,1)=3/2，E(1,2)=2/3+[2+2(3/2)]/3=7/3，E(1,3)=3/4+[3+3(7/3)]/4=13/4，以及E(2,2)=1/2+7/3=17/6。\n4. 所以E(2,3)=3/5+[2(13/4)+3(17/6)]/5=18/5。\n5. 若猜对C次，总得分为2C−(5−C)=3C−5。因此最大期望得分为3(18/5)−5=29/5。这已经是最简分数，故m+n=34。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "modular-arithmetic",
      "chinese-remainder-theorem",
      "casework"
    ],
    "answer": "30",
    "version": {
      "ko": {
        "prompt": "GFIELD의 물품 코드 검사기는 세 자리 양의 정수 n을 입력받는다. r_d를 n을 d로 나눈 나머지라 하자. 검사기는 r_2, r_3, r_4, r_6이 서로 모두 다르고, 동시에 r_5=r_2+r_3이면 코드를 승인한다. 마지막 등식은 합동식이 아니라 정수 사이의 등식이다. 승인되는 세 자리 코드는 몇 개인가?",
        "hint": "r_2가 0인지 1인지에 따라 나누어 r_4와 r_6을 결정하여라. 먼저 법 12의 조건을 구하고, 그다음 법 5의 조건과 결합하여라.",
        "working": "1. r_2=0이면 n은 짝수이다. r_4는 0 또는 2인데 r_2와 달라야 하므로 2이다. r_6은 0,2,4 중 앞의 두 나머지와 달라야 하므로 4이다. n≡2 (mod 4), n≡4 (mod 6)을 합치면 n≡10 (mod 12)이다. 이때 r_3=1이므로 네 나머지는 실제로 모두 다르다.\n2. r_2=1이면 n은 홀수이다. 같은 방식으로 r_4=3, r_6=5가 강제되며, 따라서 n≡11 (mod 12)이다. 이때 r_3=2이므로 역시 네 나머지는 모두 다르다. 두 경우는 모든 정수의 짝홀을 다루므로 빠진 경우가 없다.\n3. 첫 경우에는 r_5=0+1=1이다. n=10+12t를 법 5로 계산하면 2t≡1 (mod 5), 즉 t≡3 (mod 5)이므로 n≡46 (mod 60)이다. 둘째 경우에는 r_5=1+2=3이다. n=11+12t에서 1+2t≡3 (mod 5)이므로 t≡1 (mod 5), 따라서 n≡23 (mod 60)이다. 12와 5는 서로소이므로 각 결합 조건은 법 60에서 정확히 한 부류를 정한다.\n4. 100부터 999까지 중 n≡46 (mod 60)인 수는 106,166,…,946으로 (946−106)/60+1=15개이다. n≡23 (mod 60)인 수는 143,203,…,983으로 (983−143)/60+1=15개이다.\n5. 따라서 승인되는 세 자리 코드는 15+15=30개이다."
      },
      "en": {
        "prompt": "A GFIELD inventory-code checker accepts a three-digit positive integer n. Let r_d be the remainder when n is divided by d. A code is approved precisely when r_2, r_3, r_4, and r_6 are pairwise distinct and r_5=r_2+r_3. The final condition is an equality of integers, not merely a congruence. How many three-digit codes are approved?",
        "hint": "Split into r_2=0 and r_2=1. Determine r_4 and r_6 first, obtain a condition modulo 12, and then combine it with the condition modulo 5.",
        "working": "1. If r_2=0, then n is even. Its remainder modulo 4 must be 2 rather than 0. Its remainder modulo 6 must then be 4 rather than 0 or 2. Combining n≡2 (mod 4) and n≡4 (mod 6) gives n≡10 (mod 12). Here r_3=1, so all four remainders really are distinct.\n2. If r_2=1, then n is odd. Distinctness similarly forces r_4=3 and r_6=5, giving n≡11 (mod 12). Here r_3=2, again producing four distinct remainders. These two parity cases exhaust all possibilities.\n3. In the first case, r_5=0+1=1. Writing n=10+12t gives 2t≡1 (mod 5), so t≡3 (mod 5) and n≡46 (mod 60). In the second case, r_5=1+2=3. Writing n=11+12t gives 1+2t≡3 (mod 5), so t≡1 (mod 5) and n≡23 (mod 60). Since 12 and 5 are coprime, each combined condition determines exactly one class modulo 60.\n4. Between 100 and 999, the numbers congruent to 46 modulo 60 are 106,166,…,946, giving (946−106)/60+1=15 numbers. Those congruent to 23 modulo 60 are 143,203,…,983, giving (983−143)/60+1=15 numbers.\n5. The classes are disjoint, so the number of approved three-digit codes is 15+15=30."
      },
      "zh-Hans": {
        "prompt": "GFIELD的物品编号检查器会检查三位正整数n。设r_d为n除以d所得的余数。只有当r_2、r_3、r_4、r_6两两不同，并且r_5=r_2+r_3时，编号才会获批。最后一个条件是整数之间的等式，而不只是同余关系。共有多少个三位编号会获批？",
        "hint": "按r_2=0和r_2=1分类，先确定r_4与r_6，得到模12的条件，再与模5的条件结合。",
        "working": "1. 若r_2=0，则n为偶数。r_4只能是0或2，但不能与r_2相同，所以r_4=2。r_6只能是0、2或4，又不能等于前两个余数，所以r_6=4。联立n≡2 (mod 4)和n≡4 (mod 6)，得到n≡10 (mod 12)。此时r_3=1，四个余数确实两两不同。\n2. 若r_2=1，则n为奇数。同理，必须有r_4=3及r_6=5，因此n≡11 (mod 12)。此时r_3=2，四个余数也两两不同。这两个奇偶情况已涵盖所有可能。\n3. 第一种情况要求r_5=0+1=1。令n=10+12t，则2t≡1 (mod 5)，所以t≡3 (mod 5)，进而n≡46 (mod 60)。第二种情况要求r_5=1+2=3。令n=11+12t，则1+2t≡3 (mod 5)，所以t≡1 (mod 5)，进而n≡23 (mod 60)。由于12与5互质，每组条件在模60下恰好确定一个剩余类。\n4. 在100至999之间，模60余46的数为106、166、…、946，共(946−106)/60+1=15个。模60余23的数为143、203、…、983，共(983−143)/60+1=15个。\n5. 两类互不重叠，所以获批的三位编号共有15+15=30个。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "rhombus",
      "incircle-incenter-and-inradius",
      "coordinate-geometry"
    ],
    "answer": "500",
    "version": {
      "ko": {
        "prompt": "GFIELD의 기하 설계에서 ABCD는 꼭짓점이 차례대로 놓인 마름모이고, ∠DAB는 예각이다. 그 내접원 위의 점 P에서 직선 AB, CD, AD까지의 수직거리는 각각 18, 2, 10이다. 마름모 ABCD의 넓이를 구하여라.",
        "hint": "평행한 두 변 사이의 거리는 P에서 두 직선까지의 거리의 합이다. 내접원의 중심을 원점으로 놓고, AD를 단위 법선벡터를 이용한 접선 방정식으로 나타내어라.",
        "working": "1. P는 마름모 안에 있으므로 평행선 AB와 CD 사이의 거리는 18+2=20이다. 내접원은 이 두 직선에 모두 접하므로 반지름은 10이다. 중심을 원점으로 두고 AB를 y=−10, CD를 y=10으로 놓는다. A에서 B로 향하는 방향을 x축의 양의 방향으로 잡는다.\n2. P에서 AB까지의 거리가 18이므로 P의 y좌표는 8이다. 또한 P는 x²+y²=100 위에 있으므로 P=(±6,8)이다.\n3. α=∠DAB라 하자. 0<α<90°이고 AD는 내접원의 왼쪽 접선이므로 그 방정식은 x sinα−y cosα=−10이다. 마름모 내부에서는 x sinα−y cosα+10≥0이고 법선벡터의 길이는 1이다. 따라서 P에서 AD까지의 거리 조건은 x_P sinα−8cosα+10=10, 즉 x_P sinα=8cosα이다.\n4. sinα와 cosα가 모두 양수이므로 x_P=6이어야 한다. 따라서 tanα=4/3이고 sinα=4/5이다. 예각에서 tan은 일대일이므로 가능한 각도는 유일하다.\n5. 한 변의 길이를 s라 하면 높이 20=s sinα이므로 s=25이다. 따라서 넓이는 25·20=500이다. 이 각도와 변 길이는 실제 마름모를 정하며, 점 (6,8)은 내접원 위에서 주어진 세 거리를 모두 만족하므로 조건은 실현 가능하다."
      },
      "en": {
        "prompt": "In a GFIELD geometry design, ABCD is a rhombus with its vertices named consecutively and with ∠DAB acute. A point P on its incircle has perpendicular distances 18, 2, and 10 from the lines AB, CD, and AD, respectively. Find the area of ABCD.",
        "hint": "The distance between the parallel sides is the sum of the two given distances from P. Centre the incircle at the origin and express the tangent AD using a unit normal vector.",
        "working": "1. Since P is inside the rhombus, the distance between AB and CD is 18+2=20. The incircle touches both lines, so its radius is 10. Put its centre at the origin, take AB to be y=−10 and CD to be y=10, and orient the positive x-axis from A towards B.\n2. The distance from P to AB is 18, so P has y-coordinate 8. Because P lies on x²+y²=100, its coordinates are P=(±6,8).\n3. Set α=∠DAB, where 0<α<90°. The left tangent AD has equation x sinα−y cosα=−10. Inside the rhombus, x sinα−y cosα+10≥0, and the normal vector has length 1. Thus the distance condition for AD gives x_P sinα−8cosα+10=10, or x_P sinα=8cosα.\n4. Both sine and cosine are positive, so x_P must equal 6. Hence tanα=4/3 and sinα=4/5. Since tangent is one-to-one on acute angles, the angle is uniquely determined.\n5. If the side length is s, the height satisfies 20=s sinα, giving s=25. The area is therefore 25·20=500. These dimensions construct a rhombus, and (6,8) lies on its incircle with all three required distances, so the conditions are also attainable."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的一项几何设计中，ABCD是顶点依次排列的菱形，且∠DAB为锐角。点P位于菱形的内切圆上，它到直线AB、CD、AD的垂直距离依次为18、2、10。求菱形ABCD的面积。",
        "hint": "P到两条平行边所在直线的距离之和，就是两条平行线之间的距离。以内切圆圆心为原点，并用单位法向量写出切线AD的方程。",
        "working": "1. P在菱形内部，所以AB与CD之间的距离为18+2=20。内切圆同时与这两条直线相切，故半径为10。将圆心设为原点，令AB为y=−10，CD为y=10，并令从A到B的方向为x轴正方向。\n2. P到AB的距离为18，因此P的纵坐标为8。又因P在圆x²+y²=100上，所以P=(±6,8)。\n3. 设α=∠DAB，其中0<α<90°。左侧切线AD的方程为x sinα−y cosα=−10。菱形内部满足x sinα−y cosα+10≥0，而法向量的长度为1。因此P到AD的距离条件给出x_P sinα−8cosα+10=10，即x_P sinα=8cosα。\n4. sinα和cosα均为正数，所以x_P只能是6。于是tanα=4/3，sinα=4/5。正切函数在锐角范围内是一一对应的，因此角度被唯一确定。\n5. 设边长为s，则高满足20=s sinα，解得s=25。因此面积为25·20=500。用这个角度和边长确实能构成菱形，而点(6,8)在其内切圆上并满足三个距离条件，所以这些条件可以实现。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "polynomial",
      "vietas-formulas",
      "casework"
    ],
    "answer": "42",
    "version": {
      "ko": {
        "prompt": "GFIELD의 정수 입력 보정 모형은 p(x)=x³+ax²+bx+c이다. 여기서 a,b,c는 정수이고 −6≤a≤6, −6≤b≤6, 0≤c≤6이다. 모형은 p(0)≤p(1)을 만족해야 하며, 방정식 p(n)=p(1)을 만족하는 정수 n은 정확히 두 개여야 한다. 이러한 다항식 p는 몇 개인가?",
        "hint": "p(x)−p(1)을 x−1로 나누어라. 남은 이차식에 정수근이 하나 있으면 다른 근도 정수이다. 서로 다른 정수해가 정확히 두 개가 되는 근의 중복 형태를 분류하여라.",
        "working": "1. p(x)−p(1)=(x−1)q(x)이며 q(x)=x²+(a+1)x+(a+b+1)이다. 항상 정수해 n=1이 있으므로 q에는 1과 다른 정수근 k가 정확히 하나 있어야 한다. q는 정수계수의 최고차항 계수가 1인 이차식이므로 한 정수근이 있으면 다른 근도 정수이다. 따라서 q의 근은 {1,k}이거나 {k,k}이며 k≠1이다. 이 두 경우는 서로 겹치지 않는다.\n2. 첫 경우 q(x)=(x−1)(x−k)이다. 계수를 비교하면 a=−k−2, b=2k+1이다. −6≤a≤6에서 −8≤k≤4이고, −6≤b≤6에서 정수 k는 −3≤k≤2이다. 또한 p(1)−p(0)=a+b+1=k≥0이어야 한다. k=1을 제외하면 k=0,2의 두 가지가 남는다.\n3. 둘째 경우 q(x)=(x−k)²이다. 계수를 비교하면 a=−2k−1, b=k²+2k=(k+1)²−1이다. a의 범위에서 정수 k는 −3≤k≤2이다. b의 하한은 자동으로 만족하고, 상한은 (k+1)²≤7이므로 −3≤k≤1이다.\n4. 둘째 경우 p(1)−p(0)=k²≥0은 자동으로 만족한다. k=1을 제외하면 k=−3,−2,−1,0의 네 가지이다. 각 경우의 인수분해는 정수해가 정확히 1과 k임을 보이므로 모든 후보가 실제로 조건을 만족한다.\n5. 따라서 가능한 (a,b)는 2+4=6쌍이다. 같은 경우 안에서는 k가 a를 결정하므로 중복이 없고, 두 경우는 이차식의 근 구조가 달라 겹치지 않는다. c는 방정식과 부등식에서 소거되므로 각 쌍마다 0부터 6까지 7가지가 모두 가능하다. 총 다항식 수는 6·7=42이다."
      },
      "en": {
        "prompt": "A GFIELD integer-input calibration model has the form p(x)=x³+ax²+bx+c, where a,b,c are integers satisfying −6≤a≤6, −6≤b≤6, and 0≤c≤6. The model must satisfy p(0)≤p(1), and exactly two integers n must satisfy p(n)=p(1). How many polynomials p meet these requirements?",
        "hint": "Factor x−1 out of p(x)−p(1). If the remaining monic integer quadratic has one integer root, its other root is also an integer. Classify the root multiplicities that leave exactly two distinct integer solutions.",
        "working": "1. We have p(x)−p(1)=(x−1)q(x), where q(x)=x²+(a+1)x+(a+b+1). Since n=1 is always a solution, q must have exactly one distinct integer root k other than 1. A monic integer quadratic with one integer root has a second integer root. Thus its roots must be {1,k} or {k,k}, with k≠1. These cases are disjoint.\n2. In the first case, q(x)=(x−1)(x−k). Comparing coefficients gives a=−k−2 and b=2k+1. The bound on a gives −8≤k≤4, while the bound on b restricts integer k to −3≤k≤2. The additional condition is p(1)−p(0)=a+b+1=k≥0. Excluding k=1 leaves k=0,2, giving two pairs.\n3. In the second case, q(x)=(x−k)². Comparing coefficients gives a=−2k−1 and b=k²+2k=(k+1)²−1. The bound on a restricts integer k to −3≤k≤2. The lower bound on b is automatic, and its upper bound gives (k+1)²≤7, hence −3≤k≤1.\n4. Here p(1)−p(0)=k²≥0 is automatic. Excluding k=1 leaves k=−3,−2,−1,0, giving four pairs. In both cases the factorizations show that the integer solutions are exactly 1 and k, so every retained candidate works.\n5. There are 2+4=6 possible pairs (a,b). Within either case, a determines k, preventing duplication; the two cases have different quadratic root patterns. The coefficient c cancels from both requirements, so each pair permits all seven choices c=0,1,…,6. The total is 6·7=42."
      },
      "zh-Hans": {
        "prompt": "GFIELD的整数输入校准模型为p(x)=x³+ax²+bx+c，其中a、b、c均为整数，且−6≤a≤6、−6≤b≤6、0≤c≤6。模型必须满足p(0)≤p(1)，并且恰好有两个整数n满足p(n)=p(1)。符合要求的多项式p共有多少个？",
        "hint": "先从p(x)−p(1)中提出因式x−1。剩下的是首一整系数二次式；它若有一个整数根，另一个根也必为整数。分类讨论哪些重根结构会使整数解恰好有两个。",
        "working": "1. p(x)−p(1)=(x−1)q(x)，其中q(x)=x²+(a+1)x+(a+b+1)。n=1必定是解，因此q必须恰好有一个不同于1的整数根k。首一整系数二次式若有一个整数根，另一个根也为整数。所以q的两个根只能是{1,k}或{k,k}，其中k≠1。这两种情况互不重叠。\n2. 第一种情况为q(x)=(x−1)(x−k)。比较系数得a=−k−2、b=2k+1。a的范围给出−8≤k≤4，而b的范围将整数k限制为−3≤k≤2。另外，p(1)−p(0)=a+b+1=k≥0。排除k=1后，只剩k=0、2，共两组。\n3. 第二种情况为q(x)=(x−k)²。比较系数得a=−2k−1、b=k²+2k=(k+1)²−1。a的范围将整数k限制为−3≤k≤2。b的下限自动成立，上限则要求(k+1)²≤7，因此−3≤k≤1。\n4. 此时p(1)−p(0)=k²≥0自动成立。排除k=1后，剩下k=−3、−2、−1、0，共四组。两种情况的因式分解都说明整数解恰好是1与k，因此保留下来的每个候选都符合要求。\n5. 所以(a,b)共有2+4=6组。在同一种情况中，a能唯一确定k，不会重复；两种情况的二次式根结构不同，也不会重叠。c在两个条件中均被消去，所以每组都允许c=0、1、…、6这七个值。总数为6·7=42。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "floor-and-ceiling-functions",
      "summation",
      "modular-arithmetic"
    ],
    "answer": "50",
    "version": {
      "ko": {
        "prompt": "GFIELD의 정수 반올림 실험에서 양의 정수 보정값 a에 대한 출력값을 U(a)=Σ_{n=1}^{52}⌊(n²−an)/7⌋로 정의한다. 여기서 ⌊x⌋는 x 이하인 가장 큰 정수이다. 허용되는 보정값은 −20≤U(a)≤0을 만족해야 한다. 허용되는 a가 유일함을 보이고, 그 a에 대하여 a−U(a)를 구하여라.",
        "hint": "먼저 바닥함수를 없앤 합이 0이 되는 a를 찾아라. 다른 정수 a는 바닥함수 오차의 전체 범위만으로 배제할 수 있다. 남은 합은 법 7의 최소 비음수 나머지로 계산하여라.",
        "working": "1. Σn=52·53/2=1378이고 Σn²=52·53·105/6=48230=35·1378이다. 따라서 바닥함수를 없앤 합은 F(a)=Σ(n²−an)/7=(35−a)1378/7이며, a=35에서 0이다.\n2. 각 실수 t에 대해 t−1<⌊t⌋≤t이므로 F(a)−52<U(a)≤F(a)이다. a≤34이면 U(a)>1378/7−52=1014/7>0이다. a≥36이면 U(a)≤−1378/7<−20이다. 따라서 허용될 수 있는 정수는 a=35뿐이다.\n3. a=35일 때 n²−35n은 법 7에서 n²과 같다. n≡1,2,3,4,5,6,0 (mod 7)에 대한 최소 비음수 나머지는 차례대로 1,4,2,2,4,1,0이며 한 주기의 합은 14이다. 52=7·7+3이므로 나머지의 전체 합은 7·14+(1+4+2)=105이다.\n4. 각 항에서 나머지를 빼고 7로 나누면 정확히 바닥값이 된다. 분자들의 합은 F(35)=0에 의해 0이므로 U(35)=(0−105)/7=−15이다. 이는 허용 범위에 있으므로 a=35는 실제로 유일한 허용값이다. 따라서 a−U(a)=35−(−15)=50이다."
      },
      "en": {
        "prompt": "In a GFIELD integer-rounding experiment, a positive integer calibration value a produces U(a)=Σ_{n=1}^{52}⌊(n²−an)/7⌋, where ⌊x⌋ is the greatest integer not exceeding x. A calibration value is acceptable when −20≤U(a)≤0. Prove that exactly one acceptable a exists, and find a−U(a) for that value.",
        "hint": "First make the sum without floors equal to zero. Bound the total floor error to eliminate every other integer a, then compute the remaining sum using least nonnegative residues modulo 7.",
        "working": "1. We have Σn=52·53/2=1378 and Σn²=52·53·105/6=48230=35·1378. Thus the sum without floors is F(a)=Σ(n²−an)/7=(35−a)1378/7, which vanishes at a=35.\n2. Since t−1<⌊t⌋≤t for every real t, we have F(a)−52<U(a)≤F(a). If a≤34, then U(a)>1378/7−52=1014/7>0. If a≥36, then U(a)≤−1378/7<−20. Therefore a=35 is the only integer that could be acceptable.\n3. At a=35, the numerator n²−35n is congruent to n² modulo 7. For n≡1,2,3,4,5,6,0 (mod 7), its least nonnegative residues are 1,4,2,2,4,1,0, whose sum is 14. Since 52=7·7+3, the total residue sum is 7·14+(1+4+2)=105.\n4. Subtracting the least nonnegative residue from each numerator and dividing by 7 gives its floor exactly. The numerators sum to zero because F(35)=0, so U(35)=(0−105)/7=−15. This lies in the required interval, proving existence as well as uniqueness. Finally, a−U(a)=35−(−15)=50."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的一项整数取整实验中，正整数校准值a对应的输出为U(a)=Σ_{n=1}^{52}⌊(n²−an)/7⌋，其中⌊x⌋表示不大于x的最大整数。若−20≤U(a)≤0，则校准值合格。证明合格的a恰好有一个，并求该值对应的a−U(a)。",
        "hint": "先找出使去掉取整符号后的总和为0的a。利用全部取整误差的范围排除其余整数a，再用模7的最小非负余数计算剩下的总和。",
        "working": "1. Σn=52·53/2=1378，而Σn²=52·53·105/6=48230=35·1378。因此，去掉取整符号后的总和为F(a)=Σ(n²−an)/7=(35−a)1378/7，在a=35时等于0。\n2. 对任意实数t，都有t−1<⌊t⌋≤t，所以F(a)−52<U(a)≤F(a)。若a≤34，则U(a)>1378/7−52=1014/7>0；若a≥36，则U(a)≤−1378/7<−20。因此，唯一可能合格的整数是a=35。\n3. 当a=35时，分子n²−35n与n²模7同余。对于n≡1、2、3、4、5、6、0 (mod 7)，最小非负余数依次为1、4、2、2、4、1、0，每个周期的和为14。由于52=7·7+3，全部余数的和为7·14+(1+4+2)=105。\n4. 每个分子减去其最小非负余数后再除以7，正好得到相应的向下取整值。由F(35)=0可知分子总和为0，所以U(35)=(0−105)/7=−15。它在规定范围内，故合格值确实存在且唯一。最后，a−U(a)=35−(−15)=50。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "subsets",
      "fibonacci",
      "casework"
    ],
    "answer": "51",
    "version": {
      "ko": {
        "prompt": "GFIELD 전시장의 일렬로 놓인 부스 8개에 왼쪽부터 1번부터 8번까지 번호를 붙였다. 일부 부스를 골라 조명을 켜려고 한다. 이웃한 두 부스가 모두 켜져 있는 곳은 정확히 한 쌍이어야 하며, 양 끝 부스인 1번과 8번 중 적어도 하나는 켜져 있어야 한다. 가능한 부스 선택 방법은 몇 가지인가? 세 부스가 연속으로 켜져 있으면 이웃한 쌍이 두 개 생긴 것으로 센다.",
        "hint": "먼저 끝 부스 조건을 무시하자. 유일하게 함께 켜진 이웃 쌍을 {k,k+1}로 고정하면 그 양옆 부스는 꺼져야 한다. 남은 두 구간에서는 이웃하지 않는 부스들을 독립적으로 고른다. 마지막에 양 끝이 모두 꺼진 경우를 빼자.",
        "working": "1. 길이 m인 일렬 구간에서 이웃한 부스를 함께 고르지 않는 방법 수를 H_m이라 하자. 마지막 부스를 고르지 않으면 H_{m-1}가지, 고르면 바로 앞 부스를 제외하므로 H_{m-2}가지이다. 따라서 H_m=H_{m-1}+H_{m-2}, H_0=1, H_1=2이다. F_1=F_2=1인 피보나치 수를 쓰면 H_m=F_{m+2}이다.\n2. n개 부스에서 유일한 이웃 쌍이 {k,k+1}이라고 하자. 존재하는 경우 k−1번과 k+2번은 반드시 꺼져야 한다. 남은 왼쪽과 오른쪽 구간에서는 각각 이웃하지 않게 고르므로 방법 수는 F_k F_{n-k}이다. 쌍이 끝에 붙어 있으면 그쪽 구간은 비어 있고 방법 수는 1이며, 이 공식도 그대로 맞는다.\n3. 끝 부스 조건을 무시한 8개 부스의 경우는 k=1,...,7에 대해 합하여 13+8+10+9+10+8+13=71가지이다. 각 선택에는 유일한 이웃 쌍이 있으므로 이 경우들은 서로 겹치지 않고 모든 선택을 포함한다.\n4. 양 끝 부스가 모두 꺼진 선택은 가운데 6개 부스에서 정확히 한 이웃 쌍을 만드는 선택과 일대일로 대응한다. 같은 계산으로 그 수는 5+3+4+3+5=20이다.\n5. 따라서 적어도 한 끝 부스가 켜진 선택은 71−20=51가지이다."
      },
      "en": {
        "prompt": "Eight display booths in a GFIELD exhibition stand in a row, labelled 1 through 8 from left to right. A selection of booths will be illuminated. Exactly one pair of neighbouring booths must both be illuminated, and at least one of the two end booths, 1 and 8, must be illuminated. How many selections are possible? Three consecutive illuminated booths count as two illuminated neighbouring pairs.",
        "hint": "First ignore the end-booth requirement. Fix the unique illuminated neighbouring pair {k,k+1}; its immediate neighbours must be unlit. Choose nonadjacent booths independently in the two remaining blocks. Finally subtract selections with both ends unlit.",
        "working": "1. Let H_m count selections from a row of m booths with no neighbouring booths selected. Omitting the last booth gives H_{m-1} choices; selecting it forces its predecessor to be omitted and gives H_{m-2}. Thus H_m=H_{m-1}+H_{m-2}, with H_0=1 and H_1=2. For Fibonacci numbers F_1=F_2=1, this means H_m=F_{m+2}.\n2. Suppose the unique selected neighbouring pair in a row of n booths is {k,k+1}. Booths k−1 and k+2, when present, must be omitted. The remaining left and right blocks contribute F_k and F_{n-k} choices independently. If the pair touches an end, the empty block contributes 1, which agrees with the formula.\n3. For eight booths, summing over k=1,...,7 gives 13+8+10+9+10+8+13=71. Every selection has exactly one designated neighbouring pair, so these cases are exhaustive and disjoint.\n4. Selections with both end booths unlit correspond bijectively to selections on the middle six booths with exactly one selected neighbouring pair. Their number is 5+3+4+3+5=20.\n5. Subtracting these forbidden selections gives 71−20=51."
      },
      "zh-Hans": {
        "prompt": "GFIELD 展览区有8个展位排成一行，从左到右编号为1至8。现要选一些展位亮灯。要求恰好有一对相邻展位同时亮灯，并且两端的1号和8号展位中至少一个亮灯。共有多少种选择？若连续三个展位亮灯，应算作出现两对同时亮灯的相邻展位。",
        "hint": "先不考虑两端的条件。固定唯一同时亮灯的相邻展位为{k,k+1}，它们外侧紧邻的展位必须不亮灯。剩下的左右两段可分别选择互不相邻的展位。最后减去两端都不亮灯的情况。",
        "working": "1. 设H_m为从连续m个展位中选择互不相邻展位的方法数。若不选最后一个，有H_{m-1}种；若选最后一个，就不能选倒数第二个，有H_{m-2}种。因此H_m=H_{m-1}+H_{m-2}，且H_0=1、H_1=2。设斐波那契数F_1=F_2=1，则H_m=F_{m+2}。\n2. 在n个展位中，若唯一同时亮灯的相邻展位是{k,k+1}，则存在的第k−1和第k+2个展位必须不亮灯。剩下左右两段可独立选择，方法数为F_k F_{n-k}。若这一对靠着端点，空的一段有1种选择，也符合此公式。\n3. 对8个展位，将k=1,...,7的结果相加，得到13+8+10+9+10+8+13=71。每个合格选择都有唯一的相邻亮灯对，所以这些情况没有重复，也没有遗漏。\n4. 两端都不亮灯的选择，与中间6个展位中恰有一对相邻展位同时亮灯的选择一一对应。其数量为5+3+4+3+5=20。\n5. 因此，至少一端亮灯的选择共有71−20=51种。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "equilateral-triangle",
      "vivianis-theorem",
      "vector",
      "trigonometry"
    ],
    "answer": "12",
    "version": {
      "ko": {
        "prompt": "GFIELD의 삼각형 광학 모형 ABC는 정삼각형이다. D는 변 AB 위에서 AD=AB/4를 만족하고, E와 F는 각각 BC와 CA의 중점이다. 내부의 점 P에 대하여 ∠BDP=∠CEP=∠AFP=θ이고 0°<θ<90°라고 한다. tan²θ의 값을 구하여라.",
        "hint": "AB, BC, CA 방향의 단위벡터를 사용하자. 각 출발점에서 P로 가는 벡터의 변 방향 성분은 해당 변까지의 수직거리의 cotθ배이다. 세 식을 더하면 단위벡터의 합은 0이 되고, 수직거리의 합에는 비비아니 정리를 적용할 수 있다.",
        "working": "1. 닮음으로 AB=1이라 놓고 A=(0,0), B=(1,0), C=(1/2,√3/2)로 잡자. AB, BC, CA 방향의 단위벡터는 각각 u_1=(1,0), u_2=(−1/2,√3/2), u_3=(−1/2,−√3/2)이며 합은 0이다. 또한 D=(1/4,0), E=(3/4,√3/4), F=(1/4,√3/4)이다.\n2. P에서 해당 변까지의 수직거리를 h_1,h_2,h_3, c=cotθ라 하자. P가 내부에 있고 세 각이 예각이므로 (P−D)·u_1=ch_1, (P−E)·u_2=ch_2, (P−F)·u_3=ch_3이다. 비비아니 정리에 따라 h_1+h_2+h_3=√3/2이다. 이는 P와 세 변으로 만든 삼각형의 넓이를 더해도 얻어진다.\n3. 세 성분식을 더하면 왼쪽은 −(D·u_1+E·u_2+F·u_3)=−(1/4+0−1/2)=1/4이다. 따라서 c√3/2=1/4, 즉 c=1/(2√3)이고 tan²θ=12이다.\n4. 실제로 조건을 만족하는 P가 있는지도 확인하자. P=(x,y)라 하면 앞의 첫 두 성분식은 x=1/4+y/(2√3), −x+7y/√3=1이 된다. 두 직선은 평행하지 않으며 유일한 교점은 P=(9/26,5√3/26)이다.\n5. 이 점의 세 수직거리는 차례로 (5√3/26,6√3/26,2√3/26)이고 모두 양수이므로 P는 내부에 있다. 세 변 방향 성분은 (5/52,6/52,2/52)로, 각각 해당 수직거리의 1/(2√3)배이다. 따라서 세 각 조건이 모두 성립한다. 존재성과 유일성이 확인되었으며 답은 12이다."
      },
      "en": {
        "prompt": "A GFIELD optical model uses an equilateral triangle ABC. Point D lies on AB with AD=AB/4, while E and F are the midpoints of BC and CA, respectively. An interior point P satisfies ∠BDP=∠CEP=∠AFP=θ, where 0°<θ<90°. Find tan²θ.",
        "hint": "Use unit vectors along AB, BC, and CA. The component of each vector from D, E, or F to P along its corresponding side equals the perpendicular distance to that side times cotθ. Add the three relations, using cancellation of the side unit vectors and Viviani’s theorem.",
        "working": "1. By scaling, take A=(0,0), B=(1,0), and C=(1/2,√3/2). Unit vectors along AB, BC, and CA are u_1=(1,0), u_2=(−1/2,√3/2), and u_3=(−1/2,−√3/2); their sum is zero. The marked points are D=(1/4,0), E=(3/4,√3/4), and F=(1/4,√3/4).\n2. Let h_1,h_2,h_3 be the perpendicular distances from P to the corresponding sides, and set c=cotθ. Since P is interior and the three angles are acute, (P−D)·u_1=ch_1, (P−E)·u_2=ch_2, and (P−F)·u_3=ch_3. Viviani’s theorem gives h_1+h_2+h_3=√3/2; equivalently, add the areas of the three triangles with vertex P and bases AB, BC, and CA.\n3. Adding the component equations makes their left side −(D·u_1+E·u_2+F·u_3)=−(1/4+0−1/2)=1/4. Thus c√3/2=1/4, giving c=1/(2√3) and tan²θ=12.\n4. To verify existence, write P=(x,y). For this value of c, the first two component equations become x=1/4+y/(2√3) and −x+7y/√3=1. These nonparallel lines have the unique intersection P=(9/26,5√3/26).\n5. At this point the perpendicular distances are (5√3/26,6√3/26,2√3/26), all positive, so P is interior. The corresponding along-side components are (5/52,6/52,2/52), each equal to its distance times 1/(2√3). All three angle conditions therefore hold. This establishes existence and uniqueness and confirms the answer 12."
      },
      "zh-Hans": {
        "prompt": "GFIELD 的一个光学模型采用等边三角形ABC。点D在AB上，且AD=AB/4；E和F分别是BC和CA的中点。内部一点P满足∠BDP=∠CEP=∠AFP=θ，其中0°<θ<90°。求tan²θ。",
        "hint": "取沿AB、BC、CA方向的单位向量。从D、E、F指向P的向量，沿相应边的分量等于P到该边的垂直距离乘以cotθ。将三个关系相加，利用三个单位向量之和为零，以及维维亚尼定理。",
        "working": "1. 利用相似性，设A=(0,0)、B=(1,0)、C=(1/2,√3/2)。沿AB、BC、CA的单位向量分别为u_1=(1,0)、u_2=(−1/2,√3/2)、u_3=(−1/2,−√3/2)，三者之和为零。此外，D=(1/4,0)、E=(3/4,√3/4)、F=(1/4,√3/4)。\n2. 设P到对应三边的垂直距离为h_1、h_2、h_3，并令c=cotθ。由于P在内部且三个角均为锐角，有(P−D)·u_1=ch_1、(P−E)·u_2=ch_2、(P−F)·u_3=ch_3。由维维亚尼定理，h_1+h_2+h_3=√3/2；也可将以P为顶点、三边为底的三个三角形面积相加得到此式。\n3. 将三个分量关系相加，左边为−(D·u_1+E·u_2+F·u_3)=−(1/4+0−1/2)=1/4。因此c√3/2=1/4，得c=1/(2√3)，所以tan²θ=12。\n4. 还须验证这样的P确实存在。设P=(x,y)，代入所得c值，前两个分量关系化为x=1/4+y/(2√3)及−x+7y/√3=1。这两条不平行的直线有唯一交点P=(9/26,5√3/26)。\n5. 此点到三边的垂直距离依次为(5√3/26,6√3/26,2√3/26)，均为正，因此P在内部。对应的沿边分量为(5/52,6/52,2/52)，分别等于相应垂直距离的1/(2√3)倍。因此三个角的条件全部成立，存在性与唯一性均已验证，答案为12。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "vector",
      "determinant",
      "volume"
    ],
    "answer": "130",
    "version": {
      "ko": {
        "prompt": "GFIELD 입체 제작실에서 여섯 면이 모두 합동인 마름모인 비퇴화 평행육면체를 만든다. 각 마름모의 두 대각선 길이는 √14와 √6이다. 가능한 서로 다른 부피들의 집합을 S라 할 때, S의 모든 원소 V에 대한 V²의 합을 구하여라. 같은 부피를 갖는 입체는 여러 번 세지 않는다.",
        "hint": "한 꼭짓점에서 나가는 세 모서리 벡터의 길이 제곱과 내적을 대각선으로부터 구하자. 벡터 방향을 뒤집어도 부피는 변하지 않는다. 내적 부호 세 개의 곱에 따라 그람 행렬을 두 가지 표준형으로 정리할 수 있다.",
        "working": "1. 한 꼭짓점의 모서리 벡터를 u,v,w라 하자. 모든 면이 주어진 마름모이므로 세 모서리의 길이는 같다. 대각선 공식 |u+v|²+|u−v|²=2(|u|²+|v|²)에 따라 각 모서리 길이의 제곱은 (14+6)/4=5이다. 또한 |u+v|²−|u−v|²=4u·v이므로 각 쌍의 내적은 +2 또는 −2이다.\n2. 모서리 벡터 하나의 부호를 바꾸면 관련된 내적 두 개의 부호가 바뀌므로 세 내적 부호의 곱은 보존된다. 그 곱을 σ라 하자. u는 그대로 두고 v,w의 부호를 적절히 정하면 u·v=u·w=2σ로 만들 수 있다. 부호 곱이 여전히 σ이므로 v·w도 2σ이다. 따라서 모든 경우는 공통 내적 d=2 또는 d=−2인 경우로 환원된다. 이러한 부호 변경은 부피의 절댓값을 바꾸지 않는다.\n3. 그람 행렬 G는 대각 성분이 5이고 비대각 성분이 d이다. 즉 G=(5−d)I+dJ이며, J는 모든 성분이 1인 3×3 행렬이다. (1,1,1) 방향의 고윳값은 5+2d이고 그에 수직인 두 방향의 고윳값은 5−d이다. 따라서 V²=det G=(5+2d)(5−d)²이다.\n4. d=2이면 고윳값이 9,3,3이므로 V²=81이다. d=−2이면 고윳값이 1,7,7이므로 V²=49이다. 두 행렬은 양의 정부호이므로 실제로 독립인 세 실수 벡터의 그람 행렬로 실현된다. 각 면의 대각선 제곱은 10±4, 즉 14와 6이므로 두 경우 모두 조건에 맞는 입체가 존재한다.\n5. 부호 분류가 모든 가능성을 포함하므로 서로 다른 부피는 정확히 9와 7이다. 요구한 합은 81+49=130이다."
      },
      "en": {
        "prompt": "A GFIELD fabrication workshop constructs nondegenerate parallelepipeds whose six faces are congruent rhombi. Each face has diagonals of lengths √14 and √6. Let S be the set of distinct possible volumes. Find the sum of V² over all V in S, counting each volume only once.",
        "hint": "Recover the squared edge length and pairwise dot products from the face diagonals. Reversing edge vectors preserves volume. Classify the Gram matrices using the product of the three dot-product signs.",
        "working": "1. Let u,v,w be the three edge vectors from one vertex. Since every face is a rhombus, all three edges have equal length. The identity |u+v|²+|u−v|²=2(|u|²+|v|²) gives their common squared length as (14+6)/4=5. Also, |u+v|²−|u−v|²=4u·v, so every pairwise dot product is +2 or −2.\n2. Reversing one edge vector changes two dot-product signs, preserving their product. Call this product σ. Keeping u fixed, choose the signs of v and w so that u·v=u·w=2σ. The invariant sign product then forces v·w=2σ as well. Thus every configuration reduces to common dot product d=2 or d=−2. These reversals preserve absolute volume.\n3. The Gram matrix G has diagonal entries 5 and off-diagonal entries d, so G=(5−d)I+dJ, where J is the 3×3 all-ones matrix. Its eigenvalue along (1,1,1) is 5+2d, and its two eigenvalues on the perpendicular plane are 5−d. Consequently V²=det G=(5+2d)(5−d)².\n4. For d=2, the eigenvalues are 9,3,3, giving V²=81. For d=−2, they are 1,7,7, giving V²=49. Both matrices are positive definite, so both are Gram matrices of independent real vectors. In each case the face diagonal squares are 10±4, namely 14 and 6, proving that both configurations exist and satisfy the requirements.\n5. The sign classification exhausts all possibilities, so the distinct volumes are exactly 9 and 7. The requested sum is 81+49=130."
      },
      "zh-Hans": {
        "prompt": "GFIELD 立体模型工作室制作非退化的平行六面体，其六个面都是全等的菱形。每个面的两条对角线长分别为√14和√6。设所有不同的可能体积组成集合S，求S中各体积V的平方之和。同一个体积只计算一次。",
        "hint": "先由面对角线求出棱长的平方及各对棱向量的点积。将棱向量反向不会改变体积。利用三个点积符号的乘积，将格拉姆矩阵分成两类。",
        "working": "1. 设同一顶点引出的三个棱向量为u、v、w。由于各面都是菱形，三条棱等长。由|u+v|²+|u−v|²=2(|u|²+|v|²)，得共同棱长的平方为(14+6)/4=5。又由|u+v|²−|u−v|²=4u·v，知每一对向量的点积都是+2或−2。\n2. 将一个棱向量反向，会改变两个点积的符号，因此三个点积符号的乘积保持不变。记此乘积为σ。保持u不变，适当选择v、w的方向，可令u·v=u·w=2σ。由于符号乘积仍为σ，必有v·w=2σ。因此所有情况都可归为共同点积d=2或d=−2的标准形式，而向量反向不改变体积的绝对值。\n3. 格拉姆矩阵G的对角元素为5，非对角元素为d，所以G=(5−d)I+dJ，其中J是所有元素均为1的3×3矩阵。沿(1,1,1)方向的特征值为5+2d，在其垂直平面上的两个特征值均为5−d。因此V²=det G=(5+2d)(5−d)²。\n4. 当d=2时，特征值为9、3、3，得V²=81；当d=−2时，特征值为1、7、7，得V²=49。两矩阵均为正定矩阵，故都可由三个线性无关的实向量实现。每个面的对角线平方都是10±4，即14和6，因此两种情况均实际存在并符合条件。\n5. 上述符号分类涵盖全部可能，所以不同的体积恰为9和7。所求为81+49=130。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "graph-theory",
      "modular-arithmetic",
      "combinations"
    ],
    "answer": "64",
    "version": {
      "ko": {
        "prompt": "GFIELD의 제어 장치에는 각각 0부터 7까지의 값을 표시하는 두 레지스터 X,Y가 있다. 한 명령은 둘 중 하나의 값을 1만큼 증가시키며, 7 다음은 0으로 돌아간다. 초기 상태는 (0,0)이다. 길이가 64인 명령열 중 다음을 만족하는 것은 몇 개인가? 명령을 0,1,...,63개 실행한 뒤의 상태가 64개의 순서쌍을 정확히 한 번씩 모두 나타내고, 64번째 명령 뒤에는 (0,0)으로 돌아오며, 처음 두 명령은 서로 다른 레지스터를 증가시킨다. 명령열은 시작 위치를 고정하여 세며 회전시켜 같아지는 명령열도 서로 다르게 센다.",
        "hint": "상태를 X+Y의 나머지에 따라 8개 층으로 나누자. 각 상태로 들어오는 명령이 정확히 하나라는 조건을 이용하면 같은 층의 모든 상태에서는 같은 레지스터를 증가시켜야 함을 보일 수 있다. 그러면 길이 8인 명령 블록의 반복으로 환원된다.",
        "working": "1. 모든 계산을 법 8로 한다. 상태 (a,b)에서 X를 증가시키면 x(a,b)=1, Y를 증가시키면 x(a,b)=0이라 하자. 모든 상태를 한 번씩 지나는 순환에서는 각 상태로 들어오는 간선이 정확히 하나이다. 따라서 (a,b)에 대해 x(a−1,b)+[1−x(a,b−1)]=1, 즉 x(a−1,b)=x(a,b−1)이다.\n2. 이 등식은 좌표 합이 같은 상태들을 (1,−1)만큼 이동할 때 x값이 같다는 뜻이다. 이 이동을 반복하면 그 층의 8개 상태를 모두 지나므로 각 층의 명령은 일정하다. 매 명령마다 좌표 합이 1 증가하므로 전체 명령열은 길이 8인 블록을 8번 반복한 것이다.\n3. 한 블록에 X 명령이 k개라 하자. 블록 한 번의 변위는 (k,8−k)≡(k,−k)이다. 각 층에서 연속된 방문 위치들은 이 변위만큼 차이 나므로 서로 다른 8개 상태를 모두 방문할 필요충분조건은 gcd(k,8)=1, 즉 k가 홀수인 것이다. 층이 다르면 상태가 겹칠 수 없고, 8블록 뒤의 총변위는 (8k,−8k)≡(0,0)이므로 이 조건은 전체 순환에도 충분하다.\n4. 처음 두 명령은 XY 또는 YX여야 하므로 2가지이다. 어느 경우든 이 두 자리에는 X가 하나 있으므로 k가 홀수가 되려면 나머지 6자리의 X 개수는 짝수여야 한다. 첫 번째 남은 자리의 명령을 바꾸는 대응은 짝수 개 선택과 홀수 개 선택을 일대일로 짝짓는다. 따라서 짝수 개를 갖는 6자리 블록은 2^6/2=32개이다.\n5. 각 블록은 유일한 전체 명령열을 정하고, 모든 가능한 명령열은 이 방식으로 얻어진다. 따라서 답은 2×32=64이다."
      },
      "en": {
        "prompt": "A GFIELD controller has two registers X and Y, each displaying a value from 0 to 7. Each command increases exactly one register by 1, with 7 wrapping to 0. The initial state is (0,0). How many command sequences of length 64 have all of the following properties? The states after 0,1,...,63 commands are all 64 ordered pairs, each exactly once; the state after command 64 is again (0,0); and the first two commands increase different registers. Sequences have a designated starting position, so cyclic rotations are not identified.",
        "hint": "Group states into eight layers according to X+Y modulo 8. Use the requirement of exactly one incoming command at each state to prove that all states in the same layer must use the same outgoing command. This forces repetition of an eight-command block.",
        "working": "1. Work modulo 8. For each state (a,b), let x(a,b)=1 if its outgoing command increases X, and 0 if it increases Y. In a cycle visiting every state once, each state has exactly one incoming edge. The two possible incoming edges to (a,b) therefore give x(a−1,b)+[1−x(a,b−1)]=1, or x(a−1,b)=x(a,b−1).\n2. This equality says that x is unchanged under a shift of (1,−1) within a layer of fixed coordinate sum. Repeating this shift reaches all eight states in that layer, so each layer uses one fixed command. Since every command increases the coordinate sum by 1, the sequence must repeat an eight-command block eight times.\n3. Suppose the block contains k commands of type X. Its displacement is (k,8−k)≡(k,−k). Successive visits to any fixed layer differ by this displacement. They visit all eight states of that layer exactly when gcd(k,8)=1, or equivalently when k is odd. Different layers cannot overlap, and after eight blocks the total displacement is (8k,−8k)≡(0,0), so this condition is also sufficient for the required full cycle.\n4. The first two commands are either XY or YX, giving two choices. They contain one X, so the remaining six positions must contain an even number of X commands. Toggling the first of those six positions pairs every even-parity word with exactly one odd-parity word. Thus there are 2^6/2=32 valid completions for either prefix.\n5. Each block determines exactly one full sequence, and the preceding argument shows that every valid sequence arises this way. The answer is 2×32=64."
      },
      "zh-Hans": {
        "prompt": "GFIELD 的一个控制器有两个寄存器X、Y，各显示0至7中的一个数。每条指令只将其中一个寄存器的值增加1，7之后回到0。初始状态为(0,0)。有多少个长度为64的指令序列满足以下条件：执行0、1、...、63条指令后的状态恰好遍历全部64个有序数对，每个只出现一次；执行第64条指令后回到(0,0)；而且最初两条指令操作不同的寄存器？序列的起点固定，不将循环移位后的序列视为相同。",
        "hint": "按X+Y除以8的余数，将状态分成8层。利用每个状态恰有一条入边的条件，证明同一层的所有状态必须采用相同的下一条指令。这样整个序列就是一个8条指令的区块重复8次。",
        "working": "1. 以下均按模8计算。若状态(a,b)的下一条指令增加X，记x(a,b)=1；若增加Y，记x(a,b)=0。遍历每个状态一次的循环中，每个状态恰有一条入边。状态(a,b)的两个可能前驱因此满足x(a−1,b)+[1−x(a,b−1)]=1，即x(a−1,b)=x(a,b−1)。\n2. 此等式说明，在坐标和相同的一层内，沿(1,−1)方向移动时x值不变。重复这种移动会经过该层全部8个状态，因此每层的下一条指令相同。每执行一条指令，坐标和增加1，所以完整序列必为一个8条指令的区块重复8次。\n3. 设每个区块中有k条X指令。一个区块的位移为(k,8−k)≡(k,−k)。每次回到同一层，状态都增加此位移；恰好遍历该层8个状态的充要条件是gcd(k,8)=1，即k为奇数。不同层的状态不可能重合，且8个区块后的总位移为(8k,−8k)≡(0,0)，所以此条件也足以保证完整循环。\n4. 最初两条指令只能是XY或YX，共2种。这两条中恰有一条X指令，因此余下6个位置必须含偶数条X指令。将这6个位置中的第一个指令互换X与Y，会把偶数情况与奇数情况一一配对。因此每个开头都有2^6/2=32种合格补法。\n5. 每个区块唯一确定完整序列，而所有合格序列都已包含在上述分类中。因此答案为2×32=64。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "complex-number",
      "prime",
      "triangle-inequality",
      "factoring"
    ],
    "answer": "72",
    "version": {
      "ko": {
        "prompt": "GFIELD의 복소수 신호 실험에서 소수 p<100을 하나의 에너지 값으로 사용한다. 정수 a,b에 대해 z=a+bi, a²+b²=p라고 하자. 세 양수 p, |Re(z³)|, |Im(z³)|를 세 변의 길이로 하는 비퇴화 삼각형을 만들 수 있으면 p를 ‘삼각형 허용 에너지’라고 부른다. 삼각형 허용 에너지인 서로 다른 소수 p를 모두 더한 값을 구하여라. 하나의 p에 가능한 z가 여러 개 있어도 p는 한 번만 더한다.",
        "hint": "z에 ±1, ±i를 곱하거나 켤레를 취해도 {|Re(z³)|, |Im(z³)|}라는 순서 없는 쌍은 보존된다. 따라서 a≥b>0으로 정규화하자. z³의 실수부와 허수부의 합과 차를 인수분해하면 삼각형 부등식을 짧은 정수 조건으로 바꿀 수 있다. a=b인 경우도 따로 확인하자.",
        "working": "1. z에 ±1 또는 ±i를 곱하거나 켤레를 취해도 |Re(z³)|와 |Im(z³)|의 순서 없는 쌍은 보존되므로 a≥b≥0으로 정규화할 수 있다. b=0이면 p=a²이므로 소수가 될 수 없다. a=b이면 p=2a²가 소수이기 위해 a=b=1, p=2여야 한다. 이때 z³=−2+2i이므로 변이 2,2,2인 삼각형이 만들어져 p=2는 허용된다.\n2. 이제 a>b>0이라 하자. R=Re(z³)=a(a²−3b²), I=Im(z³)=b(3a²−b²)>0이다. 직접 인수분해하면 R+I=(a−b)(p+4ab), R−I=(a+b)(p−4ab)이다. R≤0이면 ||R|−I|=|R+I|=(a−b)(p+4ab)>p이므로 삼각형을 만들 수 없다.\n3. R>0이면 R+I=(a−b)(p+4ab)>p이므로 큰 쪽 삼각형 부등식은 자동으로 성립한다. 나머지 조건은 |R−I|<p, 즉 (a+b)|p−4ab|<p이다. 따라서 R>0과 이 정수 부등식이 필요충분조건이다.\n4. 홀수 소수 p가 두 제곱수의 합이면 a,b 중 하나는 짝수이고 다른 하나는 홀수이므로 p≡1 (mod 4)이다. 100 미만의 해당 소수를 작은 소수 2,3,5,7로 나누어 확인하면 5,13,17,29,37,41,53,61,73,89,97뿐이다. 각 p에 대해 p/2<a²<p와 b²=p−a²를 확인하면 정규화된 표현은 차례로 (2,1),(3,2),(4,1),(5,2),(6,1),(5,4),(7,2),(6,5),(8,3),(8,5),(9,4)뿐이다. 이 범위의 모든 정수 a를 검사하므로 표현의 누락도 없다.\n5. p=13,41,61,89는 R<0이어서 제외된다. 나머지 p=5,17,29,37,53,73,97에 대한 (a+b)|p−4ab|의 값은 차례로 9,5,77,91,27,253,611이다. 각각을 p와 비교하면 조건을 만족하는 것은 17과 53뿐이다. 예를 들어 p=17의 두 성분은 52,47이고 p=53의 두 성분은 259,286으로, 두 경우 모두 앞의 필요충분조건을 만족한다.\n6. 따라서 허용되는 소수는 정확히 2,17,53이다. 소수마다 한 번씩만 더하면 2+17+53=72이다."
      },
      "en": {
        "prompt": "In a GFIELD complex-signal experiment, a prime p<100 is used as an energy value. For integers a,b, let z=a+bi satisfy a²+b²=p. Call p triangle-admissible if some such z makes the three positive numbers p, |Re(z³)|, and |Im(z³)| the side lengths of a nondegenerate triangle. Find the sum of all distinct triangle-admissible primes. Count each prime once, even if several values of z work.",
        "hint": "Multiplying z by ±1 or ±i, or conjugating z, preserves the unordered pair {|Re(z³)|, |Im(z³)|}. Normalize to a≥b>0. Factor the sum and difference of the real and imaginary parts of z³ to simplify the triangle inequalities. Handle a=b separately.",
        "working": "1. Multiplying z by ±1 or ±i, or conjugating z, preserves the unordered pair {|Re(z³)|,|Im(z³)|}, so normalize to a≥b≥0. If b=0, then p=a² is not prime. If a=b, primality of p=2a² forces a=b=1 and p=2. Here z³=−2+2i, producing an equilateral triangle with sides 2,2,2. Thus 2 is admissible.\n2. Now assume a>b>0. Write R=Re(z³)=a(a²−3b²) and I=Im(z³)=b(3a²−b²)>0. Factoring gives R+I=(a−b)(p+4ab) and R−I=(a+b)(p−4ab). If R≤0, then ||R|−I|=|R+I|=(a−b)(p+4ab)>p, which violates a necessary triangle inequality.\n3. If R>0, then R+I=(a−b)(p+4ab)>p automatically. The remaining triangle condition is |R−I|<p, or (a+b)|p−4ab|<p. Thus R>0 together with this integer inequality is necessary and sufficient.\n4. For an odd prime that is a sum of two squares, a and b have opposite parity, so p≡1 modulo 4. Checking numbers in this residue class below 100 by trial division by 2,3,5,7 gives exactly the primes 5,13,17,29,37,41,53,61,73,89,97. For each, checking every integer a with p/2<a²<p and testing whether p−a² is a square gives, respectively, the sole normalized representations (2,1),(3,2),(4,1),(5,2),(6,1),(5,4),(7,2),(6,5),(8,3),(8,5),(9,4). These finite bounds make the representation check exhaustive.\n5. The primes 13,41,61,89 have R<0 and are excluded. For the remaining primes 5,17,29,37,53,73,97, the values of (a+b)|p−4ab| are respectively 9,5,77,91,27,253,611. Comparing each with its prime leaves exactly 17 and 53. Their cubic components are respectively (52,47) and (259,286), consistent with the necessary and sufficient inequalities.\n6. The complete set of admissible primes is therefore {2,17,53}. Counting each once gives 2+17+53=72."
      },
      "zh-Hans": {
        "prompt": "在GFIELD的复数信号实验中，使用小于100的质数p作为能量值。设整数a、b满足z=a+bi及a²+b²=p。若存在这样的z，使三个正数p、|Re(z³)|和|Im(z³)|能作为一个非退化三角形的三边长，就称p为“三角形可用能量”。求所有不同的三角形可用能量之和。同一个p即使有多个合适的z，也只计算一次。",
        "hint": "将z乘以±1或±i，或取共轭，只会改变三次方分量的符号，或交换它们的绝对值。因此可先化为a≥b>0。把z³的实部与虚部的和、差进行因式分解，再化简三角形不等式。别忘了单独处理a=b的情况。",
        "working": "1. 将z乘以±1或±i，或取共轭，不改变{|Re(z³)|,|Im(z³)|}这对无序数值，因此可设a≥b≥0。若b=0，则p=a²不可能是质数。若a=b，则p=2a²为质数只可能有a=b=1、p=2。此时z³=−2+2i，得到边长为2、2、2的等边三角形，所以2符合条件。\n2. 以下设a>b>0。记R=Re(z³)=a(a²−3b²)，I=Im(z³)=b(3a²−b²)>0。因式分解得R+I=(a−b)(p+4ab)，R−I=(a+b)(p−4ab)。若R≤0，则||R|−I|=|R+I|=(a−b)(p+4ab)>p，违反三角形不等式，因此不合格。\n3. 若R>0，则R+I=(a−b)(p+4ab)>p自动成立。余下的三角形条件为|R−I|<p，即(a+b)|p−4ab|<p。因此，R>0及此整数不等式是充要条件。\n4. 若奇质数p是两个平方数之和，则a、b一奇一偶，所以p≡1 (mod 4)。对100以下此余数类的数，用2、3、5、7试除，所得质数恰为5、13、17、29、37、41、53、61、73、89、97。对每个p，检查满足p/2<a²<p的全部整数a，并判断p−a²是否为平方数，依次得到唯一的标准表示(2,1)、(3,2)、(4,1)、(5,2)、(6,1)、(5,4)、(7,2)、(6,5)、(8,3)、(8,5)、(9,4)。该有限范围涵盖所有可能表示。\n5. p=13、41、61、89时R<0，故排除。余下p=5、17、29、37、53、73、97所对应的(a+b)|p−4ab|依次为9、5、77、91、27、253、611。分别与p比较，只有17和53符合条件。它们的三次方实部、虚部分别为(52,47)和(259,286)，也满足上述充要条件。\n6. 因此，所有合格质数恰为2、17、53。每个只计算一次，所求为2+17+53=72。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2023 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
