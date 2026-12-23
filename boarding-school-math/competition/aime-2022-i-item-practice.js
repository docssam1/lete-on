// GFIELD-authored item-specific analogous practice linked to 2022 AIME I questions.
// Three locale versions preserve the official solution method unless a better rigorous route is justified.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "361",
    "tags": [
      "polynomial",
      "linear-equation"
    ],
    "version": {
      "ko": {
        "prompt": "다항식 P(x) = x³ + ax² + bx + c 에서 a, b, c는 실수이고 P(1) = 16, P(2) = 37, P(3) = 76 이다. P(6)의 값을 구하시오.",
        "hint": "x = 1, 2, 3을 대입하면 a, b, c에 대한 연립일차방정식 세 개가 나옵니다. 이웃한 두 식을 빼서 c를 먼저 없애 보세요.",
        "working": "P(1)=1+a+b+c=16 이므로 a+b+c=15 ... (1). P(2)=8+4a+2b+c=37 이므로 4a+2b+c=29 ... (2). P(3)=27+9a+3b+c=76 이므로 9a+3b+c=49 ... (3). (2)−(1): 3a+b=14. (3)−(2): 5a+b=20. 두 식을 빼면 2a=6, a=3, b=14−9=5, c=15−3−5=7. 따라서 P(x)=x³+3x²+5x+7. 검산: P(1)=16, P(2)=8+12+10+7=37, P(3)=27+27+15+7=76. P(6)=216+108+30+7=361. 답은 361."
      },
      "en": {
        "prompt": "Let P(x) = x³ + ax² + bx + c, where a, b, c are real numbers, and suppose P(1) = 16, P(2) = 37, and P(3) = 76. Find P(6).",
        "hint": "Substituting x = 1, 2, 3 gives three linear equations in a, b, c. Subtract consecutive equations to eliminate c first.",
        "working": "P(1)=1+a+b+c=16, so a+b+c=15 (1). P(2)=8+4a+2b+c=37, so 4a+2b+c=29 (2). P(3)=27+9a+3b+c=76, so 9a+3b+c=49 (3). (2)−(1): 3a+b=14. (3)−(2): 5a+b=20. Subtracting gives 2a=6, so a=3, b=14−9=5, c=15−3−5=7. Thus P(x)=x³+3x²+5x+7. Check: P(1)=16, P(2)=8+12+10+7=37, P(3)=27+27+15+7=76. P(6)=216+108+30+7=361. The answer is 361."
      },
      "zh-Hans": {
        "prompt": "设多项式 P(x) = x³ + ax² + bx + c，其中 a, b, c 为实数，且 P(1) = 16，P(2) = 37，P(3) = 76。求 P(6) 的值。",
        "hint": "分别代入 x = 1, 2, 3，得到关于 a, b, c 的三个一次方程。先把相邻两个方程相减，消去 c。",
        "working": "P(1)=1+a+b+c=16，所以 a+b+c=15 (1)。P(2)=8+4a+2b+c=37，所以 4a+2b+c=29 (2)。P(3)=27+9a+3b+c=76，所以 9a+3b+c=49 (3)。(2)−(1)：3a+b=14。(3)−(2)：5a+b=20。两式相减得 2a=6，所以 a=3，b=14−9=5，c=15−3−5=7。于是 P(x)=x³+3x²+5x+7。检验：P(1)=16，P(2)=8+12+10+7=37，P(3)=27+27+15+7=76。P(6)=216+108+30+7=361。答案是 361。"
      }
    }
  },
  {
    "number": 2,
    "answer": "324",
    "tags": [
      "number-base",
      "digits",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "양의 정수 n에 대하여 f(n)을 n의 5진법 표현의 각 자리 숫자를 그대로 10진법 숫자로 읽은 수라고 하자. 예를 들어 8 = 13₍₅₎ 이므로 f(8) = 13 이다. 1 ≤ n ≤ 3124 인 정수 n 중에서 f(n)이 11의 배수인 n의 개수를 구하시오.",
        "hint": "10 ≡ −1 (mod 11) 이므로 f(n)을 11로 나눈 나머지는 자리 숫자의 교대합으로 정해집니다. 3124 = 44444₍₅₎ 이므로 앞에 0을 허용한 다섯 자리 숫자열로 세어 보세요.",
        "working": "3124 = 44444₍₅₎ 이므로 0 ≤ n ≤ 3124 인 n은 다섯 자리 5진수 (e d c b a) (각 자리 0~4, 앞자리 0 허용)와 일대일로 대응하고, 앞의 0을 붙여도 f(n)의 값은 변하지 않는다. 10 ≡ −1 (mod 11) 이므로 f(n) ≡ a − b + c − d + e (mod 11). X = a + c + e (0~12), Y = b + d (0~8)라 하면 X − Y 는 −8부터 12까지이므로 11의 배수가 되려면 X − Y = 0 또는 11 이다. 세 자리 합 X의 경우의 수는 s=0,1,…,12 에서 1,3,6,10,15,18,19,18,15,10,6,3,1 (합 125). 두 자리 합 Y의 경우의 수는 s=0,…,8 에서 1,2,3,4,5,4,3,2,1 (합 25). X = Y 인 경우: 1·1+3·2+6·3+10·4+15·5+18·4+19·3+18·2+15·1 = 1+6+18+40+75+72+57+36+15 = 320. X − Y = 11 인 경우: (X,Y)=(11,0) 은 3·1=3, (12,1) 은 1·2=2, 합 5. 따라서 0 ≤ n ≤ 3124 에서 325개이고, n=0 (모든 자리 0)을 제외하면 324개. 답은 324."
      },
      "en": {
        "prompt": "For a positive integer n, let f(n) be the integer whose decimal digits are exactly the base-5 digits of n. For example, 8 = 13 in base 5, so f(8) = 13. Find the number of integers n with 1 ≤ n ≤ 3124 such that f(n) is divisible by 11.",
        "hint": "Since 10 ≡ −1 (mod 11), the remainder of f(n) mod 11 is determined by the alternating sum of its digits. Note that 3124 = 44444 in base 5, so count five-digit strings, allowing leading zeros.",
        "working": "Since 3124 = 44444 in base 5, the integers 0 ≤ n ≤ 3124 correspond one-to-one with five-digit base-5 strings (e d c b a), each digit 0–4, leading zeros allowed; adding leading zeros does not change the value of f(n). Because 10 ≡ −1 (mod 11), f(n) ≡ a − b + c − d + e (mod 11). Let X = a + c + e (0 to 12) and Y = b + d (0 to 8). Then X − Y ranges from −8 to 12, so it is divisible by 11 only when X − Y = 0 or 11. The number of ways to get X (three digits) for s = 0,…,12 is 1,3,6,10,15,18,19,18,15,10,6,3,1 (total 125). The number of ways to get Y (two digits) for s = 0,…,8 is 1,2,3,4,5,4,3,2,1 (total 25). Case X = Y: 1·1+3·2+6·3+10·4+15·5+18·4+19·3+18·2+15·1 = 1+6+18+40+75+72+57+36+15 = 320. Case X − Y = 11: (X,Y)=(11,0) gives 3·1=3 and (12,1) gives 1·2=2, total 5. So there are 325 values with 0 ≤ n ≤ 3124; removing n = 0 (all digits zero) leaves 324. The answer is 324."
      },
      "zh-Hans": {
        "prompt": "对正整数 n，令 f(n) 为把 n 的五进制表示的各位数字原样当作十进制数字所读出的整数。例如 8 在五进制中是 13，所以 f(8) = 13。求满足 1 ≤ n ≤ 3124 且 f(n) 能被 11 整除的整数 n 的个数。",
        "hint": "因为 10 ≡ −1 (mod 11)，f(n) 除以 11 的余数由各位数字的交替和决定。注意 3124 在五进制中是 44444，可按允许前导零的五位数字串来计数。",
        "working": "因为 3124 = 44444（五进制），所以 0 ≤ n ≤ 3124 的整数与五位五进制数字串 (e d c b a)（每位 0~4，允许前导零）一一对应，补前导零不改变 f(n) 的值。由于 10 ≡ −1 (mod 11)，f(n) ≡ a − b + c − d + e (mod 11)。设 X = a + c + e（0 到 12），Y = b + d（0 到 8），则 X − Y 的取值范围是 −8 到 12，要被 11 整除只能 X − Y = 0 或 11。三个数字之和 X = s（s = 0,…,12）的方法数依次为 1,3,6,10,15,18,19,18,15,10,6,3,1（共 125）。两个数字之和 Y = s（s = 0,…,8）的方法数依次为 1,2,3,4,5,4,3,2,1（共 25）。X = Y 时：1·1+3·2+6·3+10·4+15·5+18·4+19·3+18·2+15·1 = 1+6+18+40+75+72+57+36+15 = 320。X − Y = 11 时：(X,Y)=(11,0) 有 3·1=3 种，(12,1) 有 1·2=2 种，共 5 种。所以 0 ≤ n ≤ 3124 中共有 325 个，去掉 n = 0（各位全为 0）后剩 324 个。答案是 324。"
      }
    }
  },
  {
    "number": 3,
    "answer": "128",
    "tags": [
      "angle-bisector",
      "trapezoid",
      "isosceles-triangle"
    ],
    "version": {
      "ko": {
        "prompt": "사다리꼴 ABCD에서 AB ∥ CD이고 AB = 50, CD = 8, AD = 26, BC = 40 이다. ∠ADC의 이등분선이 변 AB와 만나는 점을 E, ∠BCD의 이등분선이 변 AB와 만나는 점을 F라 하고, 두 이등분선 DE와 CF가 만나는 점을 P라 하자. 삼각형 PEF의 넓이를 구하시오.",
        "hint": "AB ∥ CD 이므로 엇각이 같아 삼각형 ADE와 BCF는 이등변삼각형이 됩니다. 이로부터 AE와 BF를 구하고, 사다리꼴의 높이는 변 AD, BC, AB−CD 로 이루어진 삼각형에서 구하세요. EF ∥ CD 이므로 닮음을 이용합니다.",
        "working": "AB ∥ CD 이므로 ∠AED = ∠EDC = ∠ADE (엇각, 이등분선). 따라서 AE = AD = 26. 같은 방법으로 BF = BC = 40, 그러므로 AF = 50 − 40 = 10, E는 A에서 26만큼 떨어진 점이고 EF = 26 − 10 = 16. 높이 h: D, C에서 AB에 내린 수선의 발이 A, B로부터 각각 p, q만큼 떨어져 있다고 하면 p + q = AB − CD = 42, p² + h² = 26² = 676, q² + h² = 40² = 1600. 두 식을 빼면 q² − p² = 924, (q − p)(q + p) = 924 이므로 q − p = 22. 따라서 q = 32, p = 10, h² = 676 − 100 = 576, h = 24. EF ∥ CD 이고 EF : CD = 16 : 8 = 2 : 1 이다. P는 두 평행선 사이에 있고 삼각형 PEF ∼ 삼각형 PCD (닮음비 2 : 1) 이므로 P에서 EF까지의 거리 : P에서 CD까지의 거리 = 2 : 1. 둘의 합이 24 이므로 P에서 AB까지의 거리는 16. 넓이 = (1/2)·16·16 = 128. (좌표 A(0,0), B(50,0), D(10,24), C(18,24), E(26,0), F(10,0) 에서 직선 DE: y = 24 − 3(x − 10)/2, 직선 CF: y = 3(x − 10) 의 교점이 y = 16 임을 확인할 수 있다.) 답은 128."
      },
      "en": {
        "prompt": "In trapezoid ABCD, AB ∥ CD with AB = 50, CD = 8, AD = 26, and BC = 40. The bisector of angle ADC meets side AB at E, the bisector of angle BCD meets side AB at F, and the two bisectors DE and CF meet at P. Find the area of triangle PEF.",
        "hint": "Since AB ∥ CD, alternate angles make triangles ADE and BCF isosceles, which gives AE and BF. Find the trapezoid's height from the triangle with sides AD, BC, and AB − CD. Because EF ∥ CD, use similar triangles.",
        "working": "Since AB ∥ CD, ∠AED = ∠EDC = ∠ADE (alternate angles and the bisector), so AE = AD = 26. Likewise BF = BC = 40, so AF = 50 − 40 = 10, E is 26 from A, and EF = 26 − 10 = 16. Height h: let the feet of the perpendiculars from D and C onto AB be p and q from A and B respectively. Then p + q = AB − CD = 42, p² + h² = 26² = 676, q² + h² = 40² = 1600. Subtracting, q² − p² = 924, so (q − p)(q + p) = 924 and q − p = 22. Hence q = 32, p = 10, h² = 676 − 100 = 576, h = 24. Now EF ∥ CD and EF : CD = 16 : 8 = 2 : 1. P lies between the two parallel lines and triangle PEF ∼ triangle PCD with ratio 2 : 1, so the distance from P to EF is twice the distance from P to CD. These distances add to 24, so P is 16 above AB. Area = (1/2)·16·16 = 128. (Check with coordinates A(0,0), B(50,0), D(10,24), C(18,24), E(26,0), F(10,0): line DE is y = 24 − 3(x − 10)/2 and line CF is y = 3(x − 10); they meet at y = 16.) The answer is 128."
      },
      "zh-Hans": {
        "prompt": "在梯形 ABCD 中，AB ∥ CD，AB = 50，CD = 8，AD = 26，BC = 40。∠ADC 的平分线交边 AB 于 E，∠BCD 的平分线交边 AB 于 F，两条平分线 DE 与 CF 相交于 P。求三角形 PEF 的面积。",
        "hint": "由 AB ∥ CD，内错角相等，所以三角形 ADE 与 BCF 都是等腰三角形，由此得到 AE 和 BF。梯形的高可由边长为 AD、BC、AB−CD 的三角形求得。因为 EF ∥ CD，可用相似三角形。",
        "working": "因为 AB ∥ CD，所以 ∠AED = ∠EDC = ∠ADE（内错角及角平分线），故 AE = AD = 26。同理 BF = BC = 40，所以 AF = 50 − 40 = 10，E 距 A 为 26，EF = 26 − 10 = 16。求高 h：设 D、C 在 AB 上的垂足分别距 A、B 为 p、q，则 p + q = AB − CD = 42，p² + h² = 26² = 676，q² + h² = 40² = 1600。两式相减得 q² − p² = 924，即 (q − p)(q + p) = 924，所以 q − p = 22。于是 q = 32，p = 10，h² = 676 − 100 = 576，h = 24。又 EF ∥ CD，且 EF : CD = 16 : 8 = 2 : 1。P 在两条平行线之间，三角形 PEF ∼ 三角形 PCD，相似比 2 : 1，所以 P 到 EF 的距离是 P 到 CD 距离的 2 倍，两距离之和为 24，故 P 到 AB 的距离为 16。面积 = (1/2)·16·16 = 128。（用坐标检验：A(0,0)，B(50,0)，D(10,24)，C(18,24)，E(26,0)，F(10,0)，直线 DE 为 y = 24 − 3(x − 10)/2，直线 CF 为 y = 3(x − 10)，交点的 y 坐标为 16。）答案是 128。"
      }
    }
  },
  {
    "number": 4,
    "answer": "624",
    "tags": [
      "complex-number",
      "de-moivres-theorem",
      "modular-arithmetic"
    ],
    "version": {
      "ko": {
        "prompt": "복소수 z = 1 + i√3, w = 1 − i√3 에 대하여 T = z¹⁰⁰ + w¹⁰⁰ 은 정수이다. T를 1000으로 나눈 나머지를 구하시오. (나머지는 0 이상 999 이하이다.)",
        "hint": "z와 w를 극형식으로 쓰면 크기가 2이고 편각이 ±60° 입니다. 드무아브르 정리로 T를 2의 거듭제곱으로 나타낸 뒤, 1000 = 8 × 125 로 나누어 합동식을 풀어 보세요.",
        "working": "z = 2(cos 60° + i sin 60°), w = 2(cos 60° − i sin 60°). 드무아브르 정리에 의해 z¹⁰⁰ = 2¹⁰⁰(cos 6000° + i sin 6000°), w¹⁰⁰ = 2¹⁰⁰(cos 6000° − i sin 6000°). 따라서 T = 2·2¹⁰⁰·cos 6000°. 6000° = 16·360° + 240° 이므로 cos 6000° = cos 240° = −1/2. 그러므로 T = −2¹⁰⁰. 이제 2¹⁰⁰ mod 1000 을 구한다. 2¹⁰⁰은 8의 배수이므로 mod 8 에서 0. 오일러 정리에 의해 φ(125)=100 이므로 2¹⁰⁰ ≡ 1 (mod 125). x ≡ 0 (mod 8), x ≡ 1 (mod 125) 을 만족하는 0~999 의 수는 x = 376 (376 = 3·125 + 1, 376 = 8·47). 따라서 2¹⁰⁰ ≡ 376 (mod 1000), T ≡ −376 ≡ 624 (mod 1000). 답은 624."
      },
      "en": {
        "prompt": "Let z = 1 + i√3 and w = 1 − i√3. The number T = z¹⁰⁰ + w¹⁰⁰ is an integer. Find the remainder when T is divided by 1000. (The remainder is between 0 and 999.)",
        "hint": "Write z and w in polar form: both have modulus 2 and arguments ±60°. Use De Moivre's theorem to express T as a power of 2, then work modulo 8 and modulo 125 since 1000 = 8 × 125.",
        "working": "z = 2(cos 60° + i sin 60°) and w = 2(cos 60° − i sin 60°). By De Moivre's theorem, z¹⁰⁰ = 2¹⁰⁰(cos 6000° + i sin 6000°) and w¹⁰⁰ = 2¹⁰⁰(cos 6000° − i sin 6000°). So T = 2·2¹⁰⁰·cos 6000°. Since 6000° = 16·360° + 240°, cos 6000° = cos 240° = −1/2. Therefore T = −2¹⁰⁰. Now find 2¹⁰⁰ mod 1000. 2¹⁰⁰ is divisible by 8, so it is 0 mod 8. By Euler's theorem with φ(125) = 100, 2¹⁰⁰ ≡ 1 (mod 125). The number x in 0–999 with x ≡ 0 (mod 8) and x ≡ 1 (mod 125) is x = 376 (376 = 3·125 + 1 and 376 = 8·47). So 2¹⁰⁰ ≡ 376 (mod 1000) and T ≡ −376 ≡ 624 (mod 1000). The answer is 624."
      },
      "zh-Hans": {
        "prompt": "设复数 z = 1 + i√3，w = 1 − i√3。数 T = z¹⁰⁰ + w¹⁰⁰ 是一个整数。求 T 除以 1000 的余数。（余数在 0 到 999 之间。）",
        "hint": "把 z 和 w 写成极坐标形式：模都是 2，辐角为 ±60°。用棣莫弗定理把 T 表示成 2 的幂，再因 1000 = 8 × 125，分别模 8 与模 125 来求。",
        "working": "z = 2(cos 60° + i sin 60°)，w = 2(cos 60° − i sin 60°)。由棣莫弗定理，z¹⁰⁰ = 2¹⁰⁰(cos 6000° + i sin 6000°)，w¹⁰⁰ = 2¹⁰⁰(cos 6000° − i sin 6000°)。所以 T = 2·2¹⁰⁰·cos 6000°。因为 6000° = 16·360° + 240°，cos 6000° = cos 240° = −1/2，所以 T = −2¹⁰⁰。下面求 2¹⁰⁰ mod 1000。2¹⁰⁰ 是 8 的倍数，故模 8 余 0。由欧拉定理，φ(125) = 100，所以 2¹⁰⁰ ≡ 1 (mod 125)。在 0~999 中满足 x ≡ 0 (mod 8) 且 x ≡ 1 (mod 125) 的数是 x = 376（376 = 3·125 + 1，376 = 8·47）。于是 2¹⁰⁰ ≡ 376 (mod 1000)，T ≡ −376 ≡ 624 (mod 1000)。答案是 624。"
      }
    }
  },
  {
    "number": 5,
    "answer": "606",
    "tags": [
      "distance-rate-and-time",
      "vector",
      "difference-of-squares"
    ],
    "version": {
      "ko": {
        "prompt": "비행선이 공기에 대한 속력 61 km/h 로 일정하게 날아간다. 바람은 서쪽에서 동쪽으로 11 km/h 로 분다. 비행선은 항로(지면 위의 경로)를 따라 정북으로 120 km, 정동으로 180 km, 정남으로 120 km, 정서로 180 km 를 차례로 직사각형 모양으로 비행하여 출발점으로 돌아온다. 북쪽과 남쪽 구간에서는 지면 위의 경로가 정확히 남북 방향이 되도록 기수를 조절한다. 전체 비행 시간은 몇 분인지 구하시오.",
        "hint": "남북 구간에서는 공기에 대한 속도 벡터의 동서 성분이 바람 11을 정확히 상쇄해야 합니다. 이때 지면 속력은 √(61² − 11²) 이고 차의 제곱 공식으로 계산할 수 있습니다. 동서 구간은 바람이 같은 방향 또는 반대 방향이므로 속력을 더하거나 뺍니다.",
        "working": "남북 구간: 지면 위 속도가 정남북이므로 공기에 대한 속도의 동서 성분은 −11 (바람을 상쇄). 남북 성분은 √(61² − 11²) = √((61−11)(61+11)) = √(50·72) = √3600 = 60 km/h. 북쪽 구간 시간 = 120/60 = 2 시간, 남쪽 구간도 2 시간. 동쪽 구간: 바람과 같은 방향이므로 지면 속력 61 + 11 = 72 km/h, 시간 = 180/72 = 2.5 시간. 서쪽 구간: 바람과 반대 방향이므로 61 − 11 = 50 km/h, 시간 = 180/50 = 3.6 시간. 전체 시간 = 2 + 2 + 2.5 + 3.6 = 10.1 시간 = 10.1 × 60 = 606 분. 답은 606."
      },
      "en": {
        "prompt": "An airship flies at a constant airspeed of 61 km/h. The wind blows from west to east at 11 km/h. The airship flies a rectangular ground track: 120 km due north, then 180 km due east, then 120 km due south, then 180 km due west, returning to its start. On the north and south legs the pilot adjusts the heading so that the path over the ground is exactly north–south. Find the total flying time in minutes.",
        "hint": "On the north and south legs, the east–west component of the airship's velocity relative to the air must exactly cancel the wind's 11 km/h. The ground speed is then √(61² − 11²), which you can compute with a difference of squares. On the east and west legs the wind is along or against the motion, so add or subtract the speeds.",
        "working": "North and south legs: the ground velocity is exactly north–south, so the east–west component of the velocity relative to the air is −11 (cancelling the wind). The north–south component is √(61² − 11²) = √((61−11)(61+11)) = √(50·72) = √3600 = 60 km/h. The north leg takes 120/60 = 2 hours and the south leg also takes 2 hours. East leg: the wind helps, so the ground speed is 61 + 11 = 72 km/h and the time is 180/72 = 2.5 hours. West leg: the wind opposes, so the ground speed is 61 − 11 = 50 km/h and the time is 180/50 = 3.6 hours. Total time = 2 + 2 + 2.5 + 3.6 = 10.1 hours = 10.1 × 60 = 606 minutes. The answer is 606."
      },
      "zh-Hans": {
        "prompt": "一艘飞艇以相对空气 61 km/h 的恒定速率飞行。风从西向东吹，风速 11 km/h。飞艇沿地面航迹依次飞行：正北 120 km，正东 180 km，正南 120 km，正西 180 km，构成一个矩形并回到出发点。在向北和向南的航段，驾驶员调整机头方向，使地面航迹恰好是正南北方向。求飞行总时间是多少分钟。",
        "hint": "在南北航段，飞艇相对空气的速度在东西方向的分量必须恰好抵消风速 11。此时地面速率为 √(61² − 11²)，可用平方差公式计算。东西航段中风与运动方向相同或相反，所以速率相加或相减。",
        "working": "南北航段：地面速度恰为正南北方向，所以相对空气速度的东西分量为 −11（抵消风）。南北分量为 √(61² − 11²) = √((61−11)(61+11)) = √(50·72) = √3600 = 60 km/h。向北航段用时 120/60 = 2 小时，向南航段同样 2 小时。向东航段：顺风，地面速率 61 + 11 = 72 km/h，用时 180/72 = 2.5 小时。向西航段：逆风，地面速率 61 − 11 = 50 km/h，用时 180/50 = 3.6 小时。总时间 = 2 + 2 + 2.5 + 3.6 = 10.1 小时 = 10.1 × 60 = 606 分钟。答案是 606。"
      }
    }
  },
  {
    "number": 6,
    "answer": "744",
    "tags": [
      "arithmetic-sequence",
      "complementary-counting",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "집합 {1, 2, …, 18}의 원소 3개짜리 부분집합 중에서, 세 원소를 작은 수부터 차례로 나열했을 때 등차수열을 이루지 않는 것은 모두 몇 개입니까?",
        "hint": "전체 부분집합의 개수에서 세 원소가 등차수열을 이루는 부분집합의 개수를 빼세요. 등차수열인 경우는 공차에 따라 나누어 세면 됩니다.",
        "working": "전체 3개짜리 부분집합의 수는 C(18,3) = 18·17·16/6 = 816입니다. 세 원소를 a < b < c라 하면 등차수열일 조건은 a + c = 2b이며, 이는 공차 d를 써서 a, a+d, a+2d 꼴입니다. 공차 d에 따라 경우를 나눕니다. a + 2d ≤ 18이므로 d는 1부터 8까지 가능하고, 각 d마다 a는 1부터 18−2d까지 가능하므로 18−2d개입니다. 따라서 등차수열을 이루는 부분집합의 수는 (18−2) + (18−4) + … + (18−16) = 16 + 14 + 12 + 10 + 8 + 6 + 4 + 2 = 72입니다. 하나의 부분집합은 (a, d)로 유일하게 정해지므로 중복 없이 센 것입니다. 따라서 구하는 개수는 816 − 72 = 744입니다."
      },
      "en": {
        "prompt": "How many 3-element subsets of {1, 2, …, 18} have the property that their three elements, written in increasing order, do not form an arithmetic progression?",
        "hint": "Subtract the number of subsets that do form an arithmetic progression from the total number of 3-element subsets. Count the progressions by splitting into cases according to the common difference.",
        "working": "The total number of 3-element subsets is C(18,3) = 18·17·16/6 = 816. Write a subset as a < b < c. It is an arithmetic progression exactly when a + c = 2b, that is, when it has the form a, a+d, a+2d for a common difference d. Split into cases by d. Since a + 2d ≤ 18, d ranges from 1 to 8, and for each d the value a ranges from 1 to 18−2d, giving 18−2d subsets. The number of progression subsets is (18−2) + (18−4) + … + (18−16) = 16 + 14 + 12 + 10 + 8 + 6 + 4 + 2 = 72. Each subset corresponds to exactly one pair (a, d), so nothing is double counted. The required count is 816 − 72 = 744."
      },
      "zh-Hans": {
        "prompt": "集合 {1, 2, …, 18} 的 3 元子集中,有多少个子集的三个元素按从小到大排列时不构成等差数列?",
        "hint": "用 3 元子集的总数减去构成等差数列的子集个数。构成等差数列的子集可按公差分类计数。",
        "working": "3 元子集的总数为 C(18,3) = 18·17·16/6 = 816。设子集的元素为 a < b < c,它构成等差数列当且仅当 a + c = 2b,即形如 a, a+d, a+2d(d 为公差)。按公差 d 分类:由 a + 2d ≤ 18 知 d 取 1 到 8,对每个 d,a 可取 1 到 18−2d,共 18−2d 个。因此构成等差数列的子集个数为 (18−2) + (18−4) + … + (18−16) = 16 + 14 + 12 + 10 + 8 + 6 + 4 + 2 = 72。每个子集由 (a, d) 唯一确定,没有重复计数。所求个数为 816 − 72 = 744。"
      }
    }
  },
  {
    "number": 7,
    "answer": "225",
    "tags": [
      "optimization",
      "extremal-argument",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "실수 a, b, c, d가 모두 구간 [0, 10]에 속하고 a + b + c + d = 25를 만족할 때, a² + b² + c² + d²의 최댓값을 구하시오.",
        "hint": "합이 일정할 때 두 변수를 서로 반대 방향으로 조금씩 움직이면 제곱의 합이 어떻게 변하는지 살펴보세요. 최댓값에서는 구간의 끝에 있지 않은 변수가 몇 개까지 가능한지 생각해 보세요.",
        "working": "구간의 안쪽, 즉 0과 10 사이에 있는 두 변수 u ≤ v가 있다고 합시다. u를 ε만큼 줄이고 v를 ε만큼 늘리면(ε > 0이 충분히 작음) 합은 그대로이고 u² + v²는 (u−ε)² + (v+ε)² − u² − v² = 2ε(v−u) + 2ε² > 0만큼 커집니다. 이 과정을 한 변수가 0 또는 10에 닿을 때까지 계속할 수 있으므로, 최댓값에서는 0 또는 10이 아닌 변수가 최대 하나뿐입니다. 10인 변수가 k개, 0인 변수가 m개, 나머지 하나가 t라 하면 k + m = 3이고 10k + t = 25, 0 ≤ t ≤ 10입니다. 네 변수가 모두 끝값이면 합이 10의 배수여야 하므로 25가 될 수 없습니다. k = 0이면 t = 25, k = 1이면 t = 15, k = 3이면 t = −5로 모두 불가능하고, k = 2일 때 t = 5, m = 1이 가능합니다. 이때 값은 10² + 10² + 5² + 0² = 225입니다. 따라서 최댓값은 225입니다."
      },
      "en": {
        "prompt": "Real numbers a, b, c, d each lie in the interval [0, 10] and satisfy a + b + c + d = 25. Find the maximum possible value of a² + b² + c² + d².",
        "hint": "With the sum fixed, see what happens to the sum of squares when you shift two variables by equal amounts in opposite directions. Ask how many variables can stay strictly inside the interval at a maximum.",
        "working": "Suppose two variables u ≤ v lie strictly between 0 and 10. Replace u by u−ε and v by v+ε for a small ε > 0. The total stays 25, and u² + v² changes by (u−ε)² + (v+ε)² − u² − v² = 2ε(v−u) + 2ε² > 0. We can keep doing this until one of them reaches 0 or 10, so at a maximum at most one variable is not equal to 0 or 10. Let k variables equal 10, m variables equal 0, and the remaining one be t, so k + m = 3 and 10k + t = 25 with 0 ≤ t ≤ 10. If all four were endpoints, the sum would be a multiple of 10, which is not 25. For k = 0, 1, 3 we get t = 25, 15, −5, all impossible. For k = 2 we get t = 5 and m = 1, which is valid. The value is 10² + 10² + 5² + 0² = 225. The maximum is 225."
      },
      "zh-Hans": {
        "prompt": "实数 a, b, c, d 都在区间 [0, 10] 内,且 a + b + c + d = 25。求 a² + b² + c² + d² 的最大值。",
        "hint": "在总和不变的前提下,把两个变量按相反方向各移动相同的量,看看平方和如何变化。再想想取最大值时最多有几个变量严格位于区间内部。",
        "working": "设有两个变量 u ≤ v 严格位于 0 与 10 之间。把 u 换成 u−ε、v 换成 v+ε(ε > 0 足够小),总和仍为 25,而 u² + v² 的变化量为 (u−ε)² + (v+ε)² − u² − v² = 2ε(v−u) + 2ε² > 0。这样的调整可以一直进行,直到其中一个变量碰到 0 或 10,所以取最大值时,不等于 0 或 10 的变量至多一个。设有 k 个变量等于 10,m 个等于 0,其余一个为 t,则 k + m = 3,且 10k + t = 25,0 ≤ t ≤ 10。若四个变量全在端点,则总和是 10 的倍数,不可能为 25。k = 0, 1, 3 时 t 分别为 25, 15, −5,均不可行;k = 2 时 t = 5,m = 1,可行。此时值为 10² + 10² + 5² + 0² = 225。所以最大值为 225。"
      }
    }
  },
  {
    "number": 8,
    "answer": "144",
    "tags": [
      "tangent-circles",
      "equilateral-triangle",
      "coordinate-geometry"
    ],
    "version": {
      "ko": {
        "prompt": "좌표평면에서 정삼각형 ABC의 꼭짓점이 A = (0, 0), B = (18, 0), C = (9, 9√3)입니다. ω를 이 삼각형의 내접원이라 합시다. 원 γ_A는 삼각형 내부에 있으며 변 AB, AC에 모두 접하고 ω에 외접합니다. 원 γ_B도 같은 방식으로 변 BA, BC에 접하고 ω에 외접하는 삼각형 내부의 원입니다. γ_A와 γ_B의 중심 사이 거리의 제곱을 구하시오.",
        "hint": "γ_A의 중심을 (p, r)로 놓고, 직선 AC까지의 거리 조건으로 p와 r의 관계를 구하세요. 그다음 ω와의 외접 조건(중심 사이 거리 = 반지름의 합)을 세우면 r에 대한 이차방정식이 나옵니다. 삼각형 내부에 있는 해를 고르세요.",
        "working": "내접원 ω의 반지름은 한 변의 길이 18에 대해 18·√3/6 = 3√3이고 중심은 I = (9, 3√3)입니다. γ_A의 반지름을 r, 중심을 P = (p, r)이라 하면 AB(y = 0)에 접하므로 중심의 y좌표가 r입니다. 직선 AC는 √3x − y = 0이므로 P에서 AC까지의 거리는 (√3p − r)/2 = r이고, 따라서 p = √3r입니다. ω와 외접하므로 PI = r + 3√3이고, (p−9)² + (r−3√3)² = (r+3√3)²에서 (p−9)² = 12√3r입니다. p = √3r을 대입하면 (√3r − 9)² = 12√3r, 즉 3r² − 30√3r + 81 = 0이고 r² − 10√3r + 27 = 0, 즉 (r − √3)(r − 9√3) = 0입니다. r = 9√3이면 중심이 (27, 9√3)으로 삼각형 밖이므로 r = √3이고, 중심은 P = (3, √3)입니다. x = 9에 대한 대칭에 의해 γ_B의 중심은 (15, √3)입니다. 두 중심 사이의 거리는 15 − 3 = 12이므로 거리의 제곱은 144입니다."
      },
      "en": {
        "prompt": "In the coordinate plane, equilateral triangle ABC has vertices A = (0, 0), B = (18, 0), and C = (9, 9√3). Let ω be its inscribed circle. Circle γ_A lies inside the triangle, is tangent to sides AB and AC, and is externally tangent to ω. Circle γ_B is defined in the same way for sides BA and BC. Find the square of the distance between the centers of γ_A and γ_B.",
        "hint": "Put the center of γ_A at (p, r) and use the distance to line AC to relate p and r. Then impose external tangency with ω (distance between centers equals the sum of radii) to get a quadratic in r, and keep the root giving a circle inside the triangle.",
        "working": "The side length is 18, so the incircle ω has radius 18·√3/6 = 3√3 and center I = (9, 3√3). Let γ_A have radius r and center P = (p, r); tangency to AB (the line y = 0) forces the y-coordinate to be r. Line AC is √3x − y = 0, so the distance from P to AC is (√3p − r)/2 = r, giving p = √3r. External tangency with ω means PI = r + 3√3, so (p−9)² + (r−3√3)² = (r+3√3)², which simplifies to (p−9)² = 12√3r. Substituting p = √3r gives (√3r − 9)² = 12√3r, so 3r² − 30√3r + 81 = 0, that is r² − 10√3r + 27 = 0, or (r − √3)(r − 9√3) = 0. The root r = 9√3 gives center (27, 9√3), which is outside the triangle, so r = √3 and P = (3, √3). By symmetry about the line x = 9, the center of γ_B is (15, √3). The distance between the centers is 15 − 3 = 12, so its square is 144."
      },
      "zh-Hans": {
        "prompt": "在坐标平面上,正三角形 ABC 的顶点为 A = (0, 0),B = (18, 0),C = (9, 9√3)。设 ω 为其内切圆。圆 γ_A 位于三角形内部,与边 AB、AC 都相切,并与 ω 外切;圆 γ_B 同样定义:位于三角形内部,与边 BA、BC 都相切,并与 ω 外切。求 γ_A 与 γ_B 的圆心之间距离的平方。",
        "hint": "设 γ_A 的圆心为 (p, r),利用到直线 AC 的距离得到 p 与 r 的关系。再利用与 ω 外切(圆心距等于半径之和)得到关于 r 的二次方程,并取使圆位于三角形内部的根。",
        "working": "边长为 18,所以内切圆 ω 的半径为 18·√3/6 = 3√3,圆心为 I = (9, 3√3)。设 γ_A 的半径为 r,圆心为 P = (p, r)(与 AB,即直线 y = 0 相切,故纵坐标为 r)。直线 AC 的方程为 √3x − y = 0,P 到 AC 的距离为 (√3p − r)/2 = r,得 p = √3r。与 ω 外切,故 PI = r + 3√3,即 (p−9)² + (r−3√3)² = (r+3√3)²,化简得 (p−9)² = 12√3r。代入 p = √3r:(√3r − 9)² = 12√3r,即 3r² − 30√3r + 81 = 0,也就是 r² − 10√3r + 27 = 0,即 (r − √3)(r − 9√3) = 0。r = 9√3 时圆心为 (27, 9√3),在三角形外,舍去,所以 r = √3,P = (3, √3)。由关于直线 x = 9 的对称性,γ_B 的圆心为 (15, √3)。两圆心距离为 15 − 3 = 12,距离的平方为 144。"
      }
    }
  },
  {
    "number": 9,
    "answer": "89",
    "tags": [
      "basic-probability",
      "multiset-permutations",
      "parity"
    ],
    "version": {
      "ko": {
        "prompt": "여덟 개의 숫자 1, 1, 3, 3, 2, 2, 4, 4를 무작위로 일렬로 배열하여 8자리 수를 만듭니다. 서로 다른 배열은 모두 같은 확률로 나타납니다. 이 수가 짝수이고 동시에 앞의 네 자리 숫자의 합이 짝수일 확률은 서로소인 양의 정수 m, n에 대하여 m/n입니다. m + n을 구하시오.",
        "hint": "숫자의 값보다 홀수 숫자가 놓이는 자리의 집합에 주목하세요. 그 자리 집합이 정해지면 가능한 배열의 수가 모두 같습니다. 합의 홀짝은 앞 네 자리에 놓인 홀수 숫자의 개수의 홀짝과 같습니다.",
        "working": "홀수 숫자는 1, 1, 3, 3이고 짝수 숫자는 2, 2, 4, 4입니다. 홀수 숫자가 놓이는 4개의 자리 집합 S를 고르는 방법은 C(8,4) = 70가지입니다. 각 S마다 홀수 숫자를 배열하는 방법은 4!/(2!·2!) = 6가지, 짝수 숫자를 배열하는 방법도 6가지이므로 36가지씩이고, 전체 서로 다른 배열은 70·36 = 2520개이며 S는 모두 같은 확률입니다. 수가 짝수이려면 8번째 자리가 짝수여야 하므로 S는 8번째 자리를 포함하지 않습니다. 앞 네 자리의 합이 짝수인 것은 그 안의 홀수 숫자의 개수 k가 짝수인 것과 같습니다. S는 1~4번 자리에서 k개, 5~7번 자리에서 4−k개를 고르며, k = 0이면 5~7번 자리에서 4개를 골라야 하므로 0가지, k = 2이면 C(4,2)·C(3,2) = 6·3 = 18가지, k = 4이면 C(4,4)·C(3,0) = 1가지입니다. 따라서 조건을 만족하는 S는 19개이고 확률은 19/70입니다. 19와 70은 서로소이므로 m + n = 19 + 70 = 89입니다."
      },
      "en": {
        "prompt": "The eight digits 1, 1, 3, 3, 2, 2, 4, 4 are arranged in a random order to form an 8-digit number, with all distinct arrangements equally likely. The probability that the number is even and the sum of its first four digits is even equals m/n, where m and n are relatively prime positive integers. Find m + n.",
        "hint": "Focus on which set of positions holds the odd digits rather than on the digits themselves. Once that set is fixed, the number of arrangements is the same for every choice. The parity of the sum of the first four digits equals the parity of how many odd digits are among them.",
        "working": "The odd digits are 1, 1, 3, 3 and the even digits are 2, 2, 4, 4. Choose the set S of four positions holding the odd digits: there are C(8,4) = 70 choices. For each S there are 4!/(2!·2!) = 6 ways to place the odd digits and 6 ways to place the even digits, so 36 arrangements each, for 70·36 = 2520 distinct arrangements, and every S is equally likely. The number is even exactly when position 8 holds an even digit, so 8 is not in S. The sum of the first four digits is even exactly when the number k of odd digits among them is even. Choose k positions of S from positions 1 to 4 and 4−k from positions 5, 6, 7. For k = 0 we would need 4 positions from 3, giving 0 ways. For k = 2 there are C(4,2)·C(3,2) = 6·3 = 18 ways. For k = 4 there is C(4,4)·C(3,0) = 1 way. This gives 19 valid sets S, so the probability is 19/70. Since 19 and 70 are relatively prime, m + n = 19 + 70 = 89."
      },
      "zh-Hans": {
        "prompt": "把八个数字 1, 1, 3, 3, 2, 2, 4, 4 随机排成一行,组成一个八位数,所有不同的排列等可能出现。这个数是偶数且前四位数字之和为偶数的概率为 m/n,其中 m、n 为互素的正整数。求 m + n。",
        "hint": "关注奇数数字所占位置的集合,而不是具体数字。位置集合确定后,排列数对每种选择都相同。前四位数字之和的奇偶性与其中奇数数字的个数的奇偶性相同。",
        "working": "奇数数字为 1, 1, 3, 3,偶数数字为 2, 2, 4, 4。选出放奇数数字的 4 个位置的集合 S,共 C(8,4) = 70 种。对每个 S,奇数数字的排法为 4!/(2!·2!) = 6 种,偶数数字的排法也是 6 种,共 36 种,所有不同排列共 70·36 = 2520 个,且每个 S 等可能。这个数为偶数当且仅当第 8 位是偶数数字,即 8 不在 S 中。前四位数字之和为偶数当且仅当其中奇数数字的个数 k 为偶数。S 在第 1 至 4 位中取 k 个,在第 5、6、7 位中取 4−k 个。k = 0 时需在 3 个位置中取 4 个,有 0 种;k = 2 时有 C(4,2)·C(3,2) = 6·3 = 18 种;k = 4 时有 C(4,4)·C(3,0) = 1 种。所以符合条件的 S 共 19 个,概率为 19/70。19 与 70 互素,故 m + n = 19 + 70 = 89。"
      }
    }
  },
  {
    "number": 10,
    "answer": "544",
    "tags": [
      "sphere",
      "3d-geometry",
      "pythagorean-theorem"
    ],
    "version": {
      "ko": {
        "prompt": "한 구가 서로 평행한 두 평면으로 잘려 있습니다. 두 평면은 구의 중심을 사이에 두고 서로 반대쪽에 있으며 두 평면 사이의 거리는 16입니다. 두 평면이 구와 만나서 생기는 원의 반지름은 각각 6과 10입니다. 이 구의 겉넓이를 π로 나눈 값을 구하시오.",
        "hint": "구의 중심에서 각 평면까지의 수선의 길이를 문자로 놓으세요. 중심, 원의 중심, 원 위의 한 점으로 이루어진 직각삼각형에서 구의 반지름은 어느 평면에서나 같습니다.",
        "working": "구의 반지름을 R, 반지름 6인 원이 놓인 평면까지의 중심으로부터의 거리를 h라 합시다. 두 평면이 중심의 양쪽에 있고 사이 거리가 16이므로 다른 평면까지의 거리는 16 − h입니다. 중심에서 평면에 내린 수선의 발은 원의 중심이므로, 피타고라스 정리에 의해 R² = 6² + h²이고 R² = 10² + (16−h)²입니다. 두 식을 같게 놓으면 36 + h² = 100 + 256 − 32h + h², 즉 32h = 320이므로 h = 10입니다. 그러면 R² = 36 + 100 = 136입니다. 확인하면 다른 평면까지의 거리는 6이고 10² + 6² = 136으로 일치합니다. 구의 겉넓이는 4πR² = 544π이므로 π로 나눈 값은 544입니다."
      },
      "en": {
        "prompt": "A sphere is cut by two parallel planes that lie on opposite sides of the sphere's center and are 16 units apart. The circles in which the planes meet the sphere have radii 6 and 10. Find the surface area of the sphere divided by π.",
        "hint": "Let the distance from the center to one plane be an unknown. In each right triangle formed by the center of the sphere, the center of a cross-section circle, and a point on that circle, the hypotenuse is the same sphere radius.",
        "working": "Let R be the sphere's radius and let h be the distance from the center to the plane cutting the circle of radius 6. The planes are on opposite sides of the center and 16 apart, so the other plane is at distance 16 − h. The foot of the perpendicular from the center to a plane is the center of the cross-section circle, so by the Pythagorean theorem R² = 6² + h² and R² = 10² + (16−h)². Setting these equal gives 36 + h² = 100 + 256 − 32h + h², so 32h = 320 and h = 10. Then R² = 36 + 100 = 136. As a check, the other plane is at distance 6, and 10² + 6² = 136. The surface area is 4πR² = 544π, so the value divided by π is 544."
      },
      "zh-Hans": {
        "prompt": "一个球被两个互相平行的平面所截,这两个平面位于球心的两侧,相距 16。两个平面与球相交所得的圆的半径分别为 6 和 10。求这个球的表面积除以 π 的值。",
        "hint": "设球心到其中一个平面的距离为未知数。球心、截面圆的圆心以及圆上一点构成直角三角形,其斜边都是同一个球半径。",
        "working": "设球的半径为 R,球心到半径为 6 的截面圆所在平面的距离为 h。两平面在球心两侧且相距 16,所以球心到另一平面的距离为 16 − h。球心向平面作垂线,垂足就是截面圆的圆心,由勾股定理得 R² = 6² + h² 且 R² = 10² + (16−h)²。令两式相等:36 + h² = 100 + 256 − 32h + h²,即 32h = 320,h = 10。于是 R² = 36 + 100 = 136。验算:另一平面到球心的距离为 6,10² + 6² = 136,吻合。球的表面积为 4πR² = 544π,所以除以 π 的值为 544。"
      }
    }
  },
  {
    "number": 11,
    "answer": "108",
    "tags": [
      "power-of-a-point",
      "tangent-line",
      "law-of-cosines",
      "parallelogram"
    ],
    "version": {
      "ko": {
        "prompt": "평행사변형 ABCD에서 AB=14, AD=9, BD=13이다. 삼각형 ABD의 외접원을 ω라 하고, 점 C에서 ω에 그은 접선의 접점을 T라 하자. CT²의 값을 구하시오.",
        "hint": "먼저 코사인법칙으로 대각선 AC²을 구하세요. 두 대각선의 교점 M에서 현 BD에 대한 방멱으로 직선 AC가 ω와 다시 만나는 점 E까지의 거리를 구한 뒤, 점 C에서 접선-할선 방멱 CT² = CE·CA를 쓰세요.",
        "working": "1) 삼각형 ABD에서 코사인법칙: cos∠BAD = (14² + 9² − 13²)/(2·14·9) = (196 + 81 − 169)/252 = 108/252 = 3/7. 2) 평행사변형에서 ∠ABC = 180° − ∠BAD이므로 cos∠ABC = −3/7이다. 삼각형 ABC에서 AB=14, BC=AD=9이므로 AC² = 14² + 9² − 2·14·9·(−3/7) = 277 + 108 = 385. (평행사변형 항등식 AC² + BD² = 2(AB² + AD²)로 확인: 385 + 169 = 554 = 2·277.) 3) 두 대각선의 교점을 M이라 하면 M은 AC와 BD의 중점이므로 MA = MC = √385/2, MB = MD = 13/2이다. M은 ω의 현 BD 위에 있으므로 ω의 내부에 있다. 직선 AC가 ω와 A 외에 만나는 점을 E라 하면 E는 M을 기준으로 A의 반대쪽에 있고, 현의 방멱에 의해 MA·ME = MB·MD = (13/2)² = 169/4이다. 4) MA² = 385/4이고 MA·ME = 169/4 < 385/4 = MA²이므로 ME < MA = MC이다. 따라서 E는 M과 C 사이에 있으며 CE = MC − ME = MA − ME, CA = 2·MA이다. 5) 접선-할선 방멱: CT² = CE·CA = (MA − ME)·2MA = 2·MA² − 2·MA·ME = 2·(385/4) − 2·(169/4) = (385 − 169)/2 = 216/2 = 108. 이 값이 양수이므로 C는 ω의 외부에 있고 접선이 존재한다. 따라서 답은 108이다."
      },
      "en": {
        "prompt": "In parallelogram ABCD, AB=14, AD=9, and BD=13. Let ω be the circumcircle of triangle ABD, and let CT be a tangent segment from C to ω, with T on ω. Find CT².",
        "hint": "First use the Law of Cosines to find the diagonal AC². Then use the power of the diagonal intersection M with respect to chord BD to find where line AC meets ω again (call it E), and finally apply the tangent-secant power of C: CT² = CE·CA.",
        "working": "1) In triangle ABD, the Law of Cosines gives cos∠BAD = (14² + 9² − 13²)/(2·14·9) = (196 + 81 − 169)/252 = 108/252 = 3/7. 2) In a parallelogram ∠ABC = 180° − ∠BAD, so cos∠ABC = −3/7. In triangle ABC, AB=14 and BC=AD=9, so AC² = 14² + 9² − 2·14·9·(−3/7) = 277 + 108 = 385. (Check with the parallelogram law: AC² + BD² = 385 + 169 = 554 = 2·277.) 3) Let M be the intersection of the diagonals; it is the midpoint of both AC and BD, so MA = MC = √385/2 and MB = MD = 13/2. M lies on chord BD, so it is inside ω. Let line AC meet ω again at E; E is on the opposite side of M from A, and by the intersecting chords theorem MA·ME = MB·MD = (13/2)² = 169/4. 4) Since MA² = 385/4 and MA·ME = 169/4 < 385/4 = MA², we have ME < MA = MC. So E lies between M and C, with CE = MC − ME = MA − ME and CA = 2·MA. 5) By the tangent-secant theorem, CT² = CE·CA = (MA − ME)·2MA = 2·MA² − 2·MA·ME = 2·(385/4) − 2·(169/4) = (385 − 169)/2 = 216/2 = 108. This is positive, so C is outside ω and the tangent exists. The answer is 108."
      },
      "zh-Hans": {
        "prompt": "在平行四边形 ABCD 中,AB=14,AD=9,BD=13。设 ω 为三角形 ABD 的外接圆,从点 C 向 ω 作切线,切点为 T。求 CT² 的值。",
        "hint": "先用余弦定理求出对角线 AC²。再利用两条对角线的交点 M 关于弦 BD 的幂,求出直线 AC 与 ω 的另一个交点 E 的位置,最后用点 C 的切割线定理 CT² = CE·CA。",
        "working": "1) 在三角形 ABD 中由余弦定理:cos∠BAD = (14² + 9² − 13²)/(2·14·9) = (196 + 81 − 169)/252 = 108/252 = 3/7。 2) 平行四边形中 ∠ABC = 180° − ∠BAD,所以 cos∠ABC = −3/7。在三角形 ABC 中 AB=14,BC=AD=9,故 AC² = 14² + 9² − 2·14·9·(−3/7) = 277 + 108 = 385。(用平行四边形恒等式验证:AC² + BD² = 385 + 169 = 554 = 2·277。) 3) 设两条对角线交于 M,则 M 是 AC 与 BD 的中点,MA = MC = √385/2,MB = MD = 13/2。M 在弦 BD 上,所以在 ω 内部。设直线 AC 与 ω 除 A 外的另一个交点为 E,则 E 与 A 在 M 的两侧,由相交弦定理 MA·ME = MB·MD = (13/2)² = 169/4。 4) 因为 MA² = 385/4,而 MA·ME = 169/4 < 385/4 = MA²,所以 ME < MA = MC。于是 E 在 M 与 C 之间,CE = MC − ME = MA − ME,CA = 2·MA。 5) 由切割线定理:CT² = CE·CA = (MA − ME)·2MA = 2·MA² − 2·MA·ME = 2·(385/4) − 2·(169/4) = (385 − 169)/2 = 216/2 = 108。该值为正,说明 C 在 ω 外部,切线存在。所以答案是 108。"
      }
    }
  },
  {
    "number": 12,
    "answer": "924",
    "tags": [
      "subsets",
      "combinations",
      "double-counting",
      "vandermondes-convolution"
    ],
    "version": {
      "ko": {
        "prompt": "A는 {1,2,3,4,5}의 부분집합, B는 {1,2,3,4,5,6,7}의 부분집합이다. |B|=|A|+1을 만족하는 순서쌍 (A,B)의 개수를 구하시오. (공집합도 부분집합으로 센다.)",
        "hint": "|A|=k로 고정하여 개수를 k에 대한 합으로 쓰세요. 그리고 B를 고르는 대신 B에 들어가지 않는 원소들의 집합을 고른다고 바꾸어 보세요. 그러면 합이 '12개 중 6개를 고르는 조합' 하나로 합쳐집니다.",
        "working": "1) |A|=k (0≤k≤5)이면 A를 고르는 방법은 C(5,k)가지이고, |B|=k+1인 B를 고르는 방법은 C(7,k+1)가지이다. 따라서 개수는 N = Σ(k=0~5) C(5,k)·C(7,k+1). 2) C(7,k+1) = C(7,6−k)이므로 N = Σ(k=0~5) C(5,k)·C(7,6−k). 이것은 반데르몽드 항등식 Σ C(m,k)·C(n,r−k) = C(m+n,r)에서 m=5, n=7, r=6인 경우이므로 N = C(12,6). 3) 이중 세기로도 확인된다. 5개의 원소(A를 위한 것)와 7개의 원소(B에 넣지 않을 원소를 위한 것)를 합친 12개 중에서 6개를 고른 집합 S를 생각하자. S 중 앞의 5개에서 고른 부분을 A, 뒤의 7개에서 고른 부분을 D라 하고 B = {1,...,7} − D라 하면 |D| = 6 − |A|이므로 |B| = 7 − (6 − |A|) = |A| + 1이다. 거꾸로 조건을 만족하는 (A,B)가 주어지면 S는 A와 D = {1,...,7} − B로 하나로 정해진다. 따라서 (A,B)와 S는 일대일로 대응하고 N = C(12,6)이다. 4) C(12,6) = (12·11·10·9·8·7)/720 = 665280/720 = 924. 항별로 더해도 C(5,0)C(7,1) + C(5,1)C(7,2) + C(5,2)C(7,3) + C(5,3)C(7,4) + C(5,4)C(7,5) + C(5,5)C(7,6) = 7 + 105 + 350 + 350 + 105 + 7 = 924이다. 따라서 답은 924이다."
      },
      "en": {
        "prompt": "Let A be a subset of {1,2,3,4,5} and B a subset of {1,2,3,4,5,6,7}. Find the number of ordered pairs (A,B) such that |B|=|A|+1. (The empty set counts as a subset.)",
        "hint": "Fix |A|=k and write the count as a sum over k. Then, instead of choosing B, choose the set of elements left out of B. The sum then collapses into a single count: choosing 6 objects from 12.",
        "working": "1) If |A|=k (0≤k≤5), there are C(5,k) choices for A and C(7,k+1) choices for B with |B|=k+1. So N = Σ(k=0..5) C(5,k)·C(7,k+1). 2) Since C(7,k+1) = C(7,6−k), N = Σ(k=0..5) C(5,k)·C(7,6−k). This is Vandermonde's identity Σ C(m,k)·C(n,r−k) = C(m+n,r) with m=5, n=7, r=6, so N = C(12,6). 3) Double-counting confirms this. Take 5 objects (for A) and 7 more objects (for the elements left out of B), 12 in all, and choose a 6-element set S. Let A be the part of S in the first 5 objects and D the part in the last 7, and put B = {1,...,7} − D. Then |D| = 6 − |A|, so |B| = 7 − (6 − |A|) = |A| + 1. Conversely, each valid pair (A,B) determines S uniquely from A and D = {1,...,7} − B. So pairs (A,B) correspond one-to-one with 6-element subsets of a 12-element set, and N = C(12,6). 4) C(12,6) = (12·11·10·9·8·7)/720 = 665280/720 = 924. Term by term: C(5,0)C(7,1) + C(5,1)C(7,2) + C(5,2)C(7,3) + C(5,3)C(7,4) + C(5,4)C(7,5) + C(5,5)C(7,6) = 7 + 105 + 350 + 350 + 105 + 7 = 924. The answer is 924."
      },
      "zh-Hans": {
        "prompt": "设 A 是 {1,2,3,4,5} 的子集,B 是 {1,2,3,4,5,6,7} 的子集。求满足 |B|=|A|+1 的有序对 (A,B) 的个数。(空集也算作子集。)",
        "hint": "固定 |A|=k,把总数写成对 k 的求和。然后不直接选 B,而是选出不在 B 中的元素组成的集合。这样求和就合并为一个「从 12 个对象中选 6 个」的组合数。",
        "working": "1) 若 |A|=k(0≤k≤5),则 A 有 C(5,k) 种选法,满足 |B|=k+1 的 B 有 C(7,k+1) 种。所以 N = Σ(k=0..5) C(5,k)·C(7,k+1)。 2) 因为 C(7,k+1) = C(7,6−k),所以 N = Σ(k=0..5) C(5,k)·C(7,6−k)。这正是范德蒙德恒等式 Σ C(m,k)·C(n,r−k) = C(m+n,r) 在 m=5,n=7,r=6 时的情形,因此 N = C(12,6)。 3) 用双重计数也可以验证。取 5 个对象(对应 A)和另外 7 个对象(对应不在 B 中的元素),共 12 个,从中选一个 6 元子集 S。令 A 为 S 中落在前 5 个对象里的部分,D 为落在后 7 个对象里的部分,并令 B = {1,...,7} − D。则 |D| = 6 − |A|,所以 |B| = 7 − (6 − |A|) = |A| + 1。反过来,每个满足条件的 (A,B) 由 A 和 D = {1,...,7} − B 唯一确定一个 S。所以有序对 (A,B) 与 12 元集合的 6 元子集一一对应,N = C(12,6)。 4) C(12,6) = (12·11·10·9·8·7)/720 = 665280/720 = 924。逐项验证:C(5,0)C(7,1) + C(5,1)C(7,2) + C(5,2)C(7,3) + C(5,3)C(7,4) + C(5,4)C(7,5) + C(5,5)C(7,6) = 7 + 105 + 350 + 350 + 105 + 7 = 924。所以答案是 924。"
      }
    }
  },
  {
    "number": 13,
    "answer": "575",
    "tags": [
      "repeating-decimal",
      "eulers-totient-function",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "S를 0<r<1이고 r=0.(abc 반복) (세 자리 숫자 abc가 무한히 반복되는 순환소수, 숫자들은 서로 같아도 되고 abc=000은 제외)로 나타낼 수 있는 모든 유리수의 집합이라 하자. S의 각 원소를 기약분수로 나타냈을 때 분자들의 합을 1000으로 나눈 나머지를 구하시오.",
        "hint": "r = k/999 (1≤k≤998)입니다. 기약분수의 분모는 999의 약수가 되므로, 분모 d별로 경우를 나누세요. 분모가 d인 기약분수의 분자는 d 미만이면서 d와 서로소인 수이고, m과 d−m을 짝지으면 그 합이 d·φ(d)/2임을 이용하세요.",
        "working": "1) 0.(abc 반복) = k/999이고 1≤k≤998이다. 따라서 S는 0과 1 사이의 기약분수 중 분모가 999의 약수인 것 전체의 집합과 같다. 각 기약분수 m/d (d는 999의 약수, d>1, 1≤m<d, gcd(m,d)=1)는 k = m·999/d로 하나의 k에 대응하므로 중복 없이 한 번씩 센다. 2) 999 = 3³·37이므로 1보다 큰 약수는 d = 3, 9, 27, 37, 111, 333, 999이다. 분모가 d인 기약분수의 개수는 φ(d)이다: φ(3)=2, φ(9)=6, φ(27)=18, φ(37)=36, φ(111)=2·36=72, φ(333)=6·36=216, φ(999)=18·36=648. (개수 확인: 2+6+18+36+72+216+648 = 998 = k의 개수.) 3) d>2이면 m이 d와 서로소일 때 d−m도 d와 서로소이고 m ≠ d−m이다. m과 d−m을 짝지으면 각 쌍의 합이 d이므로 분자들의 합은 (φ(d)/2)·d = d·φ(d)/2이다. 예: d=3이면 1/3, 2/3의 분자 합 3 = 3·2/2, d=9이면 1/9, 2/9, 4/9, 5/9, 7/9, 8/9의 분자 합 27 = 9·6/2. 4) 분모별 분자의 합: d=3은 3, d=9는 27, d=27은 27·18/2 = 243, d=37은 37·36/2 = 666, d=111은 111·72/2 = 3996, d=333은 333·216/2 = 35964, d=999는 999·648/2 = 323676. 5) 모두 더하면 3 + 27 + 243 + 666 + 3996 + 35964 + 323676 = 364575. (d·φ(d)의 합 6 + 54 + 486 + 1332 + 7992 + 71928 + 647352 = 729150의 절반이다.) 6) 364575를 1000으로 나눈 나머지는 575이다. 따라서 답은 575이다."
      },
      "en": {
        "prompt": "Let S be the set of all rational numbers r with 0<r<1 that can be written as a repeating decimal r = 0.(abc repeating), where abc is a block of three digits (digits not necessarily distinct, and abc ≠ 000). When each element of S is written in lowest terms, find the remainder when the sum of all the numerators is divided by 1000.",
        "hint": "Write r = k/999 with 1≤k≤998. Reduced denominators divide 999, so split into cases by the denominator d. The numerators over d are the integers below d that are coprime to d, and pairing m with d−m shows they sum to d·φ(d)/2.",
        "working": "1) 0.(abc repeating) = k/999 with 1≤k≤998. So S is exactly the set of reduced fractions strictly between 0 and 1 whose denominator divides 999. Each reduced fraction m/d (d divides 999, d>1, 1≤m<d, gcd(m,d)=1) corresponds to exactly one k = m·999/d, so each is counted once. 2) 999 = 3³·37, so the divisors greater than 1 are d = 3, 9, 27, 37, 111, 333, 999. The number of reduced fractions with denominator d is φ(d): φ(3)=2, φ(9)=6, φ(27)=18, φ(37)=36, φ(111)=2·36=72, φ(333)=6·36=216, φ(999)=18·36=648. (Count check: 2+6+18+36+72+216+648 = 998, the number of values of k.) 3) For d>2, if m is coprime to d then so is d−m, and m ≠ d−m. Pairing m with d−m gives pairs each summing to d, so the numerators sum to (φ(d)/2)·d = d·φ(d)/2. For example, d=3 gives 1/3 and 2/3 with numerator sum 3 = 3·2/2, and d=9 gives 1/9, 2/9, 4/9, 5/9, 7/9, 8/9 with numerator sum 27 = 9·6/2. 4) Numerator sums by denominator: d=3 gives 3, d=9 gives 27, d=27 gives 27·18/2 = 243, d=37 gives 37·36/2 = 666, d=111 gives 111·72/2 = 3996, d=333 gives 333·216/2 = 35964, d=999 gives 999·648/2 = 323676. 5) The total is 3 + 27 + 243 + 666 + 3996 + 35964 + 323676 = 364575. (This is half of the sum of d·φ(d): 6 + 54 + 486 + 1332 + 7992 + 71928 + 647352 = 729150.) 6) The remainder of 364575 upon division by 1000 is 575. The answer is 575."
      },
      "zh-Hans": {
        "prompt": "设 S 为所有满足 0<r<1 且可写成循环小数 r = 0.(abc 循环) 的有理数 r 的集合,其中 abc 是三位数字的循环节(各数字可以相同,但 abc ≠ 000)。把 S 中每个元素写成最简分数后,求所有分子之和除以 1000 的余数。",
        "hint": "写成 r = k/999(1≤k≤998)。最简分数的分母整除 999,按分母 d 分情况讨论。分母为 d 的最简分数的分子是小于 d 且与 d 互素的数,把 m 与 d−m 配对,可知它们的和为 d·φ(d)/2。",
        "working": "1) 0.(abc 循环) = k/999,1≤k≤998。所以 S 恰为介于 0 与 1 之间、分母整除 999 的所有最简分数的集合。每个最简分数 m/d(d 整除 999,d>1,1≤m<d,gcd(m,d)=1)对应唯一的 k = m·999/d,因此每个只计一次。 2) 999 = 3³·37,大于 1 的约数为 d = 3, 9, 27, 37, 111, 333, 999。分母为 d 的最简分数共有 φ(d) 个:φ(3)=2,φ(9)=6,φ(27)=18,φ(37)=36,φ(111)=2·36=72,φ(333)=6·36=216,φ(999)=18·36=648。(个数验证:2+6+18+36+72+216+648 = 998,正好是 k 的个数。) 3) 当 d>2 时,若 m 与 d 互素,则 d−m 也与 d 互素,且 m ≠ d−m。把 m 与 d−m 配对,每对之和为 d,所以分子之和为 (φ(d)/2)·d = d·φ(d)/2。例如 d=3 时 1/3、2/3 的分子和为 3 = 3·2/2;d=9 时 1/9、2/9、4/9、5/9、7/9、8/9 的分子和为 27 = 9·6/2。 4) 按分母求分子之和:d=3 为 3,d=9 为 27,d=27 为 27·18/2 = 243,d=37 为 37·36/2 = 666,d=111 为 111·72/2 = 3996,d=333 为 333·216/2 = 35964,d=999 为 999·648/2 = 323676。 5) 总和为 3 + 27 + 243 + 666 + 3996 + 35964 + 323676 = 364575。(这是 d·φ(d) 之和 6 + 54 + 486 + 1332 + 7992 + 71928 + 647352 = 729150 的一半。) 6) 364575 除以 1000 的余数为 575。所以答案是 575。"
      }
    }
  },
  {
    "number": 14,
    "answer": "995",
    "tags": [
      "angle-bisector",
      "law-of-cosines",
      "diophantine-equation"
    ],
    "version": {
      "ko": {
        "prompt": "삼각형 ABC에서 ∠A=120°이고, AB<AC이며 AB, AC는 모두 양의 정수이다. ∠A의 이등분선이 변 BC와 만나는 점을 D라 할 때 AD=12이다. 조건을 만족하는 모든 삼각형에 대한 BC²의 값을 모두 더한 값을 1000으로 나눈 나머지를 구하시오.",
        "hint": "삼각형의 넓이를 삼각형 ABD와 ACD로 나누어 AD를 AB, AC로 표현하면 AD = AB·AC/(AB+AC)입니다. 이 식에서 정수해를 찾는 곱 꼴로 인수분해되고, BC²은 코사인법칙으로 구합니다.",
        "working": "1) AB=b, AC=c (b<c)라 하자. 삼각형 ABC의 넓이를 ABD와 ACD로 나누면 (1/2)·b·c·sin120° = (1/2)·b·AD·sin60° + (1/2)·c·AD·sin60°이다. sin120° = sin60°이므로 bc = AD·(b+c), 즉 AD = bc/(b+c)이다. 2) AD=12이면 bc = 12(b+c)이고, 정리하면 (b−12)(c−12) = 144이다. bc = 12(b+c) > 12b에서 c>12, 같은 방법으로 b>12이므로 두 인수 b−12, c−12는 모두 양의 정수이다. 3) d = b−12, e = c−12라 하면 b<c에서 d<e이고 de=144이다. 144의 약수쌍 중 d<e인 것은 (1,144), (2,72), (3,48), (4,36), (6,24), (8,18), (9,16)의 7개이다. (12,12)는 b=c가 되어 AB<AC에 맞지 않으므로 제외한다. 이에 대응하는 (b,c) = (b=d+12, c=e+12)는 (13,156), (14,84), (15,60), (16,48), (18,36), (20,30), (21,28)이다. 4) 코사인법칙: BC² = b² + c² − 2bc·cos120° = b² + c² + bc. 각각 계산하면 (13,156): 169 + 24336 + 2028 = 26533. (14,84): 196 + 7056 + 1176 = 8428. (15,60): 225 + 3600 + 900 = 4725. (16,48): 256 + 2304 + 768 = 3328. (18,36): 324 + 1296 + 648 = 2268. (20,30): 400 + 900 + 600 = 1900. (21,28): 441 + 784 + 588 = 1813. 5) 합은 26533 + 8428 + 4725 + 3328 + 2268 + 1900 + 1813 = 48995이다. (검산: bc = 12(b+c)이므로 BC² = (b+c)² − bc = s² − 12s (s=b+c)이고, s = 169, 98, 75, 64, 54, 50, 49에서 s²의 합 55703, s의 합 559이므로 55703 − 12·559 = 55703 − 6708 = 48995.) 6) 48995를 1000으로 나눈 나머지는 995이다. 따라서 답은 995이다."
      },
      "en": {
        "prompt": "In triangle ABC, ∠A=120°, AB<AC, and both AB and AC are positive integers. The bisector of ∠A meets side BC at D, and AD=12. Find the remainder when the sum of BC² over all such triangles is divided by 1000.",
        "hint": "Split the area of the triangle into triangles ABD and ACD to express AD in terms of AB and AC: AD = AB·AC/(AB+AC). This leads to an integer equation that factors into a product. Compute BC² with the Law of Cosines.",
        "working": "1) Let AB=b and AC=c with b<c. Splitting the area of triangle ABC into ABD and ACD gives (1/2)·b·c·sin120° = (1/2)·b·AD·sin60° + (1/2)·c·AD·sin60°. Since sin120° = sin60°, bc = AD·(b+c), that is, AD = bc/(b+c). 2) AD=12 gives bc = 12(b+c), which rearranges to (b−12)(c−12) = 144. Since bc = 12(b+c) > 12b, we get c>12, and likewise b>12, so both factors b−12 and c−12 are positive integers. 3) Let d = b−12 and e = c−12. Then b<c means d<e, and de=144. The divisor pairs of 144 with d<e are (1,144), (2,72), (3,48), (4,36), (6,24), (8,18), (9,16): seven pairs. The pair (12,12) would give b=c, which violates AB<AC, so it is excluded. The corresponding (b,c) = (d+12, e+12) are (13,156), (14,84), (15,60), (16,48), (18,36), (20,30), (21,28). 4) By the Law of Cosines, BC² = b² + c² − 2bc·cos120° = b² + c² + bc. For (13,156): 169 + 24336 + 2028 = 26533. For (14,84): 196 + 7056 + 1176 = 8428. For (15,60): 225 + 3600 + 900 = 4725. For (16,48): 256 + 2304 + 768 = 3328. For (18,36): 324 + 1296 + 648 = 2268. For (20,30): 400 + 900 + 600 = 1900. For (21,28): 441 + 784 + 588 = 1813. 5) The sum is 26533 + 8428 + 4725 + 3328 + 2268 + 1900 + 1813 = 48995. (Check: since bc = 12(b+c), BC² = (b+c)² − bc = s² − 12s with s=b+c. Here s = 169, 98, 75, 64, 54, 50, 49, the squares sum to 55703 and the s values sum to 559, so the total is 55703 − 12·559 = 55703 − 6708 = 48995.) 6) The remainder of 48995 upon division by 1000 is 995. The answer is 995."
      },
      "zh-Hans": {
        "prompt": "在三角形 ABC 中,∠A=120°,AB<AC,且 AB、AC 均为正整数。∠A 的角平分线交边 BC 于点 D,且 AD=12。求所有满足条件的三角形的 BC² 之和除以 1000 的余数。",
        "hint": "把三角形面积分成 ABD 与 ACD 两部分,用 AB、AC 表示 AD,得 AD = AB·AC/(AB+AC)。由此得到一个可以因式分解成乘积形式的整数方程。BC² 用余弦定理计算。",
        "working": "1) 设 AB=b,AC=c(b<c)。把三角形 ABC 的面积分成 ABD 与 ACD:(1/2)·b·c·sin120° = (1/2)·b·AD·sin60° + (1/2)·c·AD·sin60°。因为 sin120° = sin60°,所以 bc = AD·(b+c),即 AD = bc/(b+c)。 2) 由 AD=12 得 bc = 12(b+c),整理为 (b−12)(c−12) = 144。因为 bc = 12(b+c) > 12b,所以 c>12,同理 b>12,故 b−12 与 c−12 都是正整数。 3) 令 d = b−12,e = c−12。由 b<c 得 d<e,且 de=144。144 的约数对中满足 d<e 的有 (1,144), (2,72), (3,48), (4,36), (6,24), (8,18), (9,16),共 7 对。(12,12) 会使 b=c,与 AB<AC 矛盾,故舍去。对应的 (b,c) = (d+12, e+12) 为 (13,156), (14,84), (15,60), (16,48), (18,36), (20,30), (21,28)。 4) 由余弦定理 BC² = b² + c² − 2bc·cos120° = b² + c² + bc。(13,156):169 + 24336 + 2028 = 26533。(14,84):196 + 7056 + 1176 = 8428。(15,60):225 + 3600 + 900 = 4725。(16,48):256 + 2304 + 768 = 3328。(18,36):324 + 1296 + 648 = 2268。(20,30):400 + 900 + 600 = 1900。(21,28):441 + 784 + 588 = 1813。 5) 总和为 26533 + 8428 + 4725 + 3328 + 2268 + 1900 + 1813 = 48995。(验算:因为 bc = 12(b+c),所以 BC² = (b+c)² − bc = s² − 12s,其中 s=b+c。这里 s = 169, 98, 75, 64, 54, 50, 49,平方和为 55703,s 之和为 559,所以总和为 55703 − 12·559 = 55703 − 6708 = 48995。) 6) 48995 除以 1000 的余数为 995。所以答案是 995。"
      }
    }
  },
  {
    "number": 15,
    "answer": "450",
    "tags": [
      "system-of-equations",
      "trigonometric-identity",
      "substitution"
    ],
    "version": {
      "ko": {
        "prompt": "실수 x, y가 연립방정식 sin x + cos y = 5/4, cos x + sin y = 7/6을 만족한다. sin(x−y) = m/n (m, n은 서로소인 양의 정수)일 때, m+n을 구하시오.",
        "hint": "두 식을 각각 제곱하여 더하면 sin(x+y)가 나옵니다. 이번에는 제곱하여 빼면 cos2y − cos2x가 나타나는데, 합차를 곱으로 바꾸는 공식으로 sin(x+y)·sin(x−y) 꼴로 바꾸세요.",
        "working": "1) a = sin x + cos y = 5/4, b = cos x + sin y = 7/6이라 하자. 제곱하여 더하면 a² + b² = (sin²x + cos²x) + (sin²y + cos²y) + 2(sin x cos y + cos x sin y) = 2 + 2 sin(x+y). 2) a² + b² = 25/16 + 49/36 = (225 + 196)/144 = 421/144이므로 sin(x+y) = (421/144 − 2)/2 = (421 − 288)/288 = 133/288. 3) 제곱하여 빼면 a² − b² = (sin²x − cos²x) + (cos²y − sin²y) + 2(sin x cos y − cos x sin y) = (cos2y − cos2x) + 2 sin(x−y). 4) cos2y − cos2x = 2 sin(x+y) sin(x−y)이므로 a² − b² = 2 sin(x−y)·(1 + sin(x+y)). 5) a² − b² = (225 − 196)/144 = 29/144이고 1 + sin(x+y) = 1 + 133/288 = 421/288이다. 따라서 sin(x−y) = (29/144)/(2·421/288) = (29/144)·(288/842) = 58/842 = 29/421. 6) 421은 소수이고 29와 서로소이므로 m=29, n=421이고 m+n = 450. 7) 해의 존재 확인: α = (x−y)/2 + π/4, β = (x+y)/2 − π/4라 하면 합을 곱으로 바꾸는 공식에 의해 sin x + cos y = 2 sinα cosβ, cos x + sin y = 2 cosα cosβ이다. tanα = 15/14 (α는 제1사분면), cosβ = √421/24 (<1)로 잡으면 2·(15/√421)·(√421/24) = 5/4, 2·(14/√421)·(√421/24) = 7/6이 되어 조건을 만족하는 x, y가 실제로 존재한다. 따라서 답은 450이다."
      },
      "en": {
        "prompt": "Real numbers x and y satisfy the system sin x + cos y = 5/4 and cos x + sin y = 7/6. Then sin(x−y) = m/n, where m and n are relatively prime positive integers. Find m+n.",
        "hint": "Squaring both equations and adding gives sin(x+y). Squaring and subtracting brings in cos2y − cos2x; convert it with a sum-to-product identity into 2·sin(x+y)·sin(x−y).",
        "working": "1) Let a = sin x + cos y = 5/4 and b = cos x + sin y = 7/6. Squaring and adding: a² + b² = (sin²x + cos²x) + (sin²y + cos²y) + 2(sin x cos y + cos x sin y) = 2 + 2 sin(x+y). 2) a² + b² = 25/16 + 49/36 = (225 + 196)/144 = 421/144, so sin(x+y) = (421/144 − 2)/2 = (421 − 288)/288 = 133/288. 3) Squaring and subtracting: a² − b² = (sin²x − cos²x) + (cos²y − sin²y) + 2(sin x cos y − cos x sin y) = (cos2y − cos2x) + 2 sin(x−y). 4) Since cos2y − cos2x = 2 sin(x+y) sin(x−y), we get a² − b² = 2 sin(x−y)·(1 + sin(x+y)). 5) With a² − b² = (225 − 196)/144 = 29/144 and 1 + sin(x+y) = 1 + 133/288 = 421/288, sin(x−y) = (29/144)/(2·421/288) = (29/144)·(288/842) = 58/842 = 29/421. 6) 421 is prime and not a multiple of 29, so m=29, n=421 and m+n = 450. 7) Existence check: let α = (x−y)/2 + π/4 and β = (x+y)/2 − π/4. By sum-to-product, sin x + cos y = 2 sinα cosβ and cos x + sin y = 2 cosα cosβ. Choose tanα = 15/14 (α in the first quadrant) and cosβ = √421/24 (which is less than 1). Then 2·(15/√421)·(√421/24) = 5/4 and 2·(14/√421)·(√421/24) = 7/6, so real x, y satisfying the system do exist. The answer is 450."
      },
      "zh-Hans": {
        "prompt": "实数 x、y 满足方程组 sin x + cos y = 5/4,cos x + sin y = 7/6。设 sin(x−y) = m/n,其中 m、n 为互素的正整数。求 m+n。",
        "hint": "把两个方程分别平方再相加,可得 sin(x+y)。再平方相减,会出现 cos2y − cos2x,用和差化积公式把它化为 2·sin(x+y)·sin(x−y)。",
        "working": "1) 设 a = sin x + cos y = 5/4,b = cos x + sin y = 7/6。平方相加:a² + b² = (sin²x + cos²x) + (sin²y + cos²y) + 2(sin x cos y + cos x sin y) = 2 + 2 sin(x+y)。 2) a² + b² = 25/16 + 49/36 = (225 + 196)/144 = 421/144,所以 sin(x+y) = (421/144 − 2)/2 = (421 − 288)/288 = 133/288。 3) 平方相减:a² − b² = (sin²x − cos²x) + (cos²y − sin²y) + 2(sin x cos y − cos x sin y) = (cos2y − cos2x) + 2 sin(x−y)。 4) 因为 cos2y − cos2x = 2 sin(x+y) sin(x−y),所以 a² − b² = 2 sin(x−y)·(1 + sin(x+y))。 5) a² − b² = (225 − 196)/144 = 29/144,1 + sin(x+y) = 1 + 133/288 = 421/288,故 sin(x−y) = (29/144)/(2·421/288) = (29/144)·(288/842) = 58/842 = 29/421。 6) 421 是素数,且不是 29 的倍数,所以 m=29,n=421,m+n = 450。 7) 存在性验证:令 α = (x−y)/2 + π/4,β = (x+y)/2 − π/4。由和差化积,sin x + cos y = 2 sinα cosβ,cos x + sin y = 2 cosα cosβ。取 tanα = 15/14(α 在第一象限),cosβ = √421/24(小于 1),则 2·(15/√421)·(√421/24) = 5/4,2·(14/√421)·(√421/24) = 7/6,所以满足方程组的实数 x、y 确实存在。所以答案是 450。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2022 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
