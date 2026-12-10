// GFIELD-authored item-specific analogous practice linked to 2020 AIME I questions.
// Three locale versions; original contest prompts are not reproduced here.
(function (root) {
  'use strict';
  const previous = root.GFIELDAMCItemPractice;
  const items = [
  {
    "number": 1,
    "answer": "100",
    "tags": [
      "isosceles-triangle",
      "angle-chasing",
      "angle-sum"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC에서 AB=AC이다. D는 선분 AC의 내부점이고, BD는 각 ABC의 이등분선이다. 각 BDC의 크기가 120도일 때, 각 BAC의 크기를 구하여라.",
        "hint": "밑각을 x라고 놓고, 각 BCD와 각 CBD를 x로 나타내 보세요.",
        "working": "AB=AC이므로 두 밑각의 크기를 각각 x라고 하자. 삼각형 ABC의 내각의 합으로 각 BAC는 180-2x이다. BD가 각 ABC의 이등분선이므로 각 CBD는 x/2이고, D가 선분 AC 위에 있으므로 각 BCD는 각 BCA와 같아 x이다. 삼각형 BCD에서 x/2+x+120=180이므로 3x/2=60, 따라서 x=40이다. 그러므로 각 BAC=180-2*40=100도이다. 구한 각들은 모두 양수이고, D는 AC의 내부에 있으므로 외각을 이용하는 경우는 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: In triangle ABC, AB=AC. Point D lies in the interior of segment AC, and BD bisects angle ABC. If angle BDC measures 120 degrees, what is the measure of angle BAC?",
        "hint": "Let each base angle be x, then express angles BCD and CBD in terms of x.",
        "working": "Since AB=AC, let each base angle measure x. The angle sum in triangle ABC gives angle BAC=180-2x. Because BD bisects angle ABC, angle CBD=x/2. Since D lies on segment AC, angle BCD equals angle BCA, so it measures x. The angle sum in triangle BCD gives x/2+x+120=180, hence 3x/2=60 and x=40. Therefore angle BAC=180-2*40=100 degrees. The resulting angles are positive, and D is on the interior of AC, so no exterior-angle case is involved."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：在三角形ABC中，AB=AC。点D在线段AC的内部，且BD平分角ABC。已知角BDC为120度，求角BAC的度数。",
        "hint": "设两个底角都为x，再用x表示角BCD和角CBD。",
        "working": "因为AB=AC，设两个底角的度数都为x。由三角形ABC的内角和，角BAC=180-2x。BD平分角ABC，所以角CBD=x/2。点D在线段AC上，因此角BCD等于角BCA，度数为x。在三角形BCD中，内角和给出x/2+x+120=180，所以3x/2=60，得x=40。因此角BAC=180-2*40=100度。所得各角都为正，且D在线段AC的内部，所以不涉及外角的情况。"
      }
    }
  },
  {
    "number": 2,
    "answer": "146",
    "tags": [
      "logarithm",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 양의 등비수열의 연속한 세 항을 순서대로 u, v, w라고 하자. log_2(u)+log_2(v)+log_2(w)=12이고 log_2(w/u)=6일 때, u+v+w를 구하여라.",
        "hint": "양수인 등비수열에서는 각 항의 밑이 2인 로그가 등차수열을 이룹니다.",
        "working": "u, v, w가 양수이므로 로그가 정의되고 공비 r도 양수이다. log_2(r)=t, log_2(u)=m이라고 두면 세 로그는 m, m+t, m+2t이다. 세 로그의 합이 12이므로 3m+3t=12이고, 가운데 로그 m+t=4이다. 따라서 v=2^4=16이다. 또 log_2(w/u)=2t=6이므로 t=3, 따라서 r=2^3=8이다. 그러므로 u=v/8=2이고 w=8v=128이다. 따라서 u+v+w=2+16+128=146이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let u, v, and w, in that order, be three consecutive terms of a positive geometric sequence. Suppose log_2(u)+log_2(v)+log_2(w)=12 and log_2(w/u)=6. Find u+v+w.",
        "hint": "For a positive geometric sequence, the base-2 logarithms of its terms form an arithmetic sequence.",
        "working": "The terms are positive, so their logarithms are defined and the common ratio r is positive. Set log_2(r)=t and log_2(u)=m. The three logarithms are then m, m+t, and m+2t. Their sum gives 3m+3t=12, so the middle logarithm m+t=4 and v=2^4=16. Also, log_2(w/u)=2t=6, so t=3 and r=2^3=8. Thus u=v/8=2 and w=8v=128. Hence u+v+w=2+16+128=146."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设u、v、w依次为一个正等比数列中连续的三项。已知log_2(u)+log_2(v)+log_2(w)=12，且log_2(w/u)=6，求u+v+w。",
        "hint": "正等比数列各项的以2为底的对数构成等差数列。",
        "working": "各项均为正数，所以对数有定义，公比r也为正。设log_2(r)=t，log_2(u)=m，则三项的对数依次为m、m+t、m+2t。由它们的和为12，得3m+3t=12，所以中间一项的对数m+t=4，从而v=2^4=16。又log_2(w/u)=2t=6，所以t=3，公比r=2^3=8。因此u=v/8=2，w=8v=128。于是u+v+w=2+16+128=146。"
      }
    }
  },
  {
    "number": 3,
    "answer": "378",
    "tags": [
      "number-base",
      "digits",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 정수 b는 5보다 크고, d는 0<=d<b인 밑 b의 숫자이다. 밑 b에서 숫자가 차례로 5, d, 2인 수의 값은 숫자가 차례로 2, d, 5인 수의 값의 두 배이다. 첫 번째 수의 십진법 값을 구하여라.",
        "hint": "두 수를 자릿값으로 나타내고, d가 숫자라는 조건으로 b-d의 범위를 정하세요.",
        "working": "밑 b에서 두 수의 값은 각각 5b^2+db+2와 2b^2+db+5이다. 조건에 따라 5b^2+db+2=2(2b^2+db+5)이다. 정리하면 b^2-db-8=0, 즉 b(b-d)=8이다. d<b이므로 b-d는 양의 정수이고, 따라서 b는 8의 양의 약수이다. b>5이므로 b=8뿐이다. 그러면 8(8-d)=8이어서 d=7이다. 첫 번째 수의 십진법 값은 5*8^2+7*8+2=378이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let b be an integer greater than 5, and let d be a base-b digit with 0<=d<b. The value of the base-b numeral whose digits are 5, d, 2, in that order, is twice the value of the base-b numeral whose digits are 2, d, 5, in that order. Find the decimal value of the first numeral.",
        "hint": "Expand both numerals by place value, then use the bounds on the digit d to restrict b.",
        "working": "The two values in base b are 5b^2+db+2 and 2b^2+db+5. The condition gives 5b^2+db+2=2(2b^2+db+5). Rearranging yields b^2-db-8=0, or b(b-d)=8. Since d<b, b-d is a positive integer, so b is a positive divisor of 8. Because b>5, the only possibility is b=8. Then 8(8-d)=8, so d=7. The first numeral's decimal value is 5*8^2+7*8+2=378."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设整数b大于5，d是一个满足0<=d<b的b进制数字。b进制数的数字依次为5、d、2，它的数值是数字依次为2、d、5的b进制数数值的两倍。求第一个数的十进制值。",
        "hint": "按数位展开两个数，再利用数字d的范围限制b。",
        "working": "这两个b进制数的数值分别为5b^2+db+2和2b^2+db+5。由题意，5b^2+db+2=2(2b^2+db+5)。整理得b^2-db-8=0，即b(b-d)=8。由于0≤d<b，b-d是正整数，所以b必须是8的正因数。又b>5，因此只能取b=8。代入方程得8(8-d)=8，所以d=7，且7确实是合法的八进制数字。首个数的十进制值为5·8^2+7·8+2=320+56+2=378。反向数的值为2·8^2+7·8+5=189，验证378正好是189的两倍；其他底数均不符合条件。"
      }
    }
  },
  {
    "number": 4,
    "answer": "816",
    "tags": [
      "divisibility",
      "factor",
      "digits"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 세 자리 자연수 N의 백의 자리, 십의 자리, 일의 자리 숫자를 차례로 a, b, c라고 하자. N이 17abc와 같을 때 N을 구하여라.",
        "hint": "먼저 숫자 중 0이 있을 수 없음을 확인하고, 식을 a로 나누어 bc를 제한하세요.",
        "working": "N은 세 자리 수이므로 양수이다. 숫자 중 하나가 0이면 17abc=0이 되어 모순이므로 a, b, c는 모두 1 이상이다. 식 100a+10b+c=17abc를 a로 나누면 100+(10b+c)/a=17bc이다. 따라서 17bc>100이고 bc>=6이다. 또 a>=1이고 10b+c<=99이므로 17bc<=199, 따라서 bc<=11이다. 그러므로 bc는 6부터 11까지이다. 식을 다시 정리하면 a=(10b+c)/(17bc-100)이다. 가능한 순서쌍과 이 식으로 얻는 a의 값은 다음과 같다. bc=6: (b,c)=(1,6),(2,3),(3,2),(6,1)에서 a=8, 23/2, 16, 61/2. bc=7: (1,7),(7,1)에서 a=17/19, 71/19. bc=8: (1,8),(2,4),(4,2),(8,1)에서 a=18/36, 24/36, 42/36, 81/36. bc=9: (1,9),(3,3),(9,1)에서 a=19/53, 33/53, 91/53. bc=10: (2,5),(5,2)에서 a=25/70, 52/70. bc=11인 한 자리 숫자 쌍은 없다. 이 값 중 1부터 9까지의 숫자인 경우는 (b,c)=(1,6)일 때의 a=8뿐이다. 따라서 N=816이다. 확인하면 17*8*1*6=816이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let a, b, and c be, respectively, the hundreds, tens, and ones digits of a three-digit positive integer N. If N=17abc, find N.",
        "hint": "First rule out a zero digit, then divide the equation by a to bound bc.",
        "working": "Since N is a positive three-digit number, none of its digits can be zero: otherwise 17abc would be zero. Thus a, b, c are all at least 1. From 100a+10b+c=17abc, divide by a to get 100+(10b+c)/a=17bc. Hence 17bc>100, so bc>=6. Also a>=1 and 10b+c<=99, so 17bc<=199 and bc<=11. Thus bc is between 6 and 11. Rearranging gives a=(10b+c)/(17bc-100). The possible ordered pairs and resulting values of a are as follows. For bc=6, (b,c)=(1,6),(2,3),(3,2),(6,1) give a=8, 23/2, 16, 61/2. For bc=7, (1,7),(7,1) give a=17/19, 71/19. For bc=8, (1,8),(2,4),(4,2),(8,1) give a=18/36, 24/36, 42/36, 81/36. For bc=9, (1,9),(3,3),(9,1) give a=19/53, 33/53, 91/53. For bc=10, (2,5),(5,2) give a=25/70, 52/70. There is no pair of one-digit numbers with product 11. The only resulting value that is a digit from 1 to 9 is a=8 for (b,c)=(1,6). Therefore N=816. Indeed, 17*8*1*6=816."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设三位正整数N的百位、十位、个位数字依次为a、b、c。已知N=17abc，求N。",
        "hint": "先排除数字0，再把等式除以a来限制bc。",
        "working": "N是正的三位数，因此它的数字都不能为0，否则17abc会等于0。所以a、b、c都至少为1。由100a+10b+c=17abc，两边除以a，得100+(10b+c)/a=17bc。因此17bc>100，故bc>=6。又a>=1且10b+c<=99，所以17bc<=199，故bc<=11。于是bc在6到11之间。整理原式得a=(10b+c)/(17bc-100)。可能的有序数对及对应的a如下：bc=6时，(b,c)=(1,6),(2,3),(3,2),(6,1)，对应a=8、23/2、16、61/2。bc=7时，(1,7),(7,1)对应a=17/19、71/19。bc=8时，(1,8),(2,4),(4,2),(8,1)对应a=18/36、24/36、42/36、81/36。bc=9时，(1,9),(3,3),(9,1)对应a=19/53、33/53、91/53。bc=10时，(2,5),(5,2)对应a=25/70、52/70。没有两个一位数字的乘积等于11。所有结果中，只有(b,c)=(1,6)时的a=8是1到9之间的数字。因此N=816。验算：17*8*1*6=816。"
      }
    }
  },
  {
    "number": 5,
    "answer": "660",
    "tags": [
      "permutations",
      "arrangements-with-restrictions",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 숫자 1, 2, 3, 4, 5, 6, 7을 한 번씩 사용해 한 줄로 배열한다. 1은 2보다 앞에 오고, 5는 6보다 앞에 오며, 3과 4는 이웃하지 않고, 7은 양 끝에 놓이지 않도록 하는 배열은 모두 몇 개인가?",
        "hint": "먼저 순서 조건과 7의 위치만 세세요. 그런 다음 3과 4를 한 묶음으로 보아 빼면 됩니다.",
        "working": "먼저 1이 2보다 앞에 오고 5가 6보다 앞에 오는 배열을 센다. 서로 겹치지 않는 두 쌍의 순서는 각각 절반씩이므로 전체는 7!/4=1260이다. 여기서 7이 맨 앞이나 맨 뒤에 있는 경우를 뺀다. 한 끝자리에 7을 고정하면 나머지 배열은 6!/4=180개이고, 두 끝자리는 서로 겹치지 않으므로 2*180=360개이다. 따라서 두 순서 조건을 만족하고 7이 양 끝에 없는 배열은 1260-360=900개이다. 이제 3과 4가 이웃하는 경우를 뺀다. 3과 4를 한 묶음으로 보면 여섯 개의 대상이 있고, 묶음 안의 순서는 2가지이다. 두 순서 조건은 여전히 서로 독립이므로 이웃하는 배열은 2*6!/4=360개이다. 이 중 7이 양 끝에 있는 경우는 한쪽 끝을 정할 때마다 묶음의 두 순서를 포함해 2*5!/4=60개이므로 모두 120개이다. 따라서 3과 4가 이웃하고 7은 양 끝에 없는 배열은 360-120=240개이다. 원하는 배열 수는 900-240=660개이다. 끝자리 경우는 서로 겹치지 않고, 묶음의 두 내부 순서를 모두 세었으므로 누락이나 중복은 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: Arrange the digits 1, 2, 3, 4, 5, 6, 7 in a row, using each once. How many arrangements have 1 before 2, 5 before 6, 3 and 4 nonadjacent, and 7 in neither end position?",
        "hint": "First count the order restrictions and the position of 7. Then subtract arrangements where 3 and 4 form a block.",
        "working": "First count arrangements with 1 before 2 and 5 before 6. These are two disjoint pair-order restrictions, each cutting the count in half, so there are 7!/4=1260. Subtract arrangements with 7 at either end. If one end is fixed for 7, the remaining arrangements number 6!/4=180; the two end cases are disjoint, so subtract 2*180=360. This leaves 1260-360=900 arrangements satisfying the two order restrictions with 7 not at an end. Now subtract those in which 3 and 4 are adjacent. Treat them as one block: there are six objects, and the block has 2 internal orders. The two pair-order restrictions still each cut the count in half, giving 2*6!/4=360 adjacent arrangements. Among these, arrangements with 7 at either end number 2*5!/4=60 for each specified end, including both block orders, or 120 total. Thus 360-120=240 arrangements have 3 and 4 adjacent while 7 is not at an end. The requested count is 900-240=660. The endpoint cases are disjoint, and both internal block orders were included, so nothing is omitted or counted twice."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：将数字1、2、3、4、5、6、7各用一次排成一列。有多少种排列满足：1在2之前，5在6之前，3和4不相邻，并且7不在两端？",
        "hint": "先计算顺序限制和数字7的位置，再减去把3和4看成一组的排列。",
        "working": "先计算1在2之前且5在6之前的排列数。这是两组互不重叠的顺序限制，每组都使排列数减半，所以共有7!/4=1260种。再减去7在任一端的情况。固定7在某一端后，其余排列有6!/4=180种；两端的情况互不重叠，因此减去2*180=360种。这样，满足两个顺序限制且7不在两端的排列有1260-360=900种。接着减去3和4相邻的情况。把3和4看成一个整体，就有六个对象；整体内部有2种顺序。两组顺序限制仍各使排列数减半，因此相邻的排列共有2*6!/4=360种。其中7在任一端的排列，在指定一端时有2*5!/4=60种，包含整体内部的两种顺序；两端合计120种。因此，3和4相邻且7不在两端的排列有360-120=240种。所求数量为900-240=660。两端的情况互不重叠，整体内部的两种顺序也都已计入，因此没有遗漏或重复计算。"
      }
    }
  },
  {
    "number": 6,
    "answer": "052",
    "tags": [
      "sphere",
      "pythagorean-theorem",
      "radical"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 반지름이 41인 구를 평면으로 자르니 반지름 9인 원 Γ가 생겼다. 구의 중심을 O, Γ의 중심을 C라 하자. 같은 평면 위의 점 P가 CP=15를 만족하고, P에서 Γ에 그은 접선의 접점을 T라 한다. OC+PT를 구하여라.",
        "hint": "구의 중심에서 단면 원의 중심으로 그은 선분은 평면에 수직이다. 또 접점으로 향하는 반지름은 접선과 수직이므로 두 직각삼각형을 따로 찾아보자.",
        "working": "핵심은 구의 중심에서 단면 평면까지의 수선과 원의 반지름이 직각삼각형을 만든다는 점이다. 구 중심 O에서 원의 중심 C로 선을 그으면 OC는 평면에 수직이고 CT=9는 구의 단면 원 반지름이므로 삼각형 OCT에서 OC^2=41^2−9^2=1600, 따라서 OC=40이다. 접선은 반지름과 수직이므로 삼각형 PCT는 T에서 직각이고 CP=15는 빗변, CT=9이다. 따라서 PT^2=15^2−9^2=144, 길이는 양수인 PT=12이다. 두 길이의 합은 OC+PT=40+12=52이다. 제곱근을 취할 때 거리는 양수이므로 답은 052이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A plane cuts a sphere of radius 41 in a circle Γ of radius 9. Let O be the sphere's center and C the center of Γ. In the plane, a point P satisfies CP=15, and a tangent from P touches Γ at T. Find OC+PT.",
        "hint": "The segment from the sphere's center to the center of a cross-section is perpendicular to the plane. Also, a radius to a point of tangency is perpendicular to the tangent; identify the two right triangles separately.",
        "working": "Key idea: the perpendicular from the sphere's center to the slicing plane and the circle radius form a right triangle. Since OC is perpendicular to the plane and CT=9 is the cross-section radius, triangle OCT gives OC^2=41^2−9^2=1600, so OC=40. A radius to a tangency point is perpendicular to the tangent, so triangle PCT is right at T, with CP=15 as its hypotenuse and CT=9. Thus PT^2=15^2−9^2=144, and the positive length is PT=12. Therefore OC+PT=40+12=52. Both square roots give positive distances, so the required integer answer is 052."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：半径为41的球被一个平面截出半径为9的圆Γ。设球心为O，圆心为C。在该平面内，点P满足CP=15；从P向Γ作切线，切点为T。求OC+PT。",
        "hint": "球心到截面圆心的线段垂直于截平面；切点处的半径也垂直于切线。分别找出这两个直角三角形，再使用勾股定理。",
        "working": "关键是利用两处直角三角形。球心O到截面圆心C的线段垂直于截平面，而CT=9是截面圆的半径，所以三角形OCT满足OC^2=41^2−9^2=1600，从而OC=40。切点处的半径垂直于切线，因此三角形PCT在T处为直角，CP=15是斜边且CT=9，得到PT^2=15^2−9^2=144，故正长度PT=12。于是OC+PT=40+12=52。两次开平方都取距离的正值，所以所求整数答案为052。"
      }
    }
  },
  {
    "number": 7,
    "answer": "011",
    "tags": [
      "combinations",
      "vandermondes-convolution",
      "legendres-formula",
      "prime-factorization"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: T=Σ(k=0부터 2047까지) C(2047,k)C(2047,2047−k)라 하자. 2^e가 T를 나누는 가장 큰 정수 e를 구하여라.",
        "hint": "두 집합에서 모두 합쳐 2047개를 고르는 경우를 첫 번째 집합에서 고른 수 k에 따라 세면 합이 하나의 이항계수로 바뀐다. 그 뒤 2의 지수는 Legendre 공식으로 계산한다.",
        "working": "핵심은 합을 직접 세지 않고 Vandermonde 항등식으로 하나의 조합수로 바꾸는 것이다. 두 집합 각각 2047개에서 총 2047개를 고르는 경우를 첫 집합에서 고른 원소 수 k로 나누면 주어진 합과 정확히 일치하므로 T=C(4094,2047)이다. Legendre 공식으로 v_2(T)=Σⱼ≥1(floor(4094/2^j)−2floor(2047/2^j))이다. 2047=2^11−1이므로 이진수의 아래 11자리가 모두 1이다. j=1부터 11까지 각 괄호의 값은 1이고, j≥12에서는 두 내림값이 모두 0이다. 따라서 지수는 11이며 2^12는 T를 나누지 않는다. 답은 011이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let T=Σ(k=0 to 2047) C(2047,k)C(2047,2047−k). Find the greatest integer e such that 2^e divides T.",
        "hint": "Count ways to choose 2047 objects from two disjoint groups of 2047 by the number k chosen from the first group; this turns the sum into one binomial coefficient. Then use Legendre's formula for the exponent of 2.",
        "working": "Key idea: replace the sum by one combination count using Vandermonde's identity. Choosing 2047 objects total from two disjoint groups of 2047, classified by the k chosen from the first group, gives exactly the summands, so T=C(4094,2047). Legendre's formula yields v_2(T)=Σⱼ≥1(floor(4094/2^j)−2floor(2047/2^j)). Since 2047=2^11−1, its lowest 11 binary digits are all 1. For each j=1 through 11 the parenthesized difference is 1; for j≥12 both floor terms are zero. The exponent is therefore 11, and 2^12 does not divide T. The answer is 011."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设T=Σ(k=0至2047) C(2047,k)C(2047,2047−k)。求最大的整数e，使得2^e整除T。",
        "hint": "把从两个各有2047个元素的集合中总共选出2047个元素的方式，按第一个集合选出的k个分类，就能把求和化为一个二项式系数。然后用Legendre公式求2的指数。",
        "working": "关键是用Vandermonde恒等式把求和转成一个组合数。从两个互不相交且各有2047个元素的集合中总共选2047个，按第一个集合选出的元素数k分类，恰好得到题目中的各项，因此T=C(4094,2047)。由Legendre公式，v_2(T)=Σⱼ≥1(floor(4094/2^j)−2floor(2047/2^j))。因为2047=2^11−1，它的最低11个二进制位全是1；j从1到11时每个括号都等于1，j≥12时两个取整项都为0。因此指数恰为11，2^12不能整除T，答案是011。"
      }
    }
  },
  {
    "number": 8,
    "answer": "481",
    "tags": [
      "complex-number",
      "geometric-sequence"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 복소수 수열 z_0,z_1,...,z_8은 z_0=1이고 모든 n에 대해 z_(n+1)=(1+i)z_n을 만족한다. |z_0+z_1+...+z_8|^2을 구하여라.",
        "hint": "공비 r=1+i인 등비수열의 합에 대해 (1−r)S=1−r^9를 이용하자. 먼저 (1+i)의 거듭제곱을 묶어 계산하면 복소수 나눗셈이 간단해진다.",
        "working": "핵심은 등비수열의 합 공식을 쓴 뒤 복소수의 제곱절댓값을 계산하는 것이다. r=1+i, S=z_0+...+z_8라 두면 (1−r)S=1−r^9이다. (1+i)^2=2i이므로 (1+i)^4=−4, (1+i)^8=16, 따라서 r^9=16+16i이다. 그래서 S=(r^9−1)/(r−1)=(15+16i)/i=16−15i이다. 그러므로 |S|^2=16^2+(−15)^2=256+225=481이다. 항은 지수 0부터 8까지 정확히 아홉 개이며, 계산 결과가 정수 481임을 확인했다."
      },
      "en": {
        "prompt": "GFIELD original problem: The complex sequence z_0,z_1,...,z_8 has z_0=1 and z_(n+1)=(1+i)z_n for every n. Find |z_0+z_1+...+z_8|^2.",
        "hint": "For the geometric sequence with ratio r=1+i, use (1−r)S=1−r^9. Group powers of 1+i first; that makes the complex division straightforward.",
        "working": "Key idea: use the geometric-series identity, then compute the squared modulus. Set r=1+i and S=z_0+...+z_8, so (1−r)S=1−r^9. Since (1+i)^2=2i, we get (1+i)^4=−4 and (1+i)^8=16; hence r^9=16+16i. Therefore S=(r^9−1)/(r−1)=(15+16i)/i=16−15i. It follows that |S|^2=16^2+(−15)^2=256+225=481. The indices 0 through 8 give exactly nine terms, so the geometric sum used matches the sequence in the prompt and the requested integer is 481."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：复数数列z_0,z_1,...,z_8满足z_0=1，且对每个n都有z_(n+1)=(1+i)z_n。求|z_0+z_1+...+z_8|^2。",
        "hint": "公比r=1+i的等比数列可用(1−r)S=1−r^9求和。先把1+i的高次幂分组计算，复数除法会更简单。",
        "working": "关键是先用等比数列求和，再计算复数的模平方。令r=1+i，S=z_0+...+z_8，则(1−r)S=1−r^9。因为(1+i)^2=2i，所以(1+i)^4=−4、(1+i)^8=16，进而r^9=16+16i。因此S=(r^9−1)/(r−1)=(15+16i)/i=16−15i。于是|S|^2=16^2+(−15)^2=256+225=481。数列下标从0到8，确实包含九项，所用求和范围与题意一致，所求整数为481。"
      }
    }
  },
  {
    "number": 9,
    "answer": "051",
    "tags": [
      "prime-factorization",
      "basic-probability",
      "stars-and-bars"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2^7·3^7·5^7·7^7의 양의 약수 하나를 균등하게 무작위로 고른다. 고른 약수의 소인수 개수를 중복을 포함해 세었을 때 정확히 9일 확률을 기약분수로 나타내라. 그 분자를 구하여라.",
        "hint": "약수의 지수를 a,b,c,d라 두면 각 지수는 0부터 7까지이고, 소인수 개수를 중복해서 센 값은 a+b+c+d이다. 먼저 상한을 무시한 별과 막대 경우를 세고, 상한을 넘는 경우를 빼자.",
        "working": "약수는 2^a3^b5^c7^d 꼴이고 각 지수는 0부터 7까지이므로 전체 약수는 8^4=4096개이며 모두 같은 확률이다. 조건은 a+b+c+d=9이다. 상한을 잠시 무시하면 별과 막대에 의해 해는 C(12,3)=220개다. 특정 지수가 8 이상이면 거기서 8을 빼고 남은 1을 네 지수에 분배하므로 C(4,3)=4개이며, 그런 지수는 네 자리 중 하나를 고를 수 있다. 두 지수가 동시에 8 이상일 수는 없으므로 중복 차감도 없다. 유리한 약수는 220−4·4=204개, 확률은 204/4096=51/1024이므로 기약분수의 분자는 51이다."
      },
      "en": {
        "prompt": "GFIELD original problem: A positive divisor of N=2^7·3^7·5^7·7^7 is selected uniformly at random. Find the numerator, in lowest terms, of the probability that the chosen divisor has exactly 9 prime factors counted with multiplicity.",
        "hint": "Write the divisor's exponents as a,b,c,d, each from 0 to 7; the total prime-factor count with multiplicity is a+b+c+d. Count unrestricted stars-and-bars solutions first, then subtract those that exceed a bound.",
        "working": "Write a divisor as 2^a3^b5^c7^d, where each exponent is from 0 through 7. There are 8^4=4096 equally likely divisors, and the event is a+b+c+d=9. Without upper bounds, stars and bars gives C(12,3)=220 solutions. If one specified exponent is at least 8, subtract 8 from it and distribute the remaining 1 among four nonnegative variables, giving C(4,3)=4 solutions. There are four choices of the violating exponent, and two cannot violate at once because that would require a sum of at least 16. Thus there are 220−4·4=204 favorable divisors. The probability is 204/4096=51/1024, so the reduced numerator is 51."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：从N=2^7·3^7·5^7·7^7的所有正因数中等概率随机选一个。求所选因数的质因数个数按重数计算恰为9的概率；将概率约成最简分数后，求分子。",
        "hint": "把因数写成指数为a、b、c、d的形式，各指数在0到7之间；按重数计算的质因数个数就是a+b+c+d。先用隔板法计数，再减去超过上界的情况。",
        "working": "一个因数写成2^a3^b5^c7^d，各指数从0到7，因此共有8^4=4096个等可能因数。目标条件是a+b+c+d=9。暂时不考虑上界时，隔板法给出C(12,3)=220组。若指定的某个指数至少为8，先从它减去8，再把余下的1分给四个非负指数，有C(4,3)=4组；超界指数有四种选择。两个指数不可能同时至少为8，因为那样总和至少为16，因此没有重复扣除。符合条件的因数有220−4·4=204个，概率为204/4096=51/1024，最简分数的分子是51。"
      }
    }
  },
  {
    "number": 10,
    "answer": "005",
    "tags": [
      "prime-factorization",
      "divisibility",
      "bounding-to-limit-cases"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2^24·3^17·5^11·7^8이라 하자. x^k가 N을 나누는 양의 정수 x가 적어도 100개 존재하도록 하는 가장 큰 양의 정수 k를 구하여라.",
        "hint": "x의 소인수는 N에 나타난 네 소수뿐이며, 각 지수는 N의 해당 지수의 k분의 몫을 넘을 수 없다. k가 커질수록 가능한 지수 선택 수는 줄어드니 경계 k와 바로 다음 k를 비교하자.",
        "working": "핵심은 소인수 지수를 비교한 뒤 가능한 k의 경계를 확인하는 것이다. x^k|N이면 x에는 2,3,5,7만 나타날 수 있고, 지수를 a,b,c,d라 할 때 ka≤24, kb≤17, kc≤11, kd≤8이다. 고정된 k에서 선택은 독립이므로 가능한 x의 수는 (floor(24/k)+1)(floor(17/k)+1)(floor(11/k)+1)(floor(8/k)+1)이다. k=5이면 5·4·3·2=120개라 조건을 만족한다. k=6이면 5·3·2·2=60개이고, k가 더 커지면 각 인수가 증가하지 않으므로 언제나 60개 이하이다. 따라서 5는 가능하고 그보다 큰 k는 불가능하여 답은 005이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2^24·3^17·5^11·7^8. Find the largest positive integer k for which at least 100 positive integers x satisfy x^k | N.",
        "hint": "The prime factors of x must come from N, and each exponent of x is bounded by the corresponding exponent in N divided by k. The number of choices decreases as k increases, so compare the boundary value with the next one.",
        "working": "Key idea: compare prime exponents, then establish the cutoff for k. If x^k divides N, x can use only 2,3,5,7; writing its exponents as a,b,c,d gives ka≤24, kb≤17, kc≤11, and kd≤8. For fixed k the choices are independent, so their exact count is (floor(24/k)+1)(floor(17/k)+1)(floor(11/k)+1)(floor(8/k)+1). At k=5 this is 5·4·3·2=120, meeting the threshold. At k=6 it is 5·3·2·2=60; every factor is nonincreasing as k grows, so all k≥6 give at most 60 choices. Thus 5 qualifies and no larger positive integer does. The answer is 005."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设N=2^24·3^17·5^11·7^8。求最大的正整数k，使得至少有100个正整数x满足x^k整除N。",
        "hint": "x的质因数只能来自N，每个指数都不超过N中对应指数除以k后的整数部分。k增大时可选指数数不会增加，因此只需检查边界值及其紧邻的更大值。",
        "working": "关键是比较质因数指数并确定k的上界。若x^k整除N，则x只能含有2、3、5、7；设它们在x中的指数为a、b、c、d，就必须有ka≤24、kb≤17、kc≤11、kd≤8。固定k后这些选择彼此独立，所以x的个数恰为(floor(24/k)+1)(floor(17/k)+1)(floor(11/k)+1)(floor(8/k)+1)。k=5时数量是5·4·3·2=120，达到要求；k=6时是5·3·2·2=60。k继续增大时每个因子都不会增加，因此所有k≥6都至多有60种。故最大的合格k是5，答案为005。"
      }
    }
  },
  {
    "number": 11,
    "answer": "102",
    "tags": [
      "polynomial",
      "vietas-formulas",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 최고차항 계수가 1인 정수 계수 삼차식의 세 정수 근(중복도 포함)의 합이 7이고 곱이 -16이다. 조건을 만족하는 각 삼차식의 근 제곱합 r^2+s^2+t^2을 구하고, 얻은 모든 값의 합을 구하여라.",
        "hint": "근의 곱이 -16이라는 조건으로 음수 근을 먼저 정하고, 가능한 인수 쌍을 조사해 보세요.",
        "working": "핵심은 비에타 관계와 곱의 인수분해를 함께 쓰는 것이다. 세 정수 근의 곱이 음수이므로 음수 근의 개수는 홀수이고, 근의 합이 양수이므로 세 근이 모두 음수일 수 없다. 따라서 음수 근은 하나뿐이다. 이를 -d라 두면 d는 16의 양의 약수이고, 나머지 두 근은 양수 정수 u≤v이며 uv=16/d이다. d=1,2,4,8,16을 차례로 조사하면 -d+u+v=7을 만족하는 삼중항은 (-1,4,4)와 (-2,1,8)뿐이다. 비에타 정리에 따라 각 삼중항은 서로 다른 최고차항 계수가 1인 정수 계수 삼차식을 정한다. 제곱합은 각각 33과 69이므로 모든 가능한 값의 합은 33+69=102이다. 가능한 d와 인수 쌍을 모두 확인했으므로 다른 경우는 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: Among all monic cubics with integer coefficients whose three integer roots, counted with multiplicity, have sum 7 and product -16, find the sum of r^2+s^2+t^2 over all such polynomials.",
        "hint": "Use the product to classify the negative root, then check the possible factor pairs for the other two roots.",
        "working": "The key is to combine Vieta’s relations with factor cases for the product. Since the product of the three integer roots is negative, an odd number of roots are negative; their positive sum rules out all three being negative, so exactly one is negative. Write it as -d. Then d is a positive divisor of 16, and the other roots are positive integers u≤v with uv=16/d. Checking d=1,2,4,8,16 and the factor pairs each time, the condition -d+u+v=7 holds only for (-1,4,4) and (-2,1,8). By Vieta, each triple gives a distinct monic integer-coefficient cubic. Their root-square sums are 33 and 69, so the requested sum is 33+69=102. All possible values of d and factor pairs were checked, so no case is omitted."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：对于所有首一整系数三次多项式，若其三个整数根（按重数计）的和为7、乘积为-16，求所有这些多项式对应的根平方和 r^2+s^2+t^2 的总和。",
        "hint": "先根据根的乘积分类负根，再检查另外两个根的因数对。",
        "working": "关键是结合韦达关系和乘积分解讨论。三个整数根的乘积为负数，因此负根个数为奇数；但根的和为正数，不可能三个根全为负，所以恰有一个负根。设它为−d，则d是16的正因数，另两个根为正整数u≤v，且uv=16/d。依次检查d=1、2、4、8、16及相应的因数对，只有(-d,u,v)=(-1,4,4)和(-2,1,8)满足-d+u+v=7。由韦达定理，每组三元根对应一个不同的首一整系数三次多项式。两组根的平方和分别为33和69，所求总和为33+69=102。已穷尽d及所有因数对，因此没有遗漏。"
      }
    }
  },
  {
    "number": 12,
    "answer": "012",
    "tags": [
      "prime-factorization",
      "multiplicative-order",
      "factor-counting"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: N=2^5·3^4·7^2·13^2라 하자. 10^k를 d로 나눈 나머지가 1이 되는 가장 작은 양의 정수 k를 d에서의 10의 위수라 한다. N의 약수 d>1 중 10과 서로소이고, d에서의 10의 위수가 6인 것은 몇 개인가?",
        "hint": "차수가 m을 나누는 조건은 d가 10^m−1을 나누는 조건과 동치입니다. 먼저 차수가 6을 나누는 경우를 세어 보세요.",
        "working": "핵심 아이디어는 차수가 6을 나누는 약수들을 센 뒤 포함-배제로 정확히 6인 경우만 남기는 것이다. 2와 5에 서로소인 d는 3^a·7^b·13^c 꼴이다. 차수 ord_d(10)이 m을 나누는 것은 d가 10^m−1을 나누는 것과 동치다. 10^6−1=3^3·7·11·13·37이므로 차수가 6을 나누는 d>1은 4·2·2−1=15개다. 10^3−1=3^3·37에서는 3개, 10^2−1=3^2·11에서는 2개, 10−1=3^2에서는 2개다. 따라서 정확한 차수가 6인 개수는 15−3−2+2=12이다. 1을 제외해 셌고, 포함-배제는 차수 1인 약수를 정확히 한 번 복원한다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let N=2^5·3^4·7^2·13^2. How many divisors d>1 of N satisfy gcd(d,10)=1 and have multiplicative order of 10 modulo d exactly 6?",
        "hint": "The order divides m exactly when d divides 10^m−1. First count divisors whose order divides 6.",
        "working": "The key is to count divisors whose order divides 6, then use inclusion-exclusion to retain exact order 6. A divisor d coprime to 10 has the form 3^a·7^b·13^c. The condition ord_d(10) divides m is equivalent to d dividing 10^m−1. Since 10^6−1=3^3·7·11·13·37, there are 4·2·2 choices including d=1, hence 15 with d>1. For m=3, 10^3−1=3^3·37 gives 3 such divisors above 1; for m=2, 10^2−1=3^2·11 gives 2; for m=1, 10−1=3^2 gives 2. Thus the exact-order count is 15−3−2+2=12. The final addition restores the overlap of order 1, and d=1 itself is excluded throughout."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设N=2^5·3^4·7^2·13^2。对于与10互质的d，满足10^k除以d的余数为1的最小正整数k称为10模d的乘法阶。N的因数d>1中，乘法阶恰为6的有多少个？",
        "hint": "乘法阶整除m等价于d整除10^m−1。先数阶整除6的因数，再用容斥排除阶整除3或2的情形。",
        "working": "关键是先统计阶整除6的因数，再用容斥留下阶恰为6的因数。与10互素的因数d只能写成3^a·7^b·13^c。条件ord_d(10)整除m等价于d整除10^m−1。因为10^6−1=3^3·7·11·13·37，包含1时有4·2·2种选择，故d>1的有15个。m=3时，10^3−1=3^3·37，排除1后有3个；m=2时，10^2−1=3^2·11，有2个；m=1时，10−1=3^2，也有2个。因此阶恰为6的数量是15−3−2+2=12。最后加回一次是为了补偿阶为1的交集，整个计数均未包含d=1。"
      }
    }
  },
  {
    "number": 13,
    "answer": "300",
    "tags": [
      "angle-bisector",
      "inscribed-angle",
      "trigonometry"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 삼각형 ABC는 한 원에 내접하고, B를 포함하지 않는 호 AC의 크기는 60°, C를 포함하지 않는 호 AB의 크기는 120°이다. A의 내각 이등분선이 BC와 만나는 점을 D라 할 때, 100(BD/DC)^2의 값을 구하라.",
        "hint": "원주각 정리로 ∠B와 ∠C를 구한 뒤, 사인 법칙과 각의 이등분선 정리를 사용하세요.",
        "working": "핵심은 원주각 정리로 삼각형의 각을 구한 다음, 사인 법칙과 각의 이등분선 정리를 잇는 것이다. 주어진 호 AC의 크기가 60°이므로 ∠ABC=30°이고, 호 AB가 120°이므로 ∠ACB=60°이다. 따라서 ∠A=90°이다. 사인 법칙에서 AB/AC=sin60°/sin30°=√3이다. 각의 이등분선 정리에 의해 BD/DC=AB/AC=√3이므로 100(BD/DC)^2=100·3=300이다. 이 비는 양수이므로 제곱해도 부호 모호성은 없고, 구한 값은 요구된 정수 범위에 든다."
      },
      "en": {
        "prompt": "GFIELD original problem: Triangle ABC is inscribed in a circle. The measure of arc AC not containing B is 60°, and the measure of arc AB not containing C is 120°. The internal angle bisector of A meets BC at D. Find 100(BD/DC)^2.",
        "hint": "Use the inscribed-angle theorem to find angles B and C, then apply the sine rule and the angle-bisector theorem.",
        "working": "The key is to use the inscribed-angle theorem to recover the triangle angles, then combine the sine rule with the angle-bisector theorem. The 60° arc AC gives angle ABC=30°, and the 120° arc AB gives angle ACB=60°, so angle A=90°. By the sine rule, AB/AC=sin 60°/sin 30°=√3. The angle-bisector theorem gives BD/DC=AB/AC=√3. Therefore 100(BD/DC)^2=100·3=300. The ratio is positive, so squaring introduces no sign ambiguity, and the computed value is the required integer."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：三角形ABC内接于一个圆。不含B的弧AC为60°，不含C的弧AB为120°。A的内角平分线与BC交于D。求100(BD/DC)^2。",
        "hint": "先用圆周角定理求出∠B和∠C，再使用正弦定理与角平分线定理。",
        "working": "关键是先用圆周角定理求三角形内角，再结合正弦定理与角平分线定理。弧AC为60°，所以∠ABC=30°；弧AB为120°，所以∠ACB=60°，于是∠A=90°。由正弦定理，AB/AC=sin60°/sin30°=√3。再由角平分线定理，BD/DC=AB/AC=√3。因此100(BD/DC)^2=100·3=300。这个比值为正，平方不会带来符号歧义，所得结果也确为所求整数。"
      }
    }
  },
  {
    "number": 14,
    "answer": "041",
    "tags": [
      "polynomial",
      "vietas-formulas",
      "complex-number",
      "casework"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: 최고차항 계수가 1인 정수 계수 삼차식의 근은 r,z,z̄이고, r은 양의 정수이며 z는 실수가 아니다. 근의 합이 5이고 곱이 12일 때, 가능한 모든 삼차식에서 x의 계수로 나올 수 있는 값들을 모두 더하라.",
        "hint": "비에타 정리로 r이 12의 약수임을 확인하고, 나머지 두 근의 이차식 판별식이 음수인 경우만 남기세요.",
        "working": "핵심은 비에타 정리로 비실수 켤레근의 합과 곱을 나타내고, 판별식으로 경우를 거르는 것이다. 실근 r은 양의 정수이고 곱이 12이므로 r은 1,2,3,4,6,12 중 하나다. 나머지 근의 이차식은 x^2−(5−r)x+12/r이고, 켤레근이 비실수일 조건은 (5−r)^2−48/r<0이다. r=1,2,3,4,6에서는 판별식이 각각 -32,-15,-12,-11,-7로 음수이며, r=12에서는 45로 양수가 되어 제외된다. x의 계수는 12/r+r(5−r)이고 유효한 r에서 16,12,10,7,-4이다. 이 다섯 값을 더하면 41이며, 각 r은 다른 계수를 주므로 중복 계산도 없다."
      },
      "en": {
        "prompt": "GFIELD original problem: A monic cubic with integer coefficients has roots r,z,z̄, where r is a positive integer and z is nonreal. If the sum of the roots is 5 and their product is 12, find the sum of all possible coefficients of x among such cubics.",
        "hint": "Use Vieta to restrict r to divisors of 12, then keep only cases where the quadratic for the conjugate pair has negative discriminant.",
        "working": "The key is to express the conjugate pair’s sum and product by Vieta, then filter cases with the discriminant. The real root r is a positive integer and divides the product 12, so r is 1,2,3,4,6, or 12. The quadratic for the other roots is x^2−(5−r)x+12/r; the pair is nonreal exactly when (5−r)^2−48/r<0. For r=1,2,3,4,6 the discriminants are -32,-15,-12,-11,-7, while r=12 gives 45 and is rejected. The coefficient of x is 12/r+r(5−r), yielding 16,12,10,7,-4 in the valid cases. Their sum is 41, and distinct r values give distinct coefficients, so none is counted twice."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：一个首一整系数三次多项式的根为r、z、z̄，其中r是正整数，z是非实数。若根的和为5、乘积为12，求所有这类多项式中x的系数所有可能值之和。",
        "hint": "用韦达定理把r限制为12的正因数，再只保留共轭根对应二次式判别式为负的情况。",
        "working": "关键是用韦达定理表示共轭根的和与积，再用判别式筛选情况。实根r是正整数，且因根的乘积为12而整除12，因此r只能是1、2、3、4、6、12。其余两根对应的二次式为x^2−(5−r)x+12/r；它们非实共轭的条件是(5−r)^2−48/r<0。r=1、2、3、4、6时判别式依次为-32、-15、-12、-11、-7；r=12时判别式为45，故排除。x的系数为12/r+r(5−r)，有效情形下依次是16、12、10、7、-4。总和为41，而且不同r产生不同系数，因此没有重复计数。"
      }
    }
  },
  {
    "number": 15,
    "answer": "070",
    "tags": [
      "circumcircle-circumcenter-and-circumradius",
      "transformation",
      "vector"
    ],
    "version": {
      "ko": {
        "prompt": "지필드 창작 문제: A=(0,0), B=(6,0), C=(0,8)인 삼각형의 각 꼭짓점 위치벡터 v=(x,y)에 변환 T(x,y)=(1,-2)+2(-y,x)를 적용한다. 변환된 삼각형의 외심 O'=(x_O,y_O)와 외접원의 반지름 R'에 대해 10(x_O+y_O+R')의 값을 구하라.",
        "hint": "벡터 변환이 회전, 확대, 평행이동의 합성임을 이용하고, 직각삼각형의 외심은 빗변의 중점임을 기억하세요.",
        "working": "핵심은 벡터 변환이 회전과 평행이동에 확대를 결합한 것이어서 길이와 직각을 어떻게 바꾸는지 보는 것이다. 원래 삼각형은 A에서 직각이고 AB=6, AC=8이므로 BC=10이다. 직각삼각형의 외심은 빗변의 중점이어서 원래 외심은 (3,4), 반지름은 5다. T(v)=(1,-2)+2(-v_y,v_x)는 90° 회전, 2배 확대, 평행이동의 합성이다. 따라서 변환된 삼각형은 여전히 직각이고 빗변은 20, 외심은 변환된 빗변 끝점 (1,10),(-15,-2)의 중점 (-7,4), 반지름은 10이다. 그러므로 10(x_O+y_O+R)=10(-7+4+10)=70이다."
      },
      "en": {
        "prompt": "GFIELD original problem: Let A=(0,0), B=(6,0), C=(0,8). Apply T(x,y)=(1,-2)+2(-y,x) to the position vector of each vertex. If the image triangle has circumcenter O'=(x_O,y_O) and circumradius R', find 10(x_O+y_O+R').",
        "hint": "View the vector map as a rotation, dilation, and translation. The circumcenter of a right triangle is the midpoint of its hypotenuse.",
        "working": "The key is to read the vector map as a rotation, dilation, and translation, tracking how it changes lengths and right angles. The original triangle is right at A, with legs 6 and 8, so BC=10; its circumcenter is the hypotenuse midpoint (3,4) and its radius is 5. The map T(v)=(1,-2)+2(-v_y,v_x) rotates by 90°, doubles lengths, and translates, so the image remains right and its hypotenuse has length 20. The image endpoints are (1,10) and (-15,-2), whose midpoint is O=(-7,4); its circumradius is 10. Hence 10(x_O+y_O+R)=10(-7+4+10)=70. The right-triangle midpoint fact also verifies the stated center."
      },
      "zh-Hans": {
        "prompt": "GFIELD原创题：设A=(0,0)、B=(6,0)、C=(0,8)，对每个顶点的位置向量应用变换T(x,y)=(1,-2)+2(-y,x)。若变换后三角形的外心为O'=(x_O,y_O)，外接圆半径为R'，求10(x_O+y_O+R')。",
        "hint": "把向量变换看成旋转、放大和平移的复合，并利用直角三角形的外心是斜边中点。",
        "working": "关键是把向量变换看成旋转、放大和平移的复合，并追踪长度与直角的变化。原三角形在A处直角，两直角边长为6和8，所以BC=10；其外心是斜边中点(3,4)，半径为5。变换T(v)=(1,-2)+2(-v_y,v_x)先旋转90°、长度放大2倍，再平移，因此像仍为直角三角形，斜边长20。像的斜边端点是(1,10)和(-15,-2)，中点即外心O=(-7,4)，外接圆半径R=10。因此10(x_O+y_O+R)=10(-7+4+10)=70。直角三角形斜边中点定理也验证了该外心。"
      }
    }
  }
];
  const bank = Object.freeze(Object.fromEntries(items.map(item => [item.number, Object.freeze(item)])));
  function forPaper(program, year, form) {
    if (program === 'aime' && Number(year) === 2020 && String(form || '').toUpperCase() === 'I') return bank;
    return previous?.forPaper(program, year, form) || null;
  }
  const api = Object.freeze({ forPaper });
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GFIELDAMCItemPractice = api;
})(typeof window !== 'undefined' ? window : globalThis);
