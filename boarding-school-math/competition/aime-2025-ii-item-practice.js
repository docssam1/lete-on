// GFIELD-authored item-specific practice linked to 2025 AIME II questions.
// Korean, English and Singapore Simplified Chinese prompts, hints and worked solutions are static.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "tags": [
      "coordinate-geometry",
      "distance-formula",
      "triangle-area"
    ],
    "answer": "130",
    "version": {
      "ko": {
        "prompt": "직선 ℓ 위에 네 점 A, B, C, D가 이 순서로 놓여 있고 AC = 19, BD = 30, AD = 36이다. ℓ 위에 있지 않은 점 P가 PA = 25, PD = 29를 만족한다. 삼각형 PBC의 넓이를 구하시오.",
        "hint": "ℓ을 x축으로 두고 A를 원점에 놓으면 B, C, D의 좌표가 정해진다. P = (x, y)에 대한 두 거리 조건식을 서로 빼면 y²이 사라져 x가 구해진다.",
        "working": "1단계: ℓ을 x축, A를 원점으로 잡으면 D = 36이다. BD = 30이므로 B = 6이고, AC = 19이므로 C = 19이다. 따라서 BC = 13이다.\n2단계: P = (x, y)라 하자. PA = 25에서 x² + y² = 625이고, PD = 29에서 (x − 36)² + y² = 841이다.\n3단계: 두 식을 빼면 (x − 36)² − x² = −72x + 1296 = 216이므로 x = 15이다. 그러면 y² = 625 − 225 = 400이므로 |y| = 20이다. P가 ℓ 위에 있지 않다는 조건과 y ≠ 0이 일치한다. P가 ℓ의 어느 쪽에 있든 ℓ까지의 거리는 20이다.\n4단계: BC를 밑변으로 보면 높이는 20이므로 넓이는 (1/2)·13·20 = 130이다.\n5단계: 검산: PD² = 21² + 20² = 441 + 400 = 841 = 29²이고 PA² = 15² + 20² = 625 = 25²이다. 따라서 답은 130이다."
      },
      "en": {
        "prompt": "Four points A, B, C, D lie on a line ℓ in that order, with AC = 19, BD = 30, and AD = 36. A point P not on ℓ satisfies PA = 25 and PD = 29. Find the area of triangle PBC.",
        "hint": "Take ℓ as the x-axis with A at the origin, so B, C, D get coordinates. Subtract the two distance equations for P = (x, y) to eliminate y² and find x.",
        "working": "Step 1: Let ℓ be the x-axis and A the origin. Then D = 36. Since BD = 30, B = 6, and since AC = 19, C = 19. So BC = 13.\nStep 2: Let P = (x, y). PA = 25 gives x² + y² = 625, and PD = 29 gives (x − 36)² + y² = 841.\nStep 3: Subtracting gives (x − 36)² − x² = −72x + 1296 = 216, so x = 15. Then y² = 625 − 225 = 400, so |y| = 20. This is consistent with P not lying on ℓ (y ≠ 0). On either side of ℓ, the distance from P to ℓ is 20.\nStep 4: Taking BC as the base, the height is 20, so the area is (1/2)·13·20 = 130.\nStep 5: Check: PD² = 21² + 20² = 441 + 400 = 841 = 29² and PA² = 15² + 20² = 625 = 25². The answer is 130."
      },
      "zh-Hans": {
        "prompt": "直线 ℓ 上依次有四点 A、B、C、D,且 AC = 19,BD = 30,AD = 36。不在 ℓ 上的点 P 满足 PA = 25,PD = 29。求三角形 PBC 的面积。",
        "hint": "把 ℓ 取作 x 轴、A 取作原点,则 B、C、D 的坐标可定。设 P = (x, y),将两个距离方程相减消去 y²,即可求出 x。",
        "working": "第1步:取 ℓ 为 x 轴,A 为原点,则 D = 36。由 BD = 30 得 B = 6,由 AC = 19 得 C = 19,所以 BC = 13。\n第2步:设 P = (x, y)。由 PA = 25 得 x² + y² = 625,由 PD = 29 得 (x − 36)² + y² = 841。\n第3步:两式相减得 (x − 36)² − x² = −72x + 1296 = 216,所以 x = 15。于是 y² = 625 − 225 = 400,|y| = 20。这与 P 不在 ℓ 上(y ≠ 0)相符。无论 P 在 ℓ 的哪一侧,它到 ℓ 的距离都是 20。\n第4步:以 BC 为底,高为 20,所以面积为 (1/2)·13·20 = 130。\n第5步:检验:PD² = 21² + 20² = 441 + 400 = 841 = 29²,PA² = 15² + 20² = 625 = 25²。答案为 130。"
      }
    }
  },
  {
    "number": 2,
    "tags": [
      "modular-arithmetic",
      "divisibility",
      "factor"
    ],
    "answer": "118",
    "version": {
      "ko": {
        "prompt": "n(n + 2)(n − 1) + 150이 n + 5로 나누어떨어지는 모든 양의 정수 n의 합을 구하시오.",
        "hint": "m = n + 5로 두면 n ≡ −5 (mod m)이다. 다항식을 n = −5에서 계산하면 m이 나눌 수 있는 상수 하나로 조건이 바뀐다.",
        "working": "1단계: m = n + 5로 두면 n ≡ −5 (mod m)이고, n ≥ 1이므로 m ≥ 6이다.\n2단계: f(n) = n(n + 2)(n − 1) + 150이라 하자. n ≡ −5 (mod m)이므로 f(n) ≡ f(−5) = (−5)(−3)(−6) + 150 = −90 + 150 = 60 (mod m)이다.\n3단계: 따라서 m | f(n)일 필요충분조건은 m | 60이다. 60의 양의 약수 중 6 이상인 것은 6, 10, 12, 15, 20, 30, 60이다. 1, 2, 3, 4, 5는 n ≤ 0이 되어 제외된다.\n4단계: 대응하는 n은 1, 5, 7, 10, 15, 25, 55이다.\n5단계: 합은 1 + 5 + 7 + 10 + 15 + 25 + 55 = 118이다.\n6단계: 검산: n = 1이면 f(1) = 150이고 150/6 = 25로 나누어떨어진다. n = 2이면 n + 5 = 7이고 f(2) = 158은 7로 나누어떨어지지 않는다. 이는 7 ∤ 60과 일치한다. 답은 118이다."
      },
      "en": {
        "prompt": "Find the sum of all positive integers n for which n(n + 2)(n − 1) + 150 is divisible by n + 5.",
        "hint": "Let m = n + 5, so n ≡ −5 (mod m). Evaluating the polynomial at n = −5 reduces the condition to m dividing one constant.",
        "working": "Step 1: Let m = n + 5. Then n ≡ −5 (mod m), and since n ≥ 1 we have m ≥ 6.\nStep 2: Let f(n) = n(n + 2)(n − 1) + 150. Since n ≡ −5 (mod m), f(n) ≡ f(−5) = (−5)(−3)(−6) + 150 = −90 + 150 = 60 (mod m).\nStep 3: So m | f(n) if and only if m | 60. The positive divisors of 60 that are at least 6 are 6, 10, 12, 15, 20, 30, 60. The divisors 1, 2, 3, 4, 5 would give n ≤ 0 and are excluded.\nStep 4: The corresponding values of n are 1, 5, 7, 10, 15, 25, 55.\nStep 5: Their sum is 1 + 5 + 7 + 10 + 15 + 25 + 55 = 118.\nStep 6: Check: for n = 1, f(1) = 150 and 150/6 = 25, so it works. For n = 2, n + 5 = 7 and f(2) = 158 is not divisible by 7, consistent with 7 ∤ 60. The answer is 118."
      },
      "zh-Hans": {
        "prompt": "求所有使 n(n + 2)(n − 1) + 150 能被 n + 5 整除的正整数 n 之和。",
        "hint": "令 m = n + 5,则 n ≡ −5 (mod m)。把多项式在 n = −5 处取值,条件就化为 m 整除某个常数。",
        "working": "第1步:令 m = n + 5,则 n ≡ −5 (mod m),又 n ≥ 1,故 m ≥ 6。\n第2步:设 f(n) = n(n + 2)(n − 1) + 150。因为 n ≡ −5 (mod m),所以 f(n) ≡ f(−5) = (−5)(−3)(−6) + 150 = −90 + 150 = 60 (mod m)。\n第3步:因此 m | f(n) 当且仅当 m | 60。60 的正因数中不小于 6 的有 6、10、12、15、20、30、60。因数 1、2、3、4、5 会使 n ≤ 0,应舍去。\n第4步:对应的 n 为 1、5、7、10、15、25、55。\n第5步:它们的和为 1 + 5 + 7 + 10 + 15 + 25 + 55 = 118。\n第6步:检验:n = 1 时 f(1) = 150,150/6 = 25,成立。n = 2 时 n + 5 = 7,f(2) = 158 不能被 7 整除,与 7 ∤ 60 一致。答案为 118。"
      }
    }
  },
  {
    "number": 3,
    "tags": [
      "arrangements-with-restrictions",
      "casework",
      "multiplication-principle"
    ],
    "answer": "322",
    "version": {
      "ko": {
        "prompt": "3×3 격자의 단위정사각형 9개를 각각 빨강 또는 파랑으로 칠한다. 이 격자 안에서 서로 이웃한 네 칸으로 이루어진 2×2 정사각형 블록은 모두 4개이다. 이 4개의 블록 중 네 칸이 모두 같은 색인 블록이 하나도 없도록 칠하는 방법의 수를 구하시오.",
        "hint": "가운데 칸의 색을 먼저 정하고(색을 바꾸면 대칭이므로 한 경우만 세고 2배), 네 변 칸에서 빨강인 칸의 집합으로 경우를 나눈다. 그러면 네 모서리 칸은 서로 독립적으로 세어진다.",
        "working": "1단계: 칸을 a t b / l c r / d s e로 부르자(c는 가운데, a b d e는 모서리, t l r s는 변의 가운데 칸). 4개의 블록은 각각 c와 모서리 한 칸, 변 칸 두 칸으로 이루어진다. 모든 칸의 색을 바꾸는 대응으로 c가 빨강인 경우와 파랑인 경우의 수가 같으므로, c가 빨강인 경우를 세어 2배한다.\n2단계: c가 빨강이면 블록이 단색일 필요충분조건은 나머지 세 칸이 모두 빨강인 것이다. 따라서 {a, t, l}, {b, t, r}, {d, l, s}, {e, r, s}가 각각 모두 빨강이 되지 않아야 한다.\n3단계: 변 칸 t, l, s, r 중 빨강인 칸의 집합으로 경우를 나눈다. 네 블록에 대응하는 변 칸 쌍 (t,l), (l,s), (s,r), (r,t)는 사각형 t–l–s–r–t의 네 변을 이룬다. 어떤 쌍의 두 칸이 모두 빨강이면 그 블록의 모서리 칸은 파랑 하나뿐이고, 아니면 자유롭게 2가지다. 곱의 법칙에 따라 모두 빨강인 쌍이 j개이면 모서리 칸을 칠하는 방법은 2^(4−j)가지다.\n4단계: 빨강 변 칸이 0개이면 1가지 집합, j = 0이므로 16이다. 1개이면 4가지 집합, 각 16이므로 64이다. 2개이면 이웃한 두 칸인 경우 4가지 집합, j = 1이므로 각 8로 32이고, 마주 보는 두 칸인 경우 2가지 집합, j = 0이므로 각 16으로 32이다. 3개이면 4가지 집합, j = 2이므로 각 4로 16이다. 4개이면 1가지 집합, j = 4이므로 1이다. 합은 16 + 64 + 32 + 32 + 16 + 1 = 161이다.\n5단계: 따라서 전체는 2 × 161 = 322이다.\n6단계: 검산: c가 빨강인 경우를 포함배제로 세면 나쁜 경우의 수는 4·32 − (4·8 + 2·4) + 4·2 − 1 = 95이고 256 − 95 = 161로 일치한다. 답은 322이다."
      },
      "en": {
        "prompt": "Each of the nine unit squares of a 3×3 grid is colored red or blue. The grid contains four 2×2 blocks of four adjacent squares. Count the colorings in which none of these four blocks has all four of its squares the same color.",
        "hint": "Fix the color of the center square first (swapping colors gives symmetry, so count one case and double). Then split into cases by which of the four edge-middle squares are red, so the corner squares are counted independently.",
        "working": "Step 1: Name the squares a t b / l c r / d s e (c is the center, a b d e the corners, t l r s the edge-middle squares). Each 2×2 block consists of c, one corner, and two edge-middle squares. Swapping all colors shows that colorings with c red and c blue are equally many, so count c red and double.\nStep 2: With c red, a block is monochromatic exactly when its other three squares are all red. So {a, t, l}, {b, t, r}, {d, l, s}, {e, r, s} must each not be all red.\nStep 3: Case on which of t, l, s, r are red. The pairs (t,l), (l,s), (s,r), (r,t) belonging to the four blocks are the sides of the 4-cycle t–l–s–r–t. If both squares of a pair are red, that block's corner must be blue (1 way); otherwise the corner is free (2 ways). By the multiplication principle, if j pairs are fully red, the corners can be colored in 2^(4−j) ways.\nStep 4: 0 red edge squares: 1 set, j = 0, giving 16. 1 red: 4 sets, 16 each, giving 64. 2 red, adjacent in the cycle: 4 sets, j = 1, 8 each, giving 32. 2 red, opposite: 2 sets, j = 0, 16 each, giving 32. 3 red: 4 sets, j = 2, 4 each, giving 16. 4 red: 1 set, j = 4, giving 1. The total is 16 + 64 + 32 + 32 + 16 + 1 = 161.\nStep 5: The overall count is 2 × 161 = 322.\nStep 6: Check: for c red, inclusion–exclusion gives bad colorings 4·32 − (4·8 + 2·4) + 4·2 − 1 = 95, and 256 − 95 = 161, which agrees. The answer is 322."
      },
      "zh-Hans": {
        "prompt": "把 3×3 方格表的 9 个单位正方形各涂成红色或蓝色。方格表中由相邻四格构成的 2×2 方块共有 4 个。求使这 4 个方块都不是四格同色的涂色方法数。",
        "hint": "先确定中心格的颜色(交换颜色后对称,只数一种情形再乘以 2),再按四个边中格中哪些是红色分类,这样四个角格可以独立计数。",
        "working": "第1步:把方格记为 a t b / l c r / d s e(c 为中心,a b d e 为角格,t l r s 为边中格)。每个 2×2 方块由 c、一个角格和两个边中格组成。把所有颜色互换,可知 c 为红与 c 为蓝的涂法数相等,所以只数 c 为红的情形再乘以 2。\n第2步:c 为红时,某方块同色当且仅当其余三格全红。因此 {a, t, l}、{b, t, r}、{d, l, s}、{e, r, s} 都不能全红。\n第3步:按 t、l、s、r 中哪些为红分类。四个方块对应的边中格对 (t,l)、(l,s)、(s,r)、(r,t) 恰是四边形 t–l–s–r–t 的四条边。若某对的两格都红,则该方块的角格必须为蓝(1 种);否则角格任意(2 种)。由乘法原理,若有 j 对全红,角格的涂法有 2^(4−j) 种。\n第4步:红色边中格 0 个:1 种集合,j = 0,得 16。1 个:4 种集合,各 16,得 64。2 个且在环上相邻:4 种集合,j = 1,各 8,得 32。2 个且相对:2 种集合,j = 0,各 16,得 32。3 个:4 种集合,j = 2,各 4,得 16。4 个:1 种集合,j = 4,得 1。合计 16 + 64 + 32 + 32 + 16 + 1 = 161。\n第5步:总数为 2 × 161 = 322。\n第6步:检验:c 为红时用容斥原理,坏的涂法数为 4·32 − (4·8 + 2·4) + 4·2 − 1 = 95,256 − 95 = 161,一致。答案为 322。"
      }
    }
  },
  {
    "number": 4,
    "tags": [
      "logarithm",
      "telescoping"
    ],
    "answer": "331",
    "version": {
      "ko": {
        "prompt": "P = ∏_{k=2}^{15} log_k( (k + 1)^{(k³ − 1)/(k³ + 1)} ) 이라 하자. P를 기약분수 m/n으로 나타낼 때 m + n을 구하시오.",
        "hint": "로그의 지수를 앞으로 빼고 밑 변환을 하면 각 항은 ln(k+1)/ln k와 (k³−1)/(k³+1)의 곱이다. 앞쪽은 소거되고, 뒤쪽은 k³ ∓ 1을 인수분해하면 k²−k+1 꼴이 이웃한 k끼리 소거된다.",
        "working": "1단계: 각 k ≥ 2에서 밑 k > 1이고 진수 (k+1)^{…}는 양수이므로 로그가 정의된다. 지수를 앞으로 빼면 k번째 인수는 ((k³ − 1)/(k³ + 1))·log_k(k + 1) = ((k³ − 1)/(k³ + 1))·ln(k + 1)/ln k이다.\n2단계: 따라서 P = [∏ ln(k + 1)/ln k]·[∏ (k³ − 1)/(k³ + 1)]이다. 첫째 곱은 소거되어 ln 16/ln 2 = 4이다.\n3단계: (k³ − 1)/(k³ + 1) = (k − 1)(k² + k + 1)/((k + 1)(k² − k + 1))이다. f(k) = k² − k + 1이라 하면 k² + k + 1 = f(k + 1)이다.\n4단계: ∏_{k=2}^{15} (k − 1)/(k + 1) = (1·2)/(15·16) = 1/120이고, ∏_{k=2}^{15} f(k + 1)/f(k) = f(16)/f(2) = 241/3이다. 둘째 곱은 241/360이다.\n5단계: P = 4 · 241/360 = 241/90이다. 241은 소수이고 90 = 2·3²·5와 서로소이므로 기약분수이다.\n6단계: 따라서 m + n = 241 + 90 = 331이다. 검산: 마지막 소거 공식 2(n² + n + 1)/(3n(n + 1))에 n = 15를 넣으면 482/720 = 241/360으로 일치한다."
      },
      "en": {
        "prompt": "Let P = ∏_{k=2}^{15} log_k( (k + 1)^{(k³ − 1)/(k³ + 1)} ). When P is written as a fraction m/n in lowest terms, find m + n.",
        "hint": "Pull the exponent out and change base, so each factor is ln(k+1)/ln k times (k³−1)/(k³+1). The first part telescopes, and after factoring k³ ∓ 1 the terms k²−k+1 cancel between consecutive k.",
        "working": "Step 1: For each k ≥ 2 the base k > 1 and the argument (k+1)^{…} is positive, so every logarithm is defined. Pulling out the exponent, the k-th factor is ((k³ − 1)/(k³ + 1))·log_k(k + 1) = ((k³ − 1)/(k³ + 1))·ln(k + 1)/ln k.\nStep 2: So P = [∏ ln(k + 1)/ln k]·[∏ (k³ − 1)/(k³ + 1)]. The first product telescopes to ln 16/ln 2 = 4.\nStep 3: (k³ − 1)/(k³ + 1) = (k − 1)(k² + k + 1)/((k + 1)(k² − k + 1)). With f(k) = k² − k + 1 we have k² + k + 1 = f(k + 1).\nStep 4: ∏_{k=2}^{15} (k − 1)/(k + 1) = (1·2)/(15·16) = 1/120, and ∏_{k=2}^{15} f(k + 1)/f(k) = f(16)/f(2) = 241/3. So the second product is 241/360.\nStep 5: P = 4 · 241/360 = 241/90. Since 241 is prime and does not divide 90 = 2·3²·5, this is in lowest terms.\nStep 6: Hence m + n = 241 + 90 = 331. Check: the closed form 2(n² + n + 1)/(3n(n + 1)) at n = 15 gives 482/720 = 241/360, matching. The answer is 331."
      },
      "zh-Hans": {
        "prompt": "设 P = ∏_{k=2}^{15} log_k( (k + 1)^{(k³ − 1)/(k³ + 1)} )。把 P 写成最简分数 m/n,求 m + n。",
        "hint": "把指数提到前面并换底,则每个因子是 ln(k+1)/ln k 与 (k³−1)/(k³+1) 的乘积。前一部分相消,后一部分分解 k³ ∓ 1 后,相邻 k 之间的 k²−k+1 项相消。",
        "working": "第1步:对每个 k ≥ 2,底数 k > 1,真数 (k+1)^{…} 为正,对数都有定义。把指数提出,第 k 个因子为 ((k³ − 1)/(k³ + 1))·log_k(k + 1) = ((k³ − 1)/(k³ + 1))·ln(k + 1)/ln k。\n第2步:于是 P = [∏ ln(k + 1)/ln k]·[∏ (k³ − 1)/(k³ + 1)]。第一个乘积相消为 ln 16/ln 2 = 4。\n第3步:(k³ − 1)/(k³ + 1) = (k − 1)(k² + k + 1)/((k + 1)(k² − k + 1))。记 f(k) = k² − k + 1,则 k² + k + 1 = f(k + 1)。\n第4步:∏_{k=2}^{15} (k − 1)/(k + 1) = (1·2)/(15·16) = 1/120,∏_{k=2}^{15} f(k + 1)/f(k) = f(16)/f(2) = 241/3。所以第二个乘积为 241/360。\n第5步:P = 4 · 241/360 = 241/90。241 是质数,不整除 90 = 2·3²·5,所以已是最简分数。\n第6步:故 m + n = 241 + 90 = 331。检验:闭式 2(n² + n + 1)/(3n(n + 1)) 在 n = 15 时为 482/720 = 241/360,一致。答案为 331。"
      }
    }
  },
  {
    "number": 5,
    "tags": [
      "inscribed-angle",
      "angle-chasing",
      "isosceles-triangle"
    ],
    "answer": "150",
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 ∠A = 50°, ∠B = 60°, ∠C = 70°이다. 변 AC 위의 점 D가 BD = BC를 만족하고, 변 AB 위의 점 E가 CE = CB를 만족한다. 반직선 BD와 CE가 삼각형 ABC의 외접원과 B, C가 아닌 점에서 다시 만나는 점을 각각 P, Q라 한다. ∠PAQ의 크기를 도 단위로 구하시오.",
        "hint": "이등변삼각형 BCD와 BCE에서 ∠CBD와 ∠BCE를 구한 뒤, 외접원에서 원주각을 호의 크기로 바꿔 호 CP, BQ를 구한다. ∠PAQ는 ∠PAC + ∠CAB + ∠BAQ로 나눌 수 있다.",
        "working": "1단계: 외접원에서 각 변의 양 끝점이 아닌 세 번째 꼭짓점을 포함하지 않는 호의 크기는 호 BC = 2∠A = 100°, 호 CA = 2∠B = 120°, 호 AB = 2∠C = 140°이다.\n2단계: BD = BC이므로 삼각형 BCD는 이등변이고 ∠BDC = ∠BCD = 70°이다. 따라서 ∠CBD = 180° − 140° = 40°이며 이는 ∠CBA = 60°보다 작아 D는 실제로 변 AC 위에 놓인다. 마찬가지로 CE = CB에서 ∠CEB = ∠CBE = 60°, ∠BCE = 60° < 70° = ∠C이므로 E는 변 AB 위에 있다.\n3단계: D는 선분 AC의 내부에 있으므로 P는 호 CA(B를 포함하지 않는 호) 위에 있다. 원주각 ∠CBP = 40°이므로 호 CP = 80°이고 호 PA = 120° − 80° = 40°이다.\n4단계: 같은 이유로 Q는 호 AB(C를 포함하지 않는 호) 위에 있고 ∠BCQ = 60°이므로 호 BQ = 120°, 호 QA = 140° − 120° = 20°이다.\n5단계: A를 지나지 않는 호에 대한 원주각으로 ∠PAC = (1/2)·호 PC = 40°, ∠BAQ = (1/2)·호 BQ = 60°이다. P와 Q는 각각 AC, AB의 바깥쪽에 있으므로 ∠PAQ = ∠PAC + ∠CAB + ∠BAQ = 40° + 50° + 60° = 150°이다.\n6단계: 검산: A를 지나는 호 PQ는 40° + 20° = 60°이므로 반대편 호는 300°이고 원주각 ∠PAQ = 300°/2 = 150°로 일치한다. 답은 150이다."
      },
      "en": {
        "prompt": "In triangle ABC, ∠A = 50°, ∠B = 60°, and ∠C = 70°. Point D on side AC satisfies BD = BC, and point E on side AB satisfies CE = CB. Ray BD and ray CE meet the circumcircle of triangle ABC again at P and Q, respectively. Find the measure of ∠PAQ in degrees.",
        "hint": "Use the isosceles triangles BCD and BCE to find ∠CBD and ∠BCE, then convert these inscribed angles to arcs CP and BQ on the circumcircle. Split ∠PAQ as ∠PAC + ∠CAB + ∠BAQ.",
        "working": "Step 1: On the circumcircle, the arcs not containing the third vertex are arc BC = 2∠A = 100°, arc CA = 2∠B = 120°, and arc AB = 2∠C = 140°.\nStep 2: Since BD = BC, triangle BCD is isosceles with ∠BDC = ∠BCD = 70°, so ∠CBD = 180° − 140° = 40°, which is less than ∠CBA = 60°, so D indeed lies on side AC. Likewise CE = CB gives ∠CEB = ∠CBE = 60° and ∠BCE = 60° < 70° = ∠C, so E lies on side AB.\nStep 3: D is inside segment AC, so P lies on arc CA (the one not containing B). The inscribed angle ∠CBP = 40° gives arc CP = 80°, so arc PA = 120° − 80° = 40°.\nStep 4: Similarly Q lies on arc AB (not containing C), and ∠BCQ = 60° gives arc BQ = 120°, so arc QA = 140° − 120° = 20°.\nStep 5: By inscribed angles on arcs not through A, ∠PAC = (1/2)·arc PC = 40° and ∠BAQ = (1/2)·arc BQ = 60°. Since P and Q lie outside the angle CAB on opposite sides, ∠PAQ = ∠PAC + ∠CAB + ∠BAQ = 40° + 50° + 60° = 150°.\nStep 6: Check: the arc PQ through A is 40° + 20° = 60°, so the opposite arc is 300° and ∠PAQ = 300°/2 = 150°, which agrees. The answer is 150."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,∠A = 50°,∠B = 60°,∠C = 70°。边 AC 上的点 D 满足 BD = BC,边 AB 上的点 E 满足 CE = CB。射线 BD 与射线 CE 分别与三角形 ABC 的外接圆再次相交于 P 和 Q。求 ∠PAQ 的度数。",
        "hint": "利用等腰三角形 BCD 和 BCE 求出 ∠CBD 与 ∠BCE,再把这两个圆周角换成外接圆上的弧 CP 和 BQ。把 ∠PAQ 拆成 ∠PAC + ∠CAB + ∠BAQ。",
        "working": "第1步:在外接圆上,不含第三个顶点的弧为:弧 BC = 2∠A = 100°,弧 CA = 2∠B = 120°,弧 AB = 2∠C = 140°。\n第2步:由 BD = BC,三角形 BCD 为等腰三角形,∠BDC = ∠BCD = 70°,所以 ∠CBD = 180° − 140° = 40°,小于 ∠CBA = 60°,故 D 确实在边 AC 上。同理由 CE = CB 得 ∠CEB = ∠CBE = 60°,∠BCE = 60° < 70° = ∠C,故 E 在边 AB 上。\n第3步:D 在线段 AC 内部,所以 P 在弧 CA(不含 B 的那段)上。圆周角 ∠CBP = 40°,故弧 CP = 80°,弧 PA = 120° − 80° = 40°。\n第4步:同理 Q 在弧 AB(不含 C)上,∠BCQ = 60° 给出弧 BQ = 120°,所以弧 QA = 140° − 120° = 20°。\n第5步:由不经过 A 的弧所对的圆周角,∠PAC = (1/2)·弧 PC = 40°,∠BAQ = (1/2)·弧 BQ = 60°。P、Q 分别在角 CAB 之外的两侧,所以 ∠PAQ = ∠PAC + ∠CAB + ∠BAQ = 40° + 50° + 60° = 150°。\n第6步:检验:经过 A 的弧 PQ 为 40° + 20° = 60°,其对侧弧为 300°,圆周角 ∠PAQ = 300°/2 = 150°,一致。答案为 150。"
      }
    }
  },
  {
    "number": 6,
    "tags": [
      "coordinate-geometry",
      "tangent-circles",
      "rectangle",
      "triangle-area"
    ],
    "answer": "217",
    "version": {
      "ko": {
        "prompt": "좌표평면에서 원 Γ의 중심은 O=(0,0), 반지름은 2이고, 원 ω의 중심은 P=(8,0), 반지름은 6이므로 두 원은 외접한다. 직사각형 ABCD의 네 꼭짓점은 모두 Γ 위에 있고 각 변은 좌표축에 평행하며, A는 제1사분면, B는 제2사분면, C는 제3사분면, D는 제4사분면에 있다. T=(8,6)을 ω에서 가장 높은 점이라 하자. 삼각형 TAB와 삼각형 PAD의 넓이가 같을 때, 직사각형 ABCD의 넓이는 서로소인 양의 정수 m, n에 대해 m/n이다. m+n의 값을 구하시오.",
        "hint": "A=(a,b)로 놓으면 나머지 꼭짓점이 (±a,±b)로 정해집니다. 두 삼각형의 넓이를 a, b로 쓰면 ab 항이 양변에서 사라져 a와 b의 일차 관계가 나옵니다.",
        "working": "1단계: A=(a,b) (a,b>0)라 하자. B는 A와 y좌표가 같고 Γ 위에 있는 다른 점이므로 B=(−a,b)이다. 같은 방식으로 C=(−a,−b), D=(a,−b)이다. A가 Γ 위에 있으므로 a²+b²=4이고, 따라서 0<a<2, 0<b<2이다.\n2단계: 삼각형 TAB에서 밑변 AB는 길이 2a인 수평선분(y=b)이고, T의 y좌표가 6이므로 높이는 6−b이다. b<2<6이므로 6−b>0이다. 넓이는 (1/2)(2a)(6−b)=a(6−b)이다.\n3단계: 삼각형 PAD에서 밑변 AD는 길이 2b인 수직선분(x=a)이고, P의 x좌표가 8이므로 높이는 8−a이다. a<2<8이므로 8−a>0이다. 넓이는 (1/2)(2b)(8−a)=b(8−a)이다.\n4단계: 두 넓이가 같으므로 6a−ab=8b−ab이다. ab가 소거되어 6a=8b, 즉 a=4b/3이다.\n5단계: a²+b²=4에 대입하면 (16/9)b²+b²=25b²/9=4이므로 b²=36/25, b=6/5, a=8/5이다. 이는 0<a,b<2를 만족한다.\n6단계: 직사각형의 넓이는 (2a)(2b)=4ab=4·(48/25)=192/25이다. 192=2⁶·3이고 25=5²이므로 서로소이다. 따라서 m+n=192+25=217이다.\n검산: TAB의 넓이는 (1/2)(16/5)(24/5)=192/25, PAD의 넓이는 (1/2)(12/5)(32/5)=192/25로 같다."
      },
      "en": {
        "prompt": "In the coordinate plane, circle Γ has center O=(0,0) and radius 2, and circle ω has center P=(8,0) and radius 6, so the two circles are externally tangent. Rectangle ABCD has all four vertices on Γ and sides parallel to the coordinate axes, with A in the first quadrant, B in the second, C in the third, and D in the fourth. Let T=(8,6) be the highest point of ω. If triangles TAB and PAD have equal area, then the area of rectangle ABCD equals m/n for relatively prime positive integers m and n. Find m+n.",
        "hint": "Write A=(a,b); the other vertices are then (±a,±b). Express both triangle areas in terms of a and b: the ab terms cancel and leave a linear relation between a and b.",
        "working": "Step 1: Let A=(a,b) with a,b>0. B has the same y-coordinate as A and lies on Γ, so B=(−a,b). In the same way C=(−a,−b) and D=(a,−b). Since A is on Γ, a²+b²=4, so 0<a<2 and 0<b<2.\nStep 2: In triangle TAB the base AB is horizontal (y=b) with length 2a, and T has y-coordinate 6, so the height is 6−b. Because b<2<6, 6−b>0. The area is (1/2)(2a)(6−b)=a(6−b).\nStep 3: In triangle PAD the base AD is vertical (x=a) with length 2b, and P has x-coordinate 8, so the height is 8−a. Because a<2<8, 8−a>0. The area is (1/2)(2b)(8−a)=b(8−a).\nStep 4: Equal areas give 6a−ab=8b−ab. The ab terms cancel, leaving 6a=8b, so a=4b/3.\nStep 5: Substituting into a²+b²=4 gives (16/9)b²+b²=25b²/9=4, so b²=36/25, b=6/5, a=8/5. These satisfy 0<a,b<2.\nStep 6: The rectangle's area is (2a)(2b)=4ab=4·(48/25)=192/25. Since 192=2⁶·3 and 25=5², the fraction is in lowest terms, so m+n=192+25=217.\nCheck: area TAB=(1/2)(16/5)(24/5)=192/25 and area PAD=(1/2)(12/5)(32/5)=192/25, which are equal."
      },
      "zh-Hans": {
        "prompt": "在平面直角坐标系中,圆 Γ 的圆心为 O=(0,0),半径为 2;圆 ω 的圆心为 P=(8,0),半径为 6,因此两圆外切。矩形 ABCD 的四个顶点都在 Γ 上,各边平行于坐标轴,且 A 在第一象限,B 在第二象限,C 在第三象限,D 在第四象限。设 T=(8,6) 为 ω 的最高点。若三角形 TAB 与三角形 PAD 的面积相等,则矩形 ABCD 的面积为 m/n,其中 m,n 为互质的正整数。求 m+n。",
        "hint": "设 A=(a,b),则其余顶点为 (±a,±b)。用 a、b 表示两个三角形的面积,ab 项会相互抵消,得到 a 与 b 的一次关系。",
        "working": "第1步:设 A=(a,b),a,b>0。B 与 A 的纵坐标相同且在 Γ 上,所以 B=(−a,b)。同理 C=(−a,−b),D=(a,−b)。因为 A 在 Γ 上,所以 a²+b²=4,从而 0<a<2,0<b<2。\n第2步:在三角形 TAB 中,底 AB 是水平线段(y=b),长为 2a;T 的纵坐标为 6,所以高为 6−b。因为 b<2<6,故 6−b>0。面积为 (1/2)(2a)(6−b)=a(6−b)。\n第3步:在三角形 PAD 中,底 AD 是竖直线段(x=a),长为 2b;P 的横坐标为 8,所以高为 8−a。因为 a<2<8,故 8−a>0。面积为 (1/2)(2b)(8−a)=b(8−a)。\n第4步:两面积相等,得 6a−ab=8b−ab。ab 项抵消,得 6a=8b,即 a=4b/3。\n第5步:代入 a²+b²=4,得 (16/9)b²+b²=25b²/9=4,所以 b²=36/25,b=6/5,a=8/5,满足 0<a,b<2。\n第6步:矩形面积为 (2a)(2b)=4ab=4·(48/25)=192/25。192=2⁶·3,25=5²,分数已是最简,所以 m+n=192+25=217。\n检验:三角形 TAB 的面积为 (1/2)(16/5)(24/5)=192/25,三角形 PAD 的面积为 (1/2)(12/5)(32/5)=192/25,二者相等。"
      }
    }
  },
  {
    "number": 7,
    "tags": [
      "least-common-multiple",
      "inclusion-exclusion",
      "subsets"
    ],
    "answer": "240",
    "version": {
      "ko": {
        "prompt": "S를 360의 모든 양의 약수로 이루어진 집합이라 하자. S의 부분집합의 모든 원소의 최소공배수가 360일 때 그 부분집합을 좋은 부분집합이라 한다. (공집합은 좋은 부분집합이 아니다.) 좋은 부분집합의 개수를 N이라 할 때, N을 1000으로 나눈 나머지를 구하시오.",
        "hint": "360=2³·3²·5입니다. 최소공배수가 360이려면 2의 지수 3, 3의 지수 2, 5의 지수 1을 각각 '채워 주는' 원소가 부분집합 안에 (서로 다른 원소여도 됨) 있어야 합니다. 이 세 조건을 포함-배제로 세세요.",
        "working": "1단계: 360=2³·3²·5이므로 양의 약수는 4·3·2=24개이고, S의 부분집합은 2²⁴개이다. 부분집합의 최소공배수가 360이 되는 것은 2의 지수가 3인 원소(8의 배수), 3의 지수가 2인 원소(9의 배수), 5의 지수가 1인 원소(5의 배수)가 각각 적어도 하나씩 들어 있을 때와 동치이다. 공집합은 이 조건을 만족하지 못하므로 자동으로 제외된다.\n2단계: 조건 A, B, C를 각각 '8의 배수를 포함', '9의 배수를 포함', '5의 배수를 포함'이라 하고, 그 부정을 세자. A가 실패하는 부분집합은 8의 배수가 아닌 약수(2의 지수 0~2)만 쓰므로 3·3·2=18개의 약수에서 고르는 경우로 2¹⁸개이다. B가 실패하면 3의 지수 0~1이므로 4·2·2=16개에서 고르는 2¹⁶개이다. C가 실패하면 5를 쓰지 않으므로 4·3=12개에서 고르는 2¹²개이다.\n3단계: 두 조건이 동시에 실패하는 경우: A,B 모두 실패하면 3·2·2=12개의 약수, A,C 모두 실패하면 3·3·1=9개, B,C 모두 실패하면 4·2·1=8개이다. 세 조건 모두 실패하면 3·2·1=6개의 약수에서 고른다.\n4단계: 포함-배제에 의해 N=2²⁴−(2¹⁸+2¹⁶+2¹²)+(2¹²+2⁹+2⁸)−2⁶.\n5단계: 계산하면 16777216−331776+4864−64=16450240이다.\n6단계: 따라서 N=16450240이고, 1000으로 나눈 나머지는 240이다.\n검산: 뫼비우스 공식 Σ_{d|360} μ(360/d)·2^{τ(d)}=2²⁴−2¹⁸−2¹⁶−2¹²+2¹²+2⁹+2⁸−2⁶ 로도 같은 값이 나온다."
      },
      "en": {
        "prompt": "Let S be the set of all positive divisors of 360. A subset of S is called good if the least common multiple of its elements equals 360 (the empty set is not good). Let N be the number of good subsets. Find the remainder when N is divided by 1000.",
        "hint": "360=2³·3²·5. The lcm equals 360 exactly when the subset contains an element supplying 2³, an element supplying 3², and an element supplying 5 (possibly three different elements). Count with inclusion-exclusion over these three requirements.",
        "working": "Step 1: 360=2³·3²·5 has 4·3·2=24 positive divisors, so S has 2²⁴ subsets. A subset has lcm 360 exactly when it contains a multiple of 8, a multiple of 9, and a multiple of 5 (not necessarily distinct elements, since each element has to supply only one of the full prime powers). The empty set fails these requirements and is excluded automatically.\nStep 2: Let A, B, C be the requirements 'contains a multiple of 8', 'contains a multiple of 9', 'contains a multiple of 5'. A subset failing A uses only divisors with 2-exponent 0 to 2: 3·3·2=18 divisors, so 2¹⁸ subsets. Failing B uses only 3-exponent 0 or 1: 4·2·2=16 divisors, giving 2¹⁶. Failing C uses no factor 5: 4·3=12 divisors, giving 2¹².\nStep 3: Failing two at once: A and B leaves 3·2·2=12 divisors; A and C leaves 3·3·1=9; B and C leaves 4·2·1=8. Failing all three leaves 3·2·1=6 divisors.\nStep 4: By inclusion-exclusion, N=2²⁴−(2¹⁸+2¹⁶+2¹²)+(2¹²+2⁹+2⁸)−2⁶.\nStep 5: Numerically, 16777216−331776+4864−64=16450240.\nStep 6: So N=16450240, and its remainder modulo 1000 is 240.\nCheck: the Möbius formula Σ_{d|360} μ(360/d)·2^{τ(d)}=2²⁴−2¹⁸−2¹⁶−2¹²+2¹²+2⁹+2⁸−2⁶ gives the same value."
      },
      "zh-Hans": {
        "prompt": "设 S 为 360 的所有正约数组成的集合。若 S 的某个子集中所有元素的最小公倍数等于 360,则称该子集为好子集(空集不是好子集)。设好子集的个数为 N,求 N 除以 1000 的余数。",
        "hint": "360=2³·3²·5。最小公倍数等于 360,当且仅当子集中有元素提供 2³,有元素提供 3²,有元素提供 5(可以是三个不同的元素)。对这三个要求用容斥原理计数。",
        "working": "第1步:360=2³·3²·5 有 4·3·2=24 个正约数,所以 S 有 2²⁴ 个子集。子集的最小公倍数为 360,当且仅当其中含有 8 的倍数、9 的倍数和 5 的倍数(不必是同一个元素)。空集不满足这些要求,自动被排除。\n第2步:设条件 A、B、C 分别为“含 8 的倍数”“含 9 的倍数”“含 5 的倍数”。不满足 A 的子集只用 2 的指数为 0 到 2 的约数,共 3·3·2=18 个约数,故有 2¹⁸ 个子集;不满足 B 的子集只用 3 的指数为 0 或 1 的约数,共 4·2·2=16 个,故有 2¹⁶ 个;不满足 C 的子集不含因子 5,共 4·3=12 个约数,故有 2¹² 个。\n第3步:同时不满足两个条件:A、B 同时不满足剩 3·2·2=12 个约数;A、C 剩 3·3·1=9 个;B、C 剩 4·2·1=8 个。三个条件都不满足时剩 3·2·1=6 个约数。\n第4步:由容斥原理,N=2²⁴−(2¹⁸+2¹⁶+2¹²)+(2¹²+2⁹+2⁸)−2⁶。\n第5步:计算得 16777216−331776+4864−64=16450240。\n第6步:所以 N=16450240,除以 1000 的余数为 240。\n检验:莫比乌斯公式 Σ_{d|360} μ(360/d)·2^{τ(d)}=2²⁴−2¹⁸−2¹⁶−2¹²+2¹²+2⁹+2⁸−2⁶ 给出相同的值。"
      }
    }
  },
  {
    "number": 8,
    "tags": [
      "optimization",
      "money",
      "modular-arithmetic",
      "casework"
    ],
    "answer": "668",
    "version": {
      "ko": {
        "prompt": "한 키오스크는 가치가 1, 4, 6점인 토큰만 받으며, 각 토큰은 무한히 많이 있다. 정확히 N점을 내기 위해 키오스크는 다음 탐욕 규칙을 쓴다: 남은 금액이 0이 될 때까지, 남은 금액을 넘지 않는 가장 큰 가치의 토큰을 반복해서 하나씩 고른다. N점을 정확히 만드는 모든 방법 중 탐욕 규칙이 사용하는 토큰 수가 최소일 때 N을 효율적이라 한다. 1 이상 1000 이하의 정수 중 효율적인 N은 모두 몇 개인가?",
        "hint": "토큰 수가 최소인 구성에서는 4짜리 3개(=6짜리 2개), 1짜리 4개(=4짜리 1개), 4+1+1(=6)을 더 적은 토큰으로 바꿀 수 있습니다. 이렇게 줄이면 4와 1로 만드는 부분이 몇 가지로 제한되니, N을 6으로 나눈 나머지별로 비교하세요.",
        "working": "1단계(구조 축소): 토큰 수가 최소인 구성에서는 다음이 성립한다. 4가 3개 이상이면 4+4+4=6+6으로 바꿔 토큰이 줄어든다. 1이 4개 이상이면 1+1+1+1=4로 바꿔 줄어든다. 4가 하나 이상 있고 1이 2개 이상이면 4+1+1=6으로 바꿔 줄어든다. 따라서 6이 아닌 토큰들의 합 t는 {0,1,2,3}(1만 사용, 토큰 0,1,2,3개), {4,5}(4 하나와 1을 0 또는 1개, 토큰 1,2개), {8,9}(4 둘과 1을 0 또는 1개, 토큰 2,3개) 중 하나이고, 나머지는 6짜리이다.\n2단계(나머지별 최적): t≡N (mod 6)이고 t≤N이어야 한다. N≡0이면 t=0, N≡1이면 t=1(7은 불가), N≡4이면 t=4, N≡5이면 t=5로 t가 유일하다. N≡2이면 t=2(토큰 (N−2)/6+2개) 또는 t=8(N≥8일 때 (N−8)/6+2개)이고, t=8이 1개 더 적다. N≡3이면 t=3(토큰 (N−3)/6+3개) 또는 t=9(N≥9일 때 (N−9)/6+3개)이고, t=9가 1개 더 적다.\n3단계(탐욕과 비교): 탐욕은 6을 ⌊N/6⌋개 쓰고, 나머지 r(0≤r≤5)를 r=4이면 4 하나, r=5이면 4+1, 그 외에는 1들로 채운다. 즉 탐욕의 t는 가능한 t 중 가장 작은 값 r이다. 따라서 N≡0,1,4,5 (mod 6)이면 탐욕은 항상 최적이다. N≡2이면 N≥8일 때 탐욕이 최적이 아니고(N=2는 최적), N≡3이면 N≥9일 때 최적이 아니다(N=3은 최적).\n4단계(개수): 1000 이하에서 N≡2 (mod 6), N≥8인 수는 8, 14, …, 998로 (998−8)/6+1=166개이다. N≡3 (mod 6), N≥9인 수는 9, 15, …, 999로 (999−9)/6+1=166개이다. 비효율적인 N은 모두 332개이다.\n5단계: 효율적인 N은 1000−332=668개이다.\n검산: N=8은 탐욕이 6+1+1(3개)이지만 4+4(2개)가 있고, N=9는 탐욕 6+1+1+1(4개) 대 4+4+1(3개)이다. N=7(6+1), N=10(6+4), N=11(6+4+1)은 탐욕이 최적이다."
      },
      "en": {
        "prompt": "A kiosk accepts only tokens worth 1, 4, and 6 points, with an unlimited supply of each. To pay exactly N points the kiosk uses this greedy rule: until nothing remains, it repeatedly takes one token of the largest value that does not exceed the remaining amount. Call N efficient if the number of tokens used by the greedy rule is the smallest possible among all ways to make exactly N points. How many integers N with 1≤N≤1000 are efficient?",
        "hint": "In a collection with the fewest tokens, three 4s can be replaced by two 6s, four 1s by one 4, and 4+1+1 by one 6. After these reductions the part made of 4s and 1s has only a few possible values, so compare cases by N mod 6.",
        "working": "Step 1 (reduce the structure): In a minimum collection, three or more 4s can be replaced (4+4+4=6+6) to save a token; four or more 1s can be replaced (1+1+1+1=4); and a 4 together with two 1s can be replaced (4+1+1=6). So the total t of the non-6 tokens is one of: 0,1,2,3 (only 1s; 0,1,2,3 tokens), 4,5 (one 4 plus zero or one 1; 1 or 2 tokens), 8,9 (two 4s plus zero or one 1; 2 or 3 tokens). All remaining value is in 6s.\nStep 2 (optimum by residue): We need t≡N (mod 6) and t≤N. For N≡0, 1, 4, 5 the value t is forced (t=0, 1, 4, 5 respectively; 7 is not allowed). For N≡2, t=2 uses (N−2)/6+2 tokens and t=8 (when N≥8) uses (N−8)/6+2, which is one fewer. For N≡3, t=3 uses (N−3)/6+3 tokens and t=9 (when N≥9) uses (N−9)/6+3, one fewer.\nStep 3 (compare with greedy): Greedy takes ⌊N/6⌋ sixes and then fills the remainder r (0≤r≤5): r=4 gives one 4, r=5 gives 4+1, otherwise r ones. So greedy's t is the smallest allowed value, t=r. Hence greedy is always optimal for N≡0,1,4,5 (mod 6). For N≡2 it is optimal only when N<8 (that is, N=2), and for N≡3 only when N<9 (that is, N=3).\nStep 4 (count failures): N≡2 (mod 6) with 8≤N≤1000: 8, 14, …, 998, which is (998−8)/6+1=166 values. N≡3 (mod 6) with 9≤N≤1000: 9, 15, …, 999, which is (999−9)/6+1=166 values. So 332 values of N are not efficient.\nStep 5: The number of efficient N is 1000−332=668.\nCheck: for N=8 greedy gives 6+1+1 (3 tokens) but 4+4 uses 2; for N=9 greedy gives 6+1+1+1 (4) but 4+4+1 uses 3. For N=7 (6+1), N=10 (6+4), N=11 (6+4+1) greedy is optimal."
      },
      "zh-Hans": {
        "prompt": "一台自助机只接受面值为 1、4、6 分的代币,每种代币数量不限。要恰好支付 N 分,机器采用如下贪心规则:在剩余金额变为 0 之前,每次取一枚不超过剩余金额的最大面值的代币。若在所有恰好凑成 N 分的方式中,贪心规则所用的代币枚数最少,则称 N 是高效的。在 1≤N≤1000 的整数中,有多少个 N 是高效的?",
        "hint": "在代币枚数最少的方案中,三枚 4 可换成两枚 6,四枚 1 可换成一枚 4,4+1+1 可换成一枚 6。化简后由 4 和 1 组成的部分只有少数几种取值,按 N 除以 6 的余数分类比较。",
        "working": "第1步(化简结构):在枚数最少的方案中,若有三枚及以上的 4,可用 4+4+4=6+6 替换而减少枚数;若有四枚及以上的 1,可用 1+1+1+1=4 替换;若有一枚 4 同时至少有两枚 1,可用 4+1+1=6 替换。因此非 6 代币的总和 t 只能是:0,1,2,3(只用 1,枚数 0,1,2,3);4,5(一枚 4 加 0 或 1 枚 1,枚数 1,2);8,9(两枚 4 加 0 或 1 枚 1,枚数 2,3)。其余金额全部用 6 凑成。\n第2步(按余数求最优):需要 t≡N (mod 6) 且 t≤N。当 N≡0,1,4,5 时,t 唯一(分别为 0,1,4,5;7 不允许)。当 N≡2 时,t=2 用 (N−2)/6+2 枚,t=8(需 N≥8)用 (N−8)/6+2 枚,少 1 枚。当 N≡3 时,t=3 用 (N−3)/6+3 枚,t=9(需 N≥9)用 (N−9)/6+3 枚,少 1 枚。\n第3步(与贪心比较):贪心先取 ⌊N/6⌋ 枚 6,再处理余数 r(0≤r≤5):r=4 取一枚 4,r=5 取 4+1,其余用 r 枚 1。即贪心的 t 是允许值中最小的 t=r。因此 N≡0,1,4,5 (mod 6) 时贪心总是最优;N≡2 时仅当 N<8(即 N=2)才最优;N≡3 时仅当 N<9(即 N=3)才最优。\n第4步(统计失败的 N):N≡2 (mod 6) 且 8≤N≤1000:8,14,…,998,共 (998−8)/6+1=166 个。N≡3 (mod 6) 且 9≤N≤1000:9,15,…,999,共 (999−9)/6+1=166 个。因此不高效的 N 共 332 个。\n第5步:高效的 N 共有 1000−332=668 个。\n检验:N=8 时贪心为 6+1+1(3 枚),而 4+4 只需 2 枚;N=9 时贪心为 6+1+1+1(4 枚),而 4+4+1 只需 3 枚。N=7(6+1)、N=10(6+4)、N=11(6+4+1)时贪心是最优的。"
      }
    }
  },
  {
    "number": 9,
    "tags": [
      "trigonometry",
      "calculus",
      "systematic-listing"
    ],
    "answer": "42",
    "version": {
      "ko": {
        "prompt": "f(x)=sin(5π cos 4x)라 하자. 열린구간 0<x<π에서 f의 영점의 개수를 n이라 하고, 그 영점 중 y=f(x)의 그래프가 x축에 접하는 (즉 f(x)=0이면서 f′(x)=0인) 점의 개수를 t라 하자. n+t의 값을 구하시오.",
        "hint": "sin(5π cos 4x)=0이면 5 cos 4x가 정수 k이고 −5≤k≤5입니다. u=4x로 바꾸면 u는 (0,4π)를 움직이니, 각 k마다 cos u=k/5의 해를 세고, f′에 곱해진 코사인 인자는 영점에서 ±1임을 이용하세요.",
        "working": "1단계: f(x)=0은 5π cos 4x가 π의 정수배일 때, 즉 cos 4x=k/5 (k는 정수, −5≤k≤5)일 때이다. u=4x로 놓으면 0<x<π는 0<u<4π(코사인의 두 주기)이다.\n2단계(영점 세기): k=5이면 cos u=1이고 (0,4π)에서 u=2π 하나뿐이다(u=0, 4π는 열린구간 밖). k=−5이면 cos u=−1이고 u=π, 3π로 2개이다. |k|≤4인 9개의 k에서는 |k/5|<1이므로 한 주기에 해가 2개씩, 두 주기에서 4개씩이고 모두 (0,4π) 안에 있다: 9·4=36개.\n3단계: 서로 다른 k는 cos 4x 값이 다르므로 해가 겹치지 않는다. n=1+2+36=39이다.\n4단계(접하는 영점): f′(x)=cos(5π cos 4x)·5π·(−4 sin 4x)=−20π cos(5π cos 4x) sin 4x. 영점에서 5π cos 4x=kπ이므로 cos(kπ)=±1≠0이다. 따라서 영점에서 f′=0일 필요충분조건은 sin 4x=0, 즉 cos 4x=±1이고 이는 k=±5이다.\n5단계: k=±5인 영점은 u=π, 2π, 3π의 3개이므로 t=3이다. |k|≤4인 영점에서는 sin 4x≠0이어서 그래프가 x축을 가로지른다.\n6단계: n+t=39+3=42이다.\n검산: 열린구간이므로 x=0, π(k=5)는 제외했고, 닫힌구간이었다면 n=41, t=5였을 것이다."
      },
      "en": {
        "prompt": "Let f(x)=sin(5π cos 4x). On the open interval 0<x<π, let n be the number of zeros of f, and let t be the number of those zeros at which the graph of y=f(x) is tangent to the x-axis (that is, f(x)=0 and f′(x)=0). Find n+t.",
        "hint": "sin(5π cos 4x)=0 means 5 cos 4x is an integer k with −5≤k≤5. Substitute u=4x, so u runs over (0,4π), count the solutions of cos u=k/5 for each k, and use the fact that the cosine factor in f′ equals ±1 at a zero.",
        "working": "Step 1: f(x)=0 exactly when 5π cos 4x is an integer multiple of π, i.e. cos 4x=k/5 for an integer k with −5≤k≤5. Let u=4x; then 0<x<π becomes 0<u<4π, which is two periods of cosine.\nStep 2 (count zeros): For k=5, cos u=1 has only u=2π in (0,4π) (u=0 and u=4π are excluded). For k=−5, cos u=−1 gives u=π and 3π: 2 solutions. For the nine values |k|≤4 we have |k/5|<1, so there are 2 solutions per period and 4 in (0,4π), all inside the interval: 9·4=36.\nStep 3: Different k give different values of cos 4x, so no zero is counted twice. Hence n=1+2+36=39.\nStep 4 (tangent zeros): f′(x)=cos(5π cos 4x)·5π·(−4 sin 4x)=−20π cos(5π cos 4x) sin 4x. At a zero, 5π cos 4x=kπ, so cos(kπ)=±1≠0. Thus f′=0 there exactly when sin 4x=0, i.e. cos 4x=±1, i.e. k=±5.\nStep 5: The zeros with k=±5 are u=π, 2π, 3π, so t=3. At the other zeros sin 4x≠0, so the graph crosses the x-axis transversally.\nStep 6: n+t=39+3=42.\nCheck: the interval is open, so x=0 and x=π (k=5) are excluded; on the closed interval one would get n=41 and t=5."
      },
      "zh-Hans": {
        "prompt": "设 f(x)=sin(5π cos 4x)。在开区间 0<x<π 上,设 f 的零点个数为 n,并设这些零点中使曲线 y=f(x) 与 x 轴相切(即 f(x)=0 且 f′(x)=0)的个数为 t。求 n+t。",
        "hint": "sin(5π cos 4x)=0 等价于 5 cos 4x 为整数 k,且 −5≤k≤5。令 u=4x,则 u 取遍 (0,4π);对每个 k 数出 cos u=k/5 的解,并利用 f′ 中的余弦因子在零点处等于 ±1。",
        "working": "第1步:f(x)=0 当且仅当 5π cos 4x 是 π 的整数倍,即 cos 4x=k/5,其中 k 为整数,−5≤k≤5。令 u=4x,则 0<x<π 变为 0<u<4π,即余弦的两个周期。\n第2步(数零点):k=5 时,cos u=1 在 (0,4π) 内只有 u=2π(u=0 和 u=4π 在开区间之外)。k=−5 时,cos u=−1 得 u=π,3π,共 2 个。对 |k|≤4 的 9 个 k,有 |k/5|<1,每个周期有 2 个解,在 (0,4π) 内共 4 个,均在区间内:9·4=36 个。\n第3步:不同的 k 对应不同的 cos 4x 值,零点不会重复计数。所以 n=1+2+36=39。\n第4步(相切的零点):f′(x)=cos(5π cos 4x)·5π·(−4 sin 4x)=−20π cos(5π cos 4x) sin 4x。在零点处 5π cos 4x=kπ,故 cos(kπ)=±1≠0。因此零点处 f′=0 当且仅当 sin 4x=0,即 cos 4x=±1,即 k=±5。\n第5步:k=±5 的零点为 u=π,2π,3π,所以 t=3。其余零点处 sin 4x≠0,曲线穿过 x 轴。\n第6步:n+t=39+3=42。\n检验:区间是开区间,所以 x=0 和 x=π(k=5)被排除;若是闭区间,则 n=41,t=5。"
      }
    }
  },
  {
    "number": 10,
    "tags": [
      "arrangements-with-restrictions",
      "combinations",
      "casework"
    ],
    "answer": "823",
    "version": {
      "ko": {
        "prompt": "일렬로 놓인 15개의 의자 중 8개에 학생이 한 명씩 앉으려 한다. 연속한 네 의자에 모두 학생이 앉는 일이 없도록 앉는 방법으로, 학생이 앉는 의자의 집합을 정하는 경우의 수를 N이라 하자. N을 1000으로 나눈 나머지를 구하시오.",
        "hint": "비어 있는 의자 7개가 줄을 8개의 칸(양 끝 포함)으로 나눕니다. 각 칸에 앉는 학생 수는 0 이상 3 이하이고 합이 8입니다. 상한 3을 어기는 경우를 포함-배제로 빼세요.",
        "working": "1단계: 비어 있는 의자는 15−8=7개이다. 이 7개가 줄을 8개의 칸(맨 앞, 사이사이 6곳, 맨 뒤)으로 나누고, 각 칸 안의 앉은 의자들은 서로 연속이며 다른 칸의 의자와는 빈 의자로 떨어져 있다. 따라서 '연속한 네 의자가 모두 차 있지 않음'은 각 칸에 앉은 학생 수가 3 이하라는 조건과 같다.\n2단계: 칸 i에 앉은 학생 수를 g_i라 하면 g_1+…+g_8=8, 0≤g_i≤3이고, 이런 순서쌍과 앉는 의자 집합이 일대일 대응한다.\n3단계: 상한 없이 음이 아닌 정수해의 수는 C(8+7,7)=C(15,7)=6435이다.\n4단계(포함-배제): 어떤 g_i가 4 이상인 경우, g_i=4+h로 놓으면 나머지 합 4를 8개 변수에 배분하므로 C(4+7,7)=C(11,7)=330이고, i가 8가지이므로 8·330=2640이다. 두 변수가 동시에 4 이상이면 합이 최소 8이라 g_i=g_j=4, 나머지 0인 경우 하나뿐이므로 C(8,2)·1=28이다. 세 변수가 4 이상이면 합이 12>8이라 불가능하다.\n5단계: N=6435−2640+28=3823이다. 따라서 N을 1000으로 나눈 나머지는 823이다.\n검산: 연속한 블록의 개수 m을 기준으로 세면 Σ c(m)·C(8,m)=3·56+19·70+30·56+21·28+7·8+1·1=3823 (c(m)은 8을 1~3인 m개의 수로 나누는 순서 있는 분할의 수)으로 일치한다."
      },
      "en": {
        "prompt": "Eight students sit in 15 chairs arranged in a row, one student per chair, so that no four consecutive chairs are all occupied. Let N be the number of possible sets of occupied chairs. Find the remainder when N is divided by 1000.",
        "hint": "The 7 empty chairs split the row into 8 gaps (including both ends). Each gap holds between 0 and 3 students and the total is 8. Remove the cases that break the upper bound 3 using inclusion-exclusion.",
        "working": "Step 1: There are 15−8=7 empty chairs. They split the row into 8 gaps (before the first empty chair, six between consecutive empty chairs, and after the last). The occupied chairs inside one gap are consecutive, and different gaps are separated by an empty chair. So 'no four consecutive occupied chairs' means each gap contains at most 3 students.\nStep 2: Let g_i be the number of students in gap i. Then g_1+…+g_8=8 with 0≤g_i≤3, and these ordered tuples correspond one-to-one with the allowed sets of occupied chairs.\nStep 3: Without the upper bound, the number of nonnegative integer solutions is C(8+7,7)=C(15,7)=6435.\nStep 4 (inclusion-exclusion): If some g_i≥4, write g_i=4+h; the remaining total 4 is distributed among 8 variables in C(4+7,7)=C(11,7)=330 ways, and there are 8 choices of i, giving 8·330=2640. If two variables are ≥4, the total forces both to equal 4 and all others 0: one solution, so C(8,2)·1=28. Three variables ≥4 would need total at least 12>8, impossible.\nStep 5: N=6435−2640+28=3823, so the remainder modulo 1000 is 823.\nCheck: counting by the number m of occupied blocks gives Σ c(m)·C(8,m)=3·56+19·70+30·56+21·28+7·8+1·1=3823, where c(m) is the number of ordered ways to write 8 as a sum of m parts each from 1 to 3. The two methods agree."
      },
      "zh-Hans": {
        "prompt": "15 把椅子排成一行,8 名学生各坐一把椅子,要求不出现连续四把椅子全部有人坐的情形。设可能的被坐椅子的集合个数为 N,求 N 除以 1000 的余数。",
        "hint": "7 把空椅子把整行分成 8 个空档(包括两端)。每个空档里坐的学生数在 0 到 3 之间,总和为 8。用容斥原理减去违反上限 3 的情形。",
        "working": "第1步:空椅子有 15−8=7 把。它们把整行分成 8 个空档(第一把空椅子之前、相邻空椅子之间的 6 处、最后一把空椅子之后)。同一空档内被坐的椅子是连续的,不同空档之间由空椅子隔开。因此“没有连续四把椅子都有人”等价于每个空档内至多坐 3 人。\n第2步:设第 i 个空档内的学生数为 g_i,则 g_1+…+g_8=8,0≤g_i≤3,这样的有序数组与合乎要求的被坐椅子集合一一对应。\n第3步:不考虑上限时,非负整数解的个数为 C(8+7,7)=C(15,7)=6435。\n第4步(容斥):若某个 g_i≥4,令 g_i=4+h,其余总和 4 分给 8 个变量,有 C(4+7,7)=C(11,7)=330 种,i 有 8 种选法,共 8·330=2640。若有两个变量 ≥4,则总和迫使二者都等于 4、其余为 0,只有 1 种,故为 C(8,2)·1=28。三个变量 ≥4 需要总和至少 12>8,不可能。\n第5步:N=6435−2640+28=3823,所以除以 1000 的余数为 823。\n检验:按有人坐的连续块数 m 计数,Σ c(m)·C(8,m)=3·56+19·70+30·56+21·28+7·8+1·1=3823,其中 c(m) 表示把 8 写成 m 个取值在 1 到 3 的有序加数之和的方法数。两种方法结果一致。"
      }
    }
  },
  {
    "number": 11,
    "tags": [
      "regular-polygon",
      "graph-theory",
      "greatest-common-divisor",
      "casework"
    ],
    "answer": "617",
    "version": {
      "ko": {
        "prompt": "정36각형의 꼭짓점 36개를 18개의 쌍으로 나누고, 각 쌍을 선분(다각형의 현이며 지름일 수도 있음)으로 잇는다. 모든 꼭짓점은 정확히 하나의 선분의 끝점이어야 하고, 18개의 선분의 길이는 모두 같아야 한다. 이러한 18개 선분의 집합을 고르는 방법은 모두 몇 가지인가?",
        "hint": "현의 길이가 같다는 것은 둘레를 따라 건너뛰는 간격 k(1≤k≤18)가 같다는 뜻이다. k를 고정하고 각 꼭짓점 v를 v±k와 잇는 그래프를 보면, 길이가 같은 gcd(36,k)개의 사이클로 나뉜다. 각 사이클의 완전매칭 수를 세어 보라.",
        "working": "1단계: 정36각형에서 두 현의 길이가 같을 필요충분조건은 두 현이 건너뛰는 꼭짓점 간격이 같은 것이다(간격 k와 36−k는 같은 현). 따라서 간격 k(1≤k≤18)를 하나 고르고, 꼭짓점을 0,1,…,35로 번호 매겨 v와 v±k(mod 36)를 잇는 그래프 G_k에서 완전매칭(모든 꼭짓점을 정확히 한 번씩 덮는 간선 집합)의 개수를 세면 된다. 서로 다른 k의 매칭은 현의 길이가 달라 서로 다른 집합이다.\n2단계: k<18이면 2k≠36이므로 각 꼭짓점의 이웃은 v+k, v−k 두 개로 서로 다르고, G_k는 모든 차수가 2인 그래프이다. v, v+k, v+2k, …는 36/d번째에서 처음 v로 돌아오므로(d=gcd(36,k)) G_k는 길이 L=36/d인 사이클 d개의 합이다. 차수 2인 그래프의 완전매칭은 각 사이클에서 따로 정해지고, 짝수 길이 사이클은 간선을 번갈아 고르는 2가지, 홀수 길이 사이클은 0가지이다. 따라서 L이 짝수이면 2^d, 홀수이면 0이다.\n3단계: k=18이면 각 꼭짓점의 이웃은 맞은편 꼭짓점 하나뿐이므로 18개의 지름이 유일한 매칭이다: 1가지.\n4단계: 경우 나누기. d=1(k=1,5,7,11,13,17): L=36 짝수, 각 2가지, 합 12. d=2(k=2,10,14): L=18, 각 4가지, 합 12. d=3(k=3,15): L=12, 각 8가지, 합 16. d=4(k=4,8,16): L=9 홀수, 0. d=6(k=6): L=6, 2^6=64. d=9(k=9): L=4, 2^9=512. d=12(k=12): L=3 홀수, 0. k=18: 1. k의 개수는 6+3+2+3+1+1+1+1=18로 1~18을 모두 다뤘다.\n5단계: 12+12+16+0+64+512+0+1=617. 검산: k=9는 정사각형 9개(4개 꼭짓점씩) 각각에서 대각선 쌍이 아닌 변 2쌍 중 하나를 고르는 것이므로 2^9=512가 맞다. 답은 617."
      },
      "en": {
        "prompt": "The 36 vertices of a regular 36-gon are to be split into 18 pairs, and each pair is joined by a segment (a chord of the polygon, possibly a diameter). Every vertex must be an endpoint of exactly one segment, and all 18 segments must have the same length. In how many ways can the set of 18 segments be chosen?",
        "hint": "Equal chords means the same step k (1≤k≤18) around the polygon. For a fixed k, look at the graph joining each vertex v to v±k: it splits into gcd(36,k) cycles of equal length. Count the perfect matchings of each cycle.",
        "working": "Step 1: In a regular 36-gon two chords have equal length exactly when they skip the same number of vertices (steps k and 36−k give the same chord). So fix a step k with 1≤k≤18, label the vertices 0,1,…,35, and count perfect matchings (edge sets covering every vertex exactly once) of the graph G_k that joins v to v±k (mod 36). Different k give different chord lengths, hence different sets, so the counts add.\nStep 2: For k<18 we have 2k≠36, so each vertex has two distinct neighbours v+k and v−k, and G_k is 2-regular. The walk v, v+k, v+2k, … first returns to v after 36/d steps, where d=gcd(36,k). So G_k is a disjoint union of d cycles of length L=36/d. A perfect matching of G_k is a perfect matching of each cycle separately. An even cycle has exactly 2 (alternate edges) and an odd cycle has none. So G_k contributes 2^d if L is even and 0 if L is odd.\nStep 3: For k=18 each vertex has only one neighbour, its antipode, so the 18 diameters are the only matching: 1 way.\nStep 4: Casework. d=1 (k=1,5,7,11,13,17): L=36 is even, 2 each, total 12. d=2 (k=2,10,14): L=18, 4 each, total 12. d=3 (k=3,15): L=12, 8 each, total 16. d=4 (k=4,8,16): L=9 is odd, 0. d=6 (k=6): L=6, 2^6=64. d=9 (k=9): L=4, 2^9=512. d=12 (k=12): L=3 is odd, 0. k=18: 1. The number of k values is 6+3+2+3+1+1+1+1=18, so every k was covered.\nStep 5: 12+12+16+0+64+512+0+1=617. Check: for k=9 the graph is nine 4-cycles, each with 2 matchings, giving 2^9=512, as used. The answer is 617."
      },
      "zh-Hans": {
        "prompt": "把正36边形的36个顶点分成18对,每一对用一条线段连接(线段是多边形的弦,也可以是直径)。每个顶点恰好是一条线段的端点,并且这18条线段的长度都相等。选出这18条线段的方式共有多少种?",
        "hint": "弦长相等意味着沿多边形边界跳过的间隔 k(1≤k≤18)相同。固定 k,考虑把每个顶点 v 与 v±k 相连的图,它分解为 gcd(36,k) 个长度相同的圈。数一数每个圈的完美匹配个数。",
        "working": "第1步:在正36边形中,两条弦长度相等当且仅当它们跨过的顶点间隔相同(间隔 k 与 36−k 给出同一条弦长)。因此固定间隔 k(1≤k≤18),将顶点编号为0,1,…,35,在把 v 与 v±k(mod 36)相连的图 G_k 中数完美匹配(恰好覆盖每个顶点一次的边集)。不同的 k 对应不同的弦长,得到的集合互不相同,所以各情形的数目可以相加。\n第2步:当 k<18 时 2k≠36,每个顶点有两个不同的邻点 v+k 与 v−k,G_k 是各顶点度数为2的图。序列 v, v+k, v+2k, … 在 36/d 步后首次回到 v(d=gcd(36,k)),所以 G_k 是 d 个长为 L=36/d 的圈的不交并。完美匹配在每个圈上分别确定:偶圈恰有2种(交替取边),奇圈没有。因此 L 为偶数时该 k 贡献 2^d,L 为奇数时贡献0。\n第3步:当 k=18 时每个顶点只有一个邻点(对径点),18条直径是唯一的匹配,共1种。\n第4步:分类讨论。d=1(k=1,5,7,11,13,17):L=36 为偶数,各2种,共12。d=2(k=2,10,14):L=18,各4种,共12。d=3(k=3,15):L=12,各8种,共16。d=4(k=4,8,16):L=9 为奇数,0。d=6(k=6):L=6,2^6=64。d=9(k=9):L=4,2^9=512。d=12(k=12):L=3 为奇数,0。k=18:1。k 的个数为 6+3+2+3+1+1+1+1=18,1到18全部覆盖。\n第5步:12+12+16+0+64+512+0+1=617。检验:k=9 时图是9个4-圈,每个有2种匹配,故为 2^9=512,与上面一致。答案为617。"
      }
    }
  },
  {
    "number": 12,
    "tags": [
      "law-of-cosines",
      "triangle-area",
      "quadratic",
      "pattern-recognition"
    ],
    "answer": "73",
    "version": {
      "ko": {
        "prompt": "평면 위의 점 O와 점 P₀, P₁, P₂, P₃가 있고, i=1,2,3에 대해 P_i는 반직선 OP_{i−1}을 O를 중심으로 반시계 방향으로 90° 회전시킨 반직선 위에 있다(거리 OP_i는 서로 다를 수 있다). 삼각형 OP₀P₁, OP₁P₂, OP₂P₃의 넓이는 각각 12이고, 꺾인 선 O→P₀→P₁→P₂→P₃→O의 전체 길이는 46이다. (OP₀ − OP₃)²의 값을 구하시오.",
        "hint": "r_i=OP_i라 하면 넓이 조건에서 r₀r₁=r₁r₂=r₂r₃=24이므로 거리가 번갈아 a, b, a, b로 나타난다. 그러면 바깥쪽 선분 세 개의 길이가 모두 같고, 그 길이는 a²+b²로 표현된다.",
        "working": "1단계: r_i=OP_i라 하자. 각 삼각형은 O에서 직각이므로 넓이 조건은 (1/2)r_i r_{i+1}=12, 즉 r₀r₁=r₁r₂=r₂r₃=24이다. 따라서 r₂=r₀=a, r₃=r₁=b로 번갈아 나타나고 ab=24이다. 이때 OP₀=a, OP₃=b이다.\n2단계: 피타고라스(코사인법칙에서 cos90°=0)에 의해 P₀P₁=P₁P₂=P₂P₃=√(a²+b²)이다. w=a²+b², s=√w라 하면 꺾인 선의 길이는 a+b+3s=46이다.\n3단계: (a+b)²=w+2ab=s²+48이므로 a+b=√(s²+48)이고, 식은 √(s²+48)+3s=46이다. 따라서 √(s²+48)=46−3s이고 이를 위해 s≤46/3이어야 한다. 제곱하면 s²+48=2116−276s+9s², 즉 2s²−69s+517=0이고 (s−11)(2s−47)=0이다. s=47/2는 46/3보다 커서 버리고 s=11이다.\n4단계: w=121, (a+b)²=169이므로 a+b=13이다. a, b는 t²−13t+24=0의 두 근이며 판별식이 169−96=73>0이므로 실제 양의 실수로 존재한다(w≥2ab=48도 만족).\n5단계: (OP₀−OP₃)²=(a−b)²=(a+b)²−4ab=169−96=73. 검산: a+b+3s=13+33=46, 넓이 (1/2)·24=12로 조건을 모두 만족한다. 답은 73."
      },
      "en": {
        "prompt": "In the plane, let O be a point and let P₀, P₁, P₂, P₃ be points such that for i=1,2,3 the point P_i lies on the ray obtained by rotating ray OP_{i−1} by 90° counterclockwise about O (the distances OP_i need not be equal). Each of the triangles OP₀P₁, OP₁P₂, OP₂P₃ has area 12, and the closed broken line O→P₀→P₁→P₂→P₃→O has total length 46. Find (OP₀ − OP₃)².",
        "hint": "Let r_i=OP_i. The area conditions give r₀r₁=r₁r₂=r₂r₃=24, so the distances alternate a, b, a, b. Then the three outer segments are all equal, with squared length a²+b².",
        "working": "Step 1: Let r_i=OP_i. Each triangle has a right angle at O, so the area condition is (1/2)r_i r_{i+1}=12, that is r₀r₁=r₁r₂=r₂r₃=24. Hence r₂=r₀=a and r₃=r₁=b, with ab=24. Here OP₀=a and OP₃=b.\nStep 2: By the Pythagorean theorem (the law of cosines with cos90°=0), P₀P₁=P₁P₂=P₂P₃=√(a²+b²). Put w=a²+b² and s=√w. The broken line has length a+b+3s=46.\nStep 3: Since (a+b)²=w+2ab=s²+48, we have a+b=√(s²+48), and the equation is √(s²+48)+3s=46. So √(s²+48)=46−3s, which requires s≤46/3. Squaring gives s²+48=2116−276s+9s², i.e. 2s²−69s+517=0, which factors as (s−11)(2s−47)=0. The root s=47/2 exceeds 46/3 and is rejected, so s=11.\nStep 4: Then w=121 and (a+b)²=169, so a+b=13. The numbers a, b are the roots of t²−13t+24=0, whose discriminant 169−96=73 is positive, so positive real a, b exist (consistent with w≥2ab=48).\nStep 5: (OP₀−OP₃)²=(a−b)²=(a+b)²−4ab=169−96=73. Check: a+b+3s=13+33=46 and each area is (1/2)·24=12. The answer is 73."
      },
      "zh-Hans": {
        "prompt": "在平面上,点 O 与点 P₀, P₁, P₂, P₃ 满足:对 i=1,2,3,点 P_i 位于射线 OP_{i−1} 绕 O 逆时针旋转90°所得的射线上(距离 OP_i 不一定相等)。三角形 OP₀P₁、OP₁P₂、OP₂P₃ 的面积都是12,折线 O→P₀→P₁→P₂→P₃→O 的总长为46。求 (OP₀ − OP₃)² 的值。",
        "hint": "设 r_i=OP_i。由面积条件得 r₀r₁=r₁r₂=r₂r₃=24,所以各距离依次交替为 a, b, a, b。此时外侧三条线段长度都相等,长度的平方为 a²+b²。",
        "working": "第1步:设 r_i=OP_i。每个三角形在 O 处是直角,故面积条件为 (1/2)r_i r_{i+1}=12,即 r₀r₁=r₁r₂=r₂r₃=24。因此 r₂=r₀=a,r₃=r₁=b 交替出现,且 ab=24。此时 OP₀=a,OP₃=b。\n第2步:由勾股定理(余弦定理中 cos90°=0)得 P₀P₁=P₁P₂=P₂P₃=√(a²+b²)。令 w=a²+b²,s=√w,则折线长为 a+b+3s=46。\n第3步:因为 (a+b)²=w+2ab=s²+48,所以 a+b=√(s²+48),方程为 √(s²+48)+3s=46。于是 √(s²+48)=46−3s,这要求 s≤46/3。两边平方得 s²+48=2116−276s+9s²,即 2s²−69s+517=0,分解为 (s−11)(2s−47)=0。根 s=47/2 大于 46/3,舍去,所以 s=11。\n第4步:于是 w=121,(a+b)²=169,a+b=13。a、b 是 t²−13t+24=0 的两根,判别式 169−96=73>0,所以确实存在正实数 a、b(也满足 w≥2ab=48)。\n第5步:(OP₀−OP₃)²=(a−b)²=(a+b)²−4ab=169−96=73。检验:a+b+3s=13+33=46,每个面积为 (1/2)·24=12。答案为73。"
      }
    }
  },
  {
    "number": 13,
    "tags": [
      "recursion",
      "substitution",
      "chinese-remainder-theorem",
      "modular-exponentiation"
    ],
    "answer": "822",
    "version": {
      "ko": {
        "prompt": "x₁=5이고, k≥1에 대해 x_{k+1}=(x_k²+9)/(2x_k)로 정의되는 수열이 있다. x₂₀₂₆은 서로소인 양의 정수 m, n에 의해 m/n으로 나타낼 수 있다. m+n을 1000으로 나눈 나머지를 구하시오.",
        "hint": "y_k=(x_k−3)/(x_k+3)으로 치환하면 점화식이 y_{k+1}=y_k²으로 단순해진다. 닫힌 형태를 구한 뒤 약분 여부(공약수)를 확인하고, 마지막에는 8과 125로 나누어 중국인의 나머지 정리를 쓰라.",
        "working": "1단계: x₁=5>0이고 점화식은 양수를 양수로 보내므로 모든 x_k>0이다. y_k=(x_k−3)/(x_k+3)이라 하면 y_{k+1}=(x_k²+9−6x_k)/(x_k²+9+6x_k)=((x_k−3)/(x_k+3))²=y_k²이다. y₁=2/8=1/4이므로 M=2^{k−1}에 대해 y_k=4^{−M}이다.\n2단계: x_k=3(1+y_k)/(1−y_k)=3(4^M+1)/(4^M−1)이다(k=2: M=2에서 3·17/15=17/5로 직접 계산과 일치). 4^M−1은 3의 배수이므로 x_k=(4^M+1)/((4^M−1)/3)이다.\n3단계: 기약성. 분자 4^M+1은 홀수이고 gcd(4^M+1, 4^M−1)=gcd(4^M+1, 2)=1이므로 분자와 4^M−1, 따라서 (4^M−1)/3도 서로소이다. 그러므로 m=4^M+1, n=(4^M−1)/3이고 m+n=(4^{M+1}+2)/3이다(k=2에서 22=(64+2)/3으로 확인).\n4단계: k=2026이면 M=2^{2025}, T=4^{M+1}=2^E, E=2^{2026}+2이다. mod 8에서 E≥3이므로 T≡0이다. mod 125에서는 2^{100}≡1이므로 E mod 100이 필요하다. 2^{2026}은 4의 배수이고 mod 25에서 2^{20}≡1이므로 2^{2026}≡2^6=64≡14이다. 이를 만족하는 mod 100 값은 64이므로 E≡66(mod 100)이다. 2^7=128≡3(mod 125)이므로 2^{66}=(2^7)^9·2³≡3⁹·8=19683·8≡58·8=464≡89(mod 125)이다.\n5단계: 중국인의 나머지 정리: T≡0(mod 8), T≡89(mod 125)를 만족하는 mod 1000의 값은 464이다(464=375+89, 464=8·58). 그러므로 3(m+n)=T+2≡466(mod 1000)이다.\n6단계: 3·667=2001≡1(mod 1000)이므로 m+n≡667·466=310822≡822(mod 1000)이다. 검산: 3·822=2466≡466. 답은 822."
      },
      "en": {
        "prompt": "Let x₁=5 and x_{k+1}=(x_k²+9)/(2x_k) for k≥1. The number x₂₀₂₆ can be written as m/n, where m and n are relatively prime positive integers. Find the remainder when m+n is divided by 1000.",
        "hint": "Substitute y_k=(x_k−3)/(x_k+3); the recurrence becomes y_{k+1}=y_k². Get a closed form, check whether the fraction is already reduced, and finish by working modulo 8 and modulo 125 with the Chinese remainder theorem.",
        "working": "Step 1: Since x₁=5>0 and the recurrence maps positive numbers to positive numbers, every x_k>0. Let y_k=(x_k−3)/(x_k+3). Then y_{k+1}=(x_k²+9−6x_k)/(x_k²+9+6x_k)=((x_k−3)/(x_k+3))²=y_k². With y₁=2/8=1/4 we get y_k=4^{−M}, where M=2^{k−1}.\nStep 2: Solving for x_k gives x_k=3(1+y_k)/(1−y_k)=3(4^M+1)/(4^M−1). (Check k=2, M=2: 3·17/15=17/5, matching direct computation.) Since 4^M−1 is divisible by 3, x_k=(4^M+1)/((4^M−1)/3).\nStep 3: Reducedness. The numerator 4^M+1 is odd and gcd(4^M+1, 4^M−1)=gcd(4^M+1, 2)=1, so the numerator is coprime to 4^M−1 and hence to (4^M−1)/3. Thus m=4^M+1, n=(4^M−1)/3, and m+n=(4^{M+1}+2)/3. (For k=2 this gives 22=(64+2)/3.)\nStep 4: For k=2026, M=2^{2025} and T=4^{M+1}=2^E with E=2^{2026}+2. Modulo 8, E≥3 gives T≡0. Modulo 125, 2^{100}≡1, so we need E mod 100. The number 2^{2026} is divisible by 4, and modulo 25 we have 2^{20}≡1, so 2^{2026}≡2^6=64≡14. The residue mod 100 with these properties is 64, so E≡66 (mod 100). Since 2^7=128≡3 (mod 125), 2^{66}=(2^7)^9·2³≡3⁹·8=19683·8≡58·8=464≡89 (mod 125).\nStep 5: By the Chinese remainder theorem, T≡0 (mod 8) and T≡89 (mod 125) give T≡464 (mod 1000) (464=375+89 and 464=8·58). Hence 3(m+n)=T+2≡466 (mod 1000).\nStep 6: Since 3·667=2001≡1 (mod 1000), m+n≡667·466=310822≡822 (mod 1000). Check: 3·822=2466≡466. The answer is 822."
      },
      "zh-Hans": {
        "prompt": "设 x₁=5,且对 k≥1 有 x_{k+1}=(x_k²+9)/(2x_k)。数 x₂₀₂₆ 可以写成 m/n,其中 m、n 是互质的正整数。求 m+n 除以1000的余数。",
        "hint": "令 y_k=(x_k−3)/(x_k+3),递推式化为 y_{k+1}=y_k²。求出通项后检验分数是否已经约分,最后分别模8和模125,用中国剩余定理合并。",
        "working": "第1步:因为 x₁=5>0 且递推把正数映为正数,所以所有 x_k>0。令 y_k=(x_k−3)/(x_k+3),则 y_{k+1}=(x_k²+9−6x_k)/(x_k²+9+6x_k)=((x_k−3)/(x_k+3))²=y_k²。又 y₁=2/8=1/4,故 y_k=4^{−M},其中 M=2^{k−1}。\n第2步:解出 x_k=3(1+y_k)/(1−y_k)=3(4^M+1)/(4^M−1)。(检验 k=2,M=2:3·17/15=17/5,与直接计算一致。)因为 4^M−1 是3的倍数,所以 x_k=(4^M+1)/((4^M−1)/3)。\n第3步:既约性。分子 4^M+1 为奇数,且 gcd(4^M+1, 4^M−1)=gcd(4^M+1, 2)=1,所以分子与 4^M−1 互质,从而与 (4^M−1)/3 也互质。因此 m=4^M+1,n=(4^M−1)/3,m+n=(4^{M+1}+2)/3。(k=2 时 22=(64+2)/3。)\n第4步:k=2026 时 M=2^{2025},T=4^{M+1}=2^E,E=2^{2026}+2。模8:E≥3,所以 T≡0。模125:2^{100}≡1,故需要 E 模100。2^{2026} 是4的倍数,模25有 2^{20}≡1,所以 2^{2026}≡2^6=64≡14;满足这两个条件的模100余数是64,于是 E≡66(mod 100)。由 2^7=128≡3(mod 125),得 2^{66}=(2^7)^9·2³≡3⁹·8=19683·8≡58·8=464≡89(mod 125)。\n第5步:由中国剩余定理,T≡0(mod 8)、T≡89(mod 125)给出 T≡464(mod 1000)(464=375+89,464=8·58)。因此 3(m+n)=T+2≡466(mod 1000)。\n第6步:因为 3·667=2001≡1(mod 1000),所以 m+n≡667·466=310822≡822(mod 1000)。检验:3·822=2466≡466。答案为822。"
      }
    }
  },
  {
    "number": 14,
    "tags": [
      "equilateral-triangle",
      "trigonometric-identity",
      "area-decomposition"
    ],
    "answer": "767",
    "version": {
      "ko": {
        "prompt": "직사각형 ABCD에서 AB=15, BC=17이다. 점 E는 변 BC 위에, 점 F는 변 CD 위에 있고, 삼각형 AEF는 정삼각형이다. 삼각형 CEF의 넓이는 양의 정수 p, q에 의해 p−q√3으로 나타낼 수 있다. p+q를 구하시오.",
        "hint": "α=∠BAE, β=∠DAF라 하면 α+β=30°이고 AB=t cosα, AD=t cosβ (t는 정삼각형의 한 변)이다. 이 두 식에서 t²를 구한 뒤, 직사각형을 네 삼각형으로 나누어 [ABE]+[ADF]와 [CEF]의 관계를 삼각함수로 찾으라.",
        "working": "1단계: t=AE=AF=EF, α=∠BAE, β=∠DAF라 하자. ∠BAD=90°이고 ∠EAF=60°이며 E는 BC 위, F는 CD 위이므로 반직선 AB, AE, AF, AD의 순서가 되어 α+β=30°이다. 직각삼각형 ABE, ADF에서 15=AB=t cosα, 17=AD=t cosβ이다. 또 BE=t sinα, DF=t sinβ이다.\n2단계: a=15, b=17이라 하자. cos²α+cos²β=1+cos(α+β)cos(α−β)=1+(√3/2)c (c=cos(α−β))이고, √3 cosα cosβ=(√3/2)(cos(α+β)+c)=3/4+(√3/2)c이다. 따라서 a²+b²−√3ab=t²(cos²α+cos²β−√3cosα cosβ)=t²/4이고, t²=4(a²+b²−√3ab)=4(514−255√3)이다.\n3단계: [AEF]=(√3/4)t²=√3(514−255√3)=514√3−765이다.\n4단계: [ABE]=(1/2)·AB·BE=(1/2)t² sinα cosα=(1/4)t² sin2α, 마찬가지로 [ADF]=(1/4)t² sin2β이다. 합은 (1/4)t²(sin2α+sin2β)=(1/2)t² sin(α+β)cos(α−β)=(1/4)t² cos(α−β)이다. 한편 CE=BC−BE=t(cosβ−sinα)=t cos(30°+α), CF=CD−DF=t(cosα−sinβ)=t sin(30°+α) (β=30°−α 이용)이므로 [CEF]=(1/2)CE·CF=(1/4)t² sin(60°+2α)=(1/4)t² cos(2α−30°)=(1/4)t² cos(α−β)이다. 즉 [ABE]+[ADF]=[CEF]이다.\n5단계: 직사각형의 넓이는 [ABE]+[ADF]+[AEF]+[CEF]=[AEF]+2[CEF]=15·17=255이다. 따라서 [CEF]=(255−(514√3−765))/2=510−257√3이다. p=510, q=257, p+q=767.\n6단계: 검산. 수치로 t≈17.009, α≈28.1°, β≈1.9°(합 30°), BE≈8.0<17, DF≈0.55<15이므로 E, F는 실제로 변 위에 있다. [CEF]≈510−445.14=64.86>0이고 직접 (1/2)(15−0.55)(17−8.0)≈64.9로 일치한다. 답은 767."
      },
      "en": {
        "prompt": "Rectangle ABCD has AB=15 and BC=17. Point E lies on side BC and point F lies on side CD so that triangle AEF is equilateral. The area of triangle CEF can be written as p−q√3 for positive integers p and q. Find p+q.",
        "hint": "Let α=∠BAE and β=∠DAF. Then α+β=30°, AB=t cosα and AD=t cosβ, where t is the side of the equilateral triangle. Use these to find t², then split the rectangle into four triangles and relate [ABE]+[ADF] to [CEF] by trigonometry.",
        "working": "Step 1: Let t=AE=AF=EF, α=∠BAE, β=∠DAF. Since ∠BAD=90° and ∠EAF=60°, and E is on BC and F on CD (so rays AB, AE, AF, AD occur in this order), α+β=30°. In right triangles ABE and ADF, 15=AB=t cosα and 17=AD=t cosβ; also BE=t sinα and DF=t sinβ.\nStep 2: Put a=15, b=17. Then cos²α+cos²β=1+cos(α+β)cos(α−β)=1+(√3/2)c with c=cos(α−β), and √3 cosα cosβ=(√3/2)(cos(α+β)+c)=3/4+(√3/2)c. So a²+b²−√3ab=t²(cos²α+cos²β−√3cosα cosβ)=t²/4, giving t²=4(a²+b²−√3ab)=4(514−255√3).\nStep 3: [AEF]=(√3/4)t²=√3(514−255√3)=514√3−765.\nStep 4: [ABE]=(1/2)·AB·BE=(1/2)t² sinα cosα=(1/4)t² sin2α, and similarly [ADF]=(1/4)t² sin2β. Their sum is (1/4)t²(sin2α+sin2β)=(1/2)t² sin(α+β)cos(α−β)=(1/4)t² cos(α−β). On the other hand, using β=30°−α, CE=BC−BE=t(cosβ−sinα)=t cos(30°+α) and CF=CD−DF=t(cosα−sinβ)=t sin(30°+α), so [CEF]=(1/2)CE·CF=(1/4)t² sin(60°+2α)=(1/4)t² cos(2α−30°)=(1/4)t² cos(α−β). Hence [ABE]+[ADF]=[CEF].\nStep 5: The rectangle decomposes into four triangles: 15·17=255=[ABE]+[ADF]+[AEF]+[CEF]=[AEF]+2[CEF]. So [CEF]=(255−(514√3−765))/2=510−257√3. Thus p=510, q=257, and p+q=767.\nStep 6: Check. Numerically t≈17.009, α≈28.1°, β≈1.9° (sum 30°), BE≈8.0<17 and DF≈0.55<15, so E and F do lie on the sides. Then [CEF]≈510−445.14=64.86>0, and directly (1/2)(15−0.55)(17−8.0)≈64.9, which agrees. The answer is 767."
      },
      "zh-Hans": {
        "prompt": "矩形 ABCD 中 AB=15,BC=17。点 E 在边 BC 上,点 F 在边 CD 上,使得三角形 AEF 是等边三角形。三角形 CEF 的面积可以写成 p−q√3,其中 p、q 为正整数。求 p+q。",
        "hint": "设 α=∠BAE,β=∠DAF,则 α+β=30°,AB=t cosα,AD=t cosβ(t 为等边三角形的边长)。由此求出 t²,再把矩形分成四个三角形,用三角函数找出 [ABE]+[ADF] 与 [CEF] 的关系。",
        "working": "第1步:设 t=AE=AF=EF,α=∠BAE,β=∠DAF。因为 ∠BAD=90°,∠EAF=60°,且 E 在 BC 上、F 在 CD 上(射线 AB、AE、AF、AD 依次排列),所以 α+β=30°。在直角三角形 ABE、ADF 中,15=AB=t cosα,17=AD=t cosβ;并且 BE=t sinα,DF=t sinβ。\n第2步:记 a=15,b=17。则 cos²α+cos²β=1+cos(α+β)cos(α−β)=1+(√3/2)c(c=cos(α−β)),而 √3 cosα cosβ=(√3/2)(cos(α+β)+c)=3/4+(√3/2)c。所以 a²+b²−√3ab=t²(cos²α+cos²β−√3cosα cosβ)=t²/4,得 t²=4(a²+b²−√3ab)=4(514−255√3)。\n第3步:[AEF]=(√3/4)t²=√3(514−255√3)=514√3−765。\n第4步:[ABE]=(1/2)·AB·BE=(1/2)t² sinα cosα=(1/4)t² sin2α,同理 [ADF]=(1/4)t² sin2β。两者之和为 (1/4)t²(sin2α+sin2β)=(1/2)t² sin(α+β)cos(α−β)=(1/4)t² cos(α−β)。另一方面,利用 β=30°−α,CE=BC−BE=t(cosβ−sinα)=t cos(30°+α),CF=CD−DF=t(cosα−sinβ)=t sin(30°+α),所以 [CEF]=(1/2)CE·CF=(1/4)t² sin(60°+2α)=(1/4)t² cos(2α−30°)=(1/4)t² cos(α−β)。因此 [ABE]+[ADF]=[CEF]。\n第5步:矩形分成四个三角形:15·17=255=[ABE]+[ADF]+[AEF]+[CEF]=[AEF]+2[CEF]。故 [CEF]=(255−(514√3−765))/2=510−257√3。于是 p=510,q=257,p+q=767。\n第6步:检验。数值上 t≈17.009,α≈28.1°,β≈1.9°(和为30°),BE≈8.0<17,DF≈0.55<15,所以 E、F 确实在边上。[CEF]≈510−445.14=64.86>0,直接计算 (1/2)(15−0.55)(17−8.0)≈64.9,二者一致。答案为767。"
      }
    }
  },
  {
    "number": 15,
    "tags": [
      "polynomial",
      "factoring",
      "optimization"
    ],
    "answer": "651",
    "version": {
      "ko": {
        "prompt": "실수 k에 대해 f_k(x)=(x−5)(x−11)(x−17)(x−k)라 하자. 함수 f_k가 서로 다른 정확히 두 실수 x에서 최솟값을 갖도록 하는 실수 k 전체의 집합을 S라 할 때, S의 모든 원소의 제곱의 합을 구하시오.",
        "hint": "사차 다항식이 두 서로 다른 점에서 최솟값 m을 가지면 f−m은 이차식의 완전제곱이다. 그러면 f는 어떤 직선 x=s에 대해 대칭이므로 네 근을 합이 같은 두 쌍으로 묶을 수 있다.",
        "working": "1단계: f_k는 최고차항 계수가 1인 사차식이므로 최솟값 m이 존재한다. f_k−m≥0이고 서로 다른 두 점 p, q에서 0이 되므로 각각 짝수 중복도의 근이어야 하고, 차수가 4이므로 f_k(x)−m=((x−p)(x−q))²이다. 반대로 이런 꼴이면 최솟값을 p, q에서 갖는다.\n2단계: (x−p)(x−q)=(x−s)²−w (s=(p+q)/2)로 쓰면 f_k(s+t)=m+(t²−w)²은 t²의 다항식, 즉 t의 짝함수이다. 따라서 네 근(중복 포함)의 집합은 s에 대해 대칭이고, 근을 합이 모두 2s인 두 쌍으로 묶을 수 있다. k를 5, 11, 17 중 하나와 짝지으면 된다.\n3단계: 경우 나누기. k+5=11+17=28이면 k=23. k+11=5+17=22이면 k=11. k+17=5+11=16이면 k=−1. 따라서 필요조건으로 k∈{23, 11, −1}이다.\n4단계: 충분성. 각 경우 f_k(s+t)=(t²−A)(t²−B)이고 근이 s±√A, s±√B (A, B≥0, 둘 다 0은 아님)이다. T=t²≥0로 놓으면 (T−(A+B)/2)²−((A−B)/2)²이므로 최솟값은 T=(A+B)/2>0에서 얻어지고, 이는 t=±√((A+B)/2)의 정확히 두 점이다. k=23: 근 5,11,17,23, s=14, (A,B)=(81,9), 최솟값 −1296. k=11: 근 5,11,11,17, s=11, (A,B)=(36,0), T=18에서 최솟값 −324(x=11이 이중근이어도 두 점). k=−1: 근 −1,5,11,17, s=8, (A,B)=(81,9), 최솟값 −1296.\n5단계: S={23, 11, −1}이므로 제곱의 합은 529+121+1=651이다. 답은 651."
      },
      "en": {
        "prompt": "For real k, let f_k(x)=(x−5)(x−11)(x−17)(x−k). Let S be the set of real numbers k for which f_k attains its minimum value at exactly two distinct real numbers x. Find the sum of the squares of the elements of S.",
        "hint": "If a quartic attains its minimum m at two distinct points, then f−m is the square of a quadratic. That makes f symmetric about a vertical line x=s, so its four roots split into two pairs with the same sum.",
        "working": "Step 1: f_k is a monic quartic, so it has a minimum value m. Since f_k−m≥0 vanishes at two distinct points p, q, each is a root of even multiplicity, and the degree is 4, so f_k(x)−m=((x−p)(x−q))². Conversely, any such form has its minimum at p and q.\nStep 2: Write (x−p)(x−q)=(x−s)²−w with s=(p+q)/2. Then f_k(s+t)=m+(t²−w)² is a polynomial in t², i.e. an even function of t. Hence the multiset of the four roots is symmetric about s, and the roots can be grouped into two pairs each with sum 2s. So k must be paired with one of 5, 11, 17.\nStep 3: Casework. k+5=11+17=28 gives k=23. k+11=5+17=22 gives k=11. k+17=5+11=16 gives k=−1. So k∈{23, 11, −1} is necessary.\nStep 4: Sufficiency. In each case f_k(s+t)=(t²−A)(t²−B) with roots s±√A, s±√B (A, B≥0, not both 0). With T=t²≥0 this equals (T−(A+B)/2)²−((A−B)/2)², so the minimum occurs at T=(A+B)/2>0, which is exactly two points t=±√((A+B)/2). For k=23: roots 5,11,17,23, s=14, (A,B)=(81,9), minimum −1296. For k=11: roots 5,11,11,17, s=11, (A,B)=(36,0), minimum −324 at T=18 (still two points even though 11 is a double root). For k=−1: roots −1,5,11,17, s=8, (A,B)=(81,9), minimum −1296.\nStep 5: S={23, 11, −1}, so the sum of squares is 529+121+1=651. The answer is 651."
      },
      "zh-Hans": {
        "prompt": "对实数 k,令 f_k(x)=(x−5)(x−11)(x−17)(x−k)。设 S 是使得 f_k 恰好在两个不同的实数 x 处取得最小值的所有实数 k 组成的集合。求 S 中所有元素的平方和。",
        "hint": "若四次多项式在两个不同的点取得最小值 m,则 f−m 是某个二次式的平方。于是 f 关于某条直线 x=s 对称,四个根可以分成和相等的两对。",
        "working": "第1步:f_k 是首项系数为1的四次多项式,因此存在最小值 m。f_k−m≥0 且在两个不同的点 p、q 处为0,所以它们都是偶数重根,而次数为4,故 f_k(x)−m=((x−p)(x−q))²。反过来,具有这种形式的多项式恰在 p、q 处取最小值。\n第2步:写 (x−p)(x−q)=(x−s)²−w(s=(p+q)/2),则 f_k(s+t)=m+(t²−w)² 是 t² 的多项式,即关于 t 的偶函数。所以四个根(计重数)构成的多重集关于 s 对称,可以分成两对,每对之和都是 2s。于是 k 必须与 5、11、17 之一配对。\n第3步:分类讨论。k+5=11+17=28 得 k=23;k+11=5+17=22 得 k=11;k+17=5+11=16 得 k=−1。所以必要条件是 k∈{23, 11, −1}。\n第4步:充分性。每种情形下 f_k(s+t)=(t²−A)(t²−B),根为 s±√A、s±√B(A、B≥0 且不全为0)。令 T=t²≥0,则它等于 (T−(A+B)/2)²−((A−B)/2)²,最小值在 T=(A+B)/2>0 处取得,恰好对应 t=±√((A+B)/2) 两个点。k=23:根 5,11,17,23,s=14,(A,B)=(81,9),最小值 −1296。k=11:根 5,11,11,17,s=11,(A,B)=(36,0),在 T=18 处最小值 −324(虽然11是二重根,仍恰有两个最小点)。k=−1:根 −1,5,11,17,s=8,(A,B)=(81,9),最小值 −1296。\n第5步:S={23, 11, −1},平方和为 529+121+1=651。答案为651。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2025 && String(form || '').toUpperCase() === 'II') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof globalThis === 'undefined' ? this : globalThis);
