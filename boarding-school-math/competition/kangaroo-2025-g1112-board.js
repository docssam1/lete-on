(function (window) {
  "use strict";

  const practiceBank = window.GFIELDKangarooPaperPractice;
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  // Coordinates are read from the 986-pixel rendering of the official US paper.
  const pt = value => Number((value * 612 / 986).toFixed(2));
  const path = (...points) => points.map(([x,y], i) => `${i ? "L" : "M"}${pt(x)} ${pt(y)}`).join(" ");
  const box = (x,y,r,b) => path([x,y],[r,y],[r,b],[x,b],[x,y]);
  const line = (x,r,y) => path([x,y],[r,y]);
  const ring = (x,y,r=7) => path(...[0,1,2,3,4,5,6,7,8].map(n => [x + r*Math.cos(n*Math.PI/4),y + r*Math.sin(n*Math.PI/4)]));
  const label = (text,x,y) => ({text,x:pt(x),y:pt(y)});
  const math = text => text.match(/\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu).map(token => {
    if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
    if (/^[A-Za-z]+$/u.test(token)) return `<mi>${token}</mi>`;
    return `<mo>${{ "<": "&lt;", ">": "&gt;" }[token] || token}</mo>`;
  }).join("");
  const quotient = (n,d) => `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`;
  const frac = (n,d) => quotient(math(n),math(d));
  const raised = (n,d) => `<msup><mrow>${n}</mrow><mrow>${math(d)}</mrow></msup>`;
  const power = (n,d) => raised(math(n),d);
  const root = inner => `<msqrt><mrow>${inner}</mrow></msqrt>`;
  const table = (caption,columns,rows,marked=[]) => ({caption,columns,rows,marked});
  const step = (title,text,marks,eq=[],crop,lines,labels) => ({
    title,text,marks,math:eq,showOnlyStepMath:true,
    ...(crop && {crop:crop.map(pt)}), ...(lines && {table:lines}), ...(labels && {labels})
  });
  const lessons = {};
  function add(number,frame,steps) {
    const practice = practiceBank.referenceFor(2025,"11-12",number);
    lessons[number] = {
      title:practice.title, hint:practice.hint, page:practiceBank.sourcePageFor(2025,"11-12",number),
      crop:frame.map(pt), steps, practice:{
        question:practice.prompt, answer:String(practice.answer), solution:practice.solution, hint:practice.hint
      }
    };
  }

  const choice = (x,y) => ring(x,y,13);
  const arrow = (a,b) => {
    const angle = Math.atan2(b[1]-a[1], b[0]-a[0]);
    const tip = offset => [b[0]-9*Math.cos(angle+offset),b[1]-9*Math.sin(angle+offset)];
    return [path(a,b),path(tip(-0.5),b,tip(0.5))];
  };

  add(1,[54,358,433,117],[
    step(tr("다음 제곱의 밑","Find the next square's base","确定下一个平方数的底数"),
      tr("2025가 45의 제곱이므로 그다음 제곱수는 46의 제곱입니다.","2025 is the square of 45. The next perfect square is the square of 46.","2025是45的平方，下一个完全平方数是46的平方。"),
      [box(392,365,483,390)], [power("45","2")+math("→")+power("46","2")]),
    step(tr("제곱의 차 계산","Factor the difference of squares","用平方差求间隔"),
      tr("두 제곱의 차는 밑의 차와 합을 곱한 값입니다. 1×91이므로 91년입니다.","The difference of squares is the difference of the bases times their sum. This gives 1×91, or 91 years.","平方差等于两底数的差乘它们的和。1×91＝91，所以相隔91年。"),
      [box(155,445,214,469)], [power("46","2")+math("−")+power("45","2"),math("(46−45)(46+45)=91")])
  ]);
  const crack=[354,506,132,169];
  add(2,[54,508,432,240],[
    step(tr("선을 멈추게 한 금이 먼저","Find which crack was already there","挡住另一条裂纹的先出现"),
      tr("A에서 오른쪽 위로 간 금은 D의 금에 닿아 멈춥니다. C에서 왼쪽 위로 간 금은 A의 금에서 멈춥니다. 따라서 D, A, C 순입니다.","A's upper-right crack stops at D's crack. C's upper-left crack stops at A's. So D comes before A, which comes before C.","A向右上的裂纹在D的裂纹处停止；C向左上的裂纹在A的裂纹处停止，所以先D，再A，后C。"),
      [path([423,517],[448,543],[480,576]),path([372,598],[408,560],[430,526]),path([458,601],[398,574]),ring(430,526,6),ring(397,573,6)],
      [math("D→A→C")],crack),
    step(tr("B와 E의 끝까지 이어 추적","Trace the stops of B and E","继续追踪B与E的停点"),
      tr("B에서 위로 간 금은 C에서 나온 금에 걸립니다. E에서 왼쪽으로 간 금은 B에서 나온 금에 걸립니다. 순서는 D, A, C, B, E입니다.","The upward crack from B stops at one from C. The crack from E to the left stops at one from B. The full order is D, A, C, B, E.","B向上的裂纹碰到C的裂纹，E向左的裂纹碰到B的裂纹。顺序是D、A、C、B、E。"),
      [path([403,662],[399,627],[408,579]),path([461,619],[425,645],[402,651]),ring(408,579,6),ring(402,651,6)],
      [math("D→A→C→B→E")],crack)
  ]);
  add(3,[54,782,431,128],[
    step(tr("세 색의 수를 전체에서 찾기","Use complements for three colours","从总数还原三种颜色数量"),
      tr("초록이 아닌 공이 17개라 초록은 3개입니다. 같은 방법으로 검정은 5개, 노랑은 8개입니다.","There are 17 non-green balls, so 3 are green. Likewise there are 5 black and 8 yellow balls.","不是绿色的有17个，所以绿色3个。同理，黑色5个，黄色8个。"),
      [line(62,484,826),line(58,483,848)], [math("20−17=3"),math("20−15=5"),math("20−12=8")]),
    step(tr("남은 한 색의 수","Count the remaining colour","求剩下一种颜色的数量"),
      tr("세 색의 공 16개를 전체 20개에서 빼면 파랑은 4개입니다.","The three colours total 16. Subtract them from 20 to get 4 blue balls.","三种颜色共有16个，从20中减去16，得到4个蓝球。"),
      [box(316,879,363,905)], [math("20−(3+5+8)=4")])
  ]);
  add(4,[54,943,432,176],[
    step(tr("888을 900에서 빼어 나타내기","Rewrite 888 as 900 minus 12","把888写成900减12"),
      tr("88에 900을 곱한 뒤 88의 12배를 빼면 원래 곱을 얻습니다.","Multiply 88 by 900, then subtract 12 lots of 88 to get the requested product.","先算88乘900，再减去12个88，就得到所求乘积。"),
      [line(348,420,966)], [math("88×900=79200"),math("88×12=1056")]),
    step(tr("곱이 속한 범위","Locate the product between the bounds","判断乘积所在区间"),
      tr("곱은 78144입니다. 8888보다 크고 88888보다 작습니다.","The product is 78144. It is greater than 8888 and less than 88888.","乘积为78144，大于8888，小于88888。"),
      [box(72,1060,305,1089)], [math("8888<78144<88888")])
  ]);
  add(5,[497,322,434,84],[
    step(tr("16을 4의 제곱으로 쓰기","Write 16 as the square of 4","把16写成4的平方"),
      tr("16의 16제곱은 4의 16제곱을 제곱한 값입니다.","The sixteenth power of 16 is the square of the sixteenth power of 4.","16的16次幂等于4的16次幂的平方。"),
      [box(497,341,546,366)], [power("16","16")+math("=")+raised(math("(")+power("4","2")+math(")"),"16")+math("=")+raised(math("(")+power("4","16")+math(")"),"2")]),
    step(tr("양의 제곱근 구하기","Take the positive square root","取算术平方根"),
      tr("4의 16제곱은 양수이므로 그 제곱을 제곱근으로 되돌리면 4의 16제곱입니다.","The sixteenth power of 4 is positive, so taking the square root of its square returns that power.","4的16次幂是正数，所以它的平方开算术平方根后，仍是4的16次幂。"),
      [box(674,371,742,400)], [root(power("16","16"))+math("=")+power("4","16")])
  ]);
  const dots=[520,488,269,91];
  add(6,[497,427,434,190],[
    step(tr("가운데 줄과 서로 같은 위아래 줄","Separate the middle and paired rows","分开中间行与上下成对的行"),
      tr("셋째 그림의 가운데에는 8점, 양쪽에는 2·4·6점인 줄이 하나씩 있습니다. 다음 그림마다 바깥의 대칭 줄과 가운데 개수가 함께 늘어납니다.","The third figure has 8 dots across its middle, with rows of 2, 4 and 6 on each side. Each step adds another pair of rows and increases the middle by two.","第三图中间有8点，上下各有2、4、6点三行。每前进一图，多一对行，中间也多两点。"),
      [box(696,525,786,538),line(730,751,491),line(730,751,573)], [math("8+2(2+4+6)=32")],dots),
    step(tr("다섯째 그림의 점을 줄별로 합하기","Add the rows of the fifth figure","逐行相加第五图的点"),
      tr("다섯째의 가운데는 12점입니다. 2·4·6·8·10점의 줄을 위아래에서 각각 한 번 세어 합하면 72점입니다.","The fifth middle row contains 12. Add a row of 2, 4, 6, 8 and 10 on either side for 72 dots.","第五图中间12点。上下各有2、4、6、8、10点的行，共72点。"),
      [box(514,585,568,608)], [math("12+2(2+4+6+8+10)=72")])
  ]);
  add(7,[497,634,434,161],[
    step(tr("11 양쪽의 제곱수","Bound 11 by useful squares","用平方数夹住11"),
      tr("11은 9와 36 사이이므로 제곱근은 3과 6 사이입니다. 두 끝을 3의 배수로 고르면 다음 계산이 간단합니다.","11 lies between 9 and 36, so its square root lies between 3 and 6. These bounds are convenient multiples of 3.","11在9和36之间，平方根在3和6之间。两个端点是3的倍数，便于下一步。"),
      [box(499,656,535,682)], [math("9<11<36"),math("3<")+root(math("11"))+math("<6")]),
    step(tr("수직선에서 3으로 나누기","Divide all three quantities by three","在不等式中同除以3"),
      tr("3으로 나누면 x는 1보다 크고 2보다 작습니다.","Divide by 3 to obtain x strictly between 1 and 2.","同除以3，得到x在1和2之间。"),
      [box(730,712,897,735)], [math("1<")+quotient(root(math("11")),math("3"))+math("<2")])
  ]);
  add(8,[497,815,433,161],[
    step(tr("묶음값에서 개당 가격으로","Go from pack price to unit price","由包价求单价"),
      tr("한 묶음 값이 P라면 전에는 한 개 P/5, 바뀐 뒤에는 P/4입니다.","With pack price P, the old unit price is P/5 and the new one is P/4.","设一包价格为P，原单价是P/5，新单价是P/4。"),
      [line(676,925,855),line(499,911,878)], [frac("P","5")+math("→")+frac("P","4")]),
    step(tr("이전 단가 기준의 증가율","Find the increase relative to the old price","以原单价为基准求涨幅"),
      tr("새 가격을 이전 가격으로 나누면 5/4입니다. 원래의 1을 빼면 1/4, 곧 25%가 올랐습니다.","The new price divided by the old is 5/4. Subtract 1 to get 1/4, a 25% rise.","新单价除以原单价等于5/4。减去1得1/4，所以上涨25%。"),
      [box(797,919,894,946)], [frac("5","4")+math("−1=")+frac("1","4")+math("=25%")])
  ]);
  const distanceGrid=[820,1002,116,110];
  add(9,[497,999,435,126],[
    step(tr("같은 거리 쌍부터 찾기","Find duplicated lengths","先找出相等的距离"),
      tr("AB와 CD는 모두 한 칸이라 둘 중 하나의 선분을 없애야 합니다. AC, BD, DE의 거리 제곱은 모두 5입니다. D를 남기면 점 하나를 빼도 이 세 길이 중 둘이 남습니다.","AB and CD both have length 1, so one must disappear. AC, BD and DE all have squared length 5. Keeping D and deleting one other point leaves at least two of those three segments.","AB与CD同长1格，必须去掉其中一条。AC、BD、DE的长度平方都是5。保留D而只去掉一个其他点，三条中至少还留两条。"),
      [path([842,1020],[870,1020]),path([898,1047],[898,1075]),path([842,1020],[898,1047]),path([870,1020],[898,1075],[842,1102])],
      [math("AB²=CD²=1"),math("AC²=BD²=DE²=5")],distanceGrid),
    step(tr("D를 빼고 여섯 거리 다시 확인","Check all six lengths with D removed","去掉D后核对六种距离"),
      tr("A·B·C·E 사이 여섯 거리의 제곱은 1, 2, 5, 8, 9, 10입니다. 모두 달라서 D를 빼면 됩니다.","The six squared distances among A, B, C and E are 1, 2, 5, 8, 9 and 10. All are distinct, so remove D.","A、B、C、E两两距离的平方是1、2、5、8、9、10，互不相同，因此去掉D。"),
      [path([892,1069],[904,1081]),path([892,1081],[904,1069]),path([842,1020],[870,1020],[898,1047],[842,1102],[842,1020])],
      [math("1,2,5,8,9,10")],distanceGrid)
  ]);
  add(10,[54,91,431,536],[
    step(tr("가로와 세로에서 홀수 띠 고르기","Select the odd-digit strips in each direction","两个方向分别选奇数位的条带"),
      tr("x와 y에서 첫 소수 자리가 1·3·5·7·9인 구간만 허용합니다. 각 축의 10개 구간 중 하나씩 건너 다섯 개입니다.","In each direction only intervals with first decimal digit 1, 3, 5, 7 or 9 qualify. These are five alternating intervals.","横坐标和纵坐标的小数第一位只能是1、3、5、7、9。每轴十段中隔一段选一段，共五段。"),
      [line(129,295,158),line(57,483,181)], [math("1,3,5,7,9")], [56,93,429,108]),
    step(tr("두 조건이 겹치는 작은 칸","Keep only intersections of the strips","只保留两类条带相交的小格"),
      tr("가로의 다섯 구간과 세로의 다섯 구간이 만나는 25칸을 칠합니다. 각 방향에서 칠하지 않은 띠가 끼어 있는 그림 E입니다.","The five horizontal and five vertical strips intersect in 25 painted cells, separated by gaps in both directions. That is E.","横竖各五条带产生25个涂色小格，两个方向都有空白条带隔开，所以是E。"),
      [box(134,510,220,594),box(153,528,165,540),box(172,546,184,558)], [math("5×5=25")], [73,489,174,134])
  ]);
  const discs=[81,779,387,141];
  add(11,[54,678,432,306],[
    step(tr("두 원씩 묶어 합의 상한","Bound the sum using two pairs","把圆盘分成两对求上界"),
      tr("첫째와 둘째의 중심 거리는 1, 셋째와 넷째의 중심 거리는 3입니다. 반지름의 각 쌍 합은 그 거리 이하라서 전체는 4 이하입니다.","The first pair of centres are one unit apart and the last pair three units apart. Each sum of radii is at most its gap, so the total is at most 4.","前两个圆心相距1，后两个相距3。每组半径和不超过圆心距，故总和至多4。"),
      [path([123,843],[123,835],[168,835],[168,843]),path([260,844],[260,835],[397,835],[397,844])],
      [math("r₁+r₂≤1"),math("r₃+r₄≤3")],discs),
    step(tr("가운데 원도 겹치지 않는 배치","Attain the bound without overlap","给出达到上界且不重叠的排法"),
      tr("반지름을 1/2, 1/2, 3/2, 3/2로 두면 이웃한 합은 차례로 1, 2, 3입니다. 모든 이웃이 접하고 전체 합이 4입니다.","Choose radii 1/2, 1/2, 3/2 and 3/2. The neighbouring sums are 1, 2 and 3, exactly their gaps. The total is 4.","半径取1/2、1/2、3/2、3/2。相邻半径和依次为1、2、3，恰等于圆心距，总和为4。"),
      [ring(123,850,5),ring(169,850,5),ring(260,850,5),ring(397,850,5)], [math("1+3=4")],discs)
  ]);
  add(12,[54,990,431,162],[
    step(tr("두 배수 조건을 동시에 만족하는 수","Count required common multiples","求至少需要几个公倍数"),
      tr("두 집합의 개수 합은 12개인데 전체는 10개입니다. 따라서 둘 다 만족하는 수가 최소 2개, 즉 35의 배수가 최소 두 개 필요합니다.","The two sets have 12 memberships among only 10 numbers. At least two numbers must belong to both sets, so at least two multiples of 35 are required.","两组共计12次，而总数只有10，故至少两个数同时属于两组，即至少两个35的倍数。"),
      [line(66,477,1031)], [math("5+7−10=2"),math("5×7=35")]),
    step(tr("70에서 조건을 실제로 만족시키기","Construct a set with largest value 70","验证最大数70可以达到"),
      tr("공통인 35·70에 5·10·15와 7·14·21·28·42를 더합니다. 5의 배수 다섯, 7의 배수 일곱인 열 수가 되고 최대는 70입니다. 따라서 ‘다른 값’ E입니다.","Use 35 and 70, add 5, 10, 15 and 7, 14, 21, 28, 42. This gives ten numbers, five divisible by 5 and seven by 7. The maximum is 70, so E.","用35、70，再加5、10、15与7、14、21、28、42。共十个数，符合两个计数，最大70，故选E。"),
      [box(76,1121,211,1146)], [math("35,70"),math("3+2+5=10")])
  ]);
  const map=[569,259,280,227];
  add(13,[497,92,433,456],[
    step(tr("두 학교까지 거리가 같은 경계","Use the perpendicular bisector between schools","把校区边界看作垂直平分线"),
      tr("경계의 양쪽 학교는 경계선에 대해 대칭입니다. D(9,1)를 D·B의 경계 x＝6에 대칭이동하면 B(3,1)입니다.","Schools on opposite sides of their common boundary are mirror images. Reflect D(9,1) over x＝6 to get B(3,1).","相邻两校关于共同边界对称。把D(9,1)关于x＝6反射，得B(3,1)。"),
      [path([738,459],[738,366]),...arrow([807,436],[669,436]),ring(669,436,6)], [],map,null,[label("B",655,453)]),
    step(tr("B에서 C로, C에서 A로","Reflect from B to C, then C to A","从B反射到C，再到A"),
      tr("B(3,1)를 y＝4에 대칭이동하면 C(3,7)입니다. 이를 C·A의 경계 x＋y＝8에 대칭이동하면 A(1,5)입니다.","Reflect B(3,1) in y＝4 to get C(3,7). Reflect C in the boundary x＋y＝8 to get A(1,5).","把B(3,1)关于y＝4对称，得C(3,7)。再关于C与A的边界x＋y＝8对称，得A(1,5)。"),
      [...arrow([669,436],[669,299]),path([602,277],[692,367]),...arrow([669,299],[624,345]),ring(624,345,6)], [math("(3,1)→(3,7)→(1,5)")],map)
  ]);
  const sector=[635,693,155,192];
  add(14,[497,591,433,365],[
    step(tr("두 도형의 공통 부분 더하기","Add back the shared region","把重叠部分加回两图"),
      tr("부채꼴과 삼각형에서 서로 겹치지 않은 두 색칠 영역의 넓이가 같습니다. 양쪽에 공통 영역을 더하면 전체 넓이도 같습니다.","The two shaded parts outside the shared region have equal area. Adding the shared area to each shows the whole sector and the triangle have equal area.","扇形和三角形各自未重叠的阴影面积相等。两边加上重叠面积，整个扇形和三角形的面积也相等。"),
      [path([666,858],[756,722],[756,858],[666,858]),path([666,858],[669,835],[679,813],[693,795],[720,775],[755,767])],
      [],sector),
    step(tr("넓이 식으로 OR 구하기","Equate the areas to solve for OR","用面积等式求OR"),
      tr("4분원은 πr²/4, 삼각형은 r×OR/2입니다. 두 값을 같게 놓고 r로 나누면 OR＝πr/2입니다.","The quarter circle has area πr²/4 and the triangle r×OR/2. Equating and cancelling gives OR＝πr/2.","四分之一圆的面积为πr²/4，三角形面积为r×OR/2。令两者相等并约去r，得OR＝πr/2。"),
      [path([666,858],[756,858],[756,722]),box(746,846,756,857)],
      [frac("πr²","4")+math("=")+frac("r×OR","2"),math("OR=")+frac("πr","2")],sector)
  ]);
  add(15,[497,1001,432,153],[
    step(tr("세 번 제곱하여 근호 없애기","Square three times to remove the radicals","平方三次去掉三层根号"),
      tr("주어진 값을 m이라 하면 두 번 제곱했을 때 12√N, 세 번째 제곱했을 때 144N입니다.","Call the expression m. Squaring twice gives 12√N, and squaring a third time gives 144N.","设根式的值为m。平方两次得到12√N，再平方一次得到144N。"),
      [box(499,1025,588,1066)],
      [power("m","4")+math("=12")+root(math("N")),power("m","8")+math("=")+power("2","4")+math("×")+power("3","2")+math("×N")]),
    step(tr("소인수 지수를 8의 배수로 맞추기","Make the prime exponents multiples of eight","令质因数指数成为8的倍数"),
      tr("m이 정수라면 m⁸의 소인수 지수는 8의 배수입니다. N에는 최소 2의 네제곱과 3의 여섯제곱이 들어가야 하므로 그 곱이 답입니다.","Every prime exponent in m⁸ is a multiple of 8. The least N adds four powers of 2 and six of 3, and no other factors are needed.","m⁸中各质因数指数都是8的倍数。最小的N需补4个2、6个3，无需其他因数。"),
      [box(657,1101,874,1128)], [math("N=")+power("2","4")+math("×")+power("3","6")])
  ]);
  const chess=[177,226,190,187];
  add(16,[54,90,432,365],[
    step(tr("짝수 번 뒤에는 원래 칸 색","Track the colour after an even number of steps","偶数步后回到原来的格色"),
      tr("한 번마다 칸 색이 바뀝니다. 100번 뒤에는 모든 캥거루가 자기 출발 색에 있습니다. 처음 두 색 모두에 있었으므로 최소 두 칸은 차 있습니다.","Every jump switches colour. After 100 jumps all kangaroos are on the colour they started on. Both colours must still be occupied.","每跳一步都换色。100步后，每只袋鼠所在的格色和起点一样。两种颜色都必须有袋鼠。"),
      [box(188,238,228,279),box(230,238,269,279),...arrow([205,257],[250,257])], [math("16−2=14")],chess),
    step(tr("색마다 한 칸에 모이는 방법","Reach one destination per colour","让每种颜色只占一个格子"),
      tr("맨 위의 이웃한 두 칸을 목적지로 잡습니다. 같은 색 사이의 최단 거리인 짝수 번 점프로 이동한 뒤, 남은 짝수 횟수는 두 칸을 왕복하여 채웁니다. 14칸을 비울 수 있습니다.","Choose the two adjacent top-left cells as destinations. Reach the one of the same colour by an even shortest route, then spend the remaining even number of jumps going back and forth. Fourteen cells can be empty.","把左上相邻两格作为终点。沿偶数步的最短路径到同色终点，剩下的偶数步用往返补齐。可空出14格。"),
      [path([333,388],[205,388],[205,258]),path([291,388],[250,388],[250,258]),ring(205,258,10),ring(250,258,10)], [],chess)
  ]);
  add(17,[54,490,432,225],[
    step(tr("짝수와 자릿수 합을 따로 보기","Apply the rules for two and nine","分别用2和9的整除规则"),
      tr("끝자리 N은 0이 아닌 짝수입니다. 자릿수 합 3N＋9가 9의 배수여야 합니다.","The units digit N is even and nonzero. The digit sum 3N＋9 must be a multiple of 9.","个位N为非零偶数。各位数字和3N＋9必须是9的倍数。"),
      [box(269,490,339,514)], [math("N∈{2,4,6,8}"),math("3N+9")]),
    step(tr("두 조건의 공통 숫자","Intersect the two digit conditions","找同时满足两条件的数字"),
      tr("3N＋9가 9의 배수라면 N은 3의 배수입니다. 가능한 3·6·9 중 짝수는 6뿐이므로 한 가지입니다.","If 3N＋9 is a multiple of 9, N is a multiple of 3. Of 3, 6 and 9, only 6 is even. There is one choice.","若3N＋9是9的倍数，N须是3的倍数。3、6、9中只有6是偶数，所以只有一种。"),
      [box(75,568,374,595)], [math("N=6")])
  ]);
  const graph=[133,796,279,218];
  add(18,[54,744,432,401],[
    step(tr("네 항에서 두 인수 찾기","Group the four terms into two factors","把四项分解为两个因式"),
      tr("항을 묶으면 a(b−c)−d(b−c)입니다. 따라서 두 인수는 a−d와 b−c입니다.","Group the terms as a(b−c)−d(b−c). The two factors are a−d and b−c.","分组得a(b−c)−d(b−c)，因式是a−d与b−c。"),
      [line(182,406,1047)], [math("ab+cd−ac−bd"),math("=(a−d)(b−c)")], [55,1017,426,41]),
    step(tr("기울기와 y절편의 부호","Read slopes and intercept signs","从图上判断斜率和截距的符号"),
      tr("증가하는 직선의 a와 b는 양수이고, 감소하는 직선의 c와 d는 음수입니다. 두 인수가 모두 양수라 식도 양수입니다.","The rising line has positive a and b; the falling line has negative c and d. Both factors are positive, so their product is positive.","上升直线的a、b为正，下降直线的c、d为负。两个因式均为正，乘积也为正。"),
      [path([143,971],[314,830]),path([142,871],[300,999]),ring(228,900,7),ring(228,942,7)],
      [math("a−d>0"),math("b−c>0")],graph)
  ]);
  const circles=[824,92,108,111];
  add(19,[497,91,435,135],[
    step(tr("큰 반지름을 직각삼각형에 넣기","Place the large radius in a right triangle","把大半径放入直角三角形"),
      tr("검은 반원의 반지름을 r라 두면, 큰 원 중심에서 검은 반원 오른쪽 끝까지 가로 2r, 세로 r입니다. 빗변이 큰 반지름 R입니다.","Let r be the black semicircle radius. From the large centre to its right endpoint the offsets are 2r across and r up. The hypotenuse is the large radius R.","设黑色半圆半径为r。从大圆心到黑半圆右端，横向2r、竖向r，斜边为大半径R。"),
      [path([832,192],[913,192],[913,151],[832,192]),path([906,192],[906,185],[913,185])], [math("R²=(2r)²+r²=5r²")],circles,null,[label("2r",871,200),label("r",919,176)]),
    step(tr("반원과 사분원의 넓이비","Compare the two sector areas","比较半圆与四分之一圆的面积"),
      tr("큰 사분원은 πR²/4, 검은 반원은 πr²/2입니다. 두 넓이의 비가 5/2이므로 12 cm²를 5/2배 하면 30 cm²입니다.","The large quarter circle has area πR²/4 and the black semicircle πr²/2. The ratio is 5/2, so 12 cm² scales to 30 cm².","大四分之一圆面积是πR²/4，黑半圆是πr²/2。面积比为5/2，所以12平方厘米变为30平方厘米。"),
      [path([832,192],[913,151]),path([832,151],[913,151])], [math("12×")+frac("5","2")+math("=30")],circles)
  ]);
  add(20,[497,268,433,176],[
    step(tr("지름의 비를 세제곱","Cube the diameter ratio","把直径比立方"),
      tr("새 지름 15 cm는 원래 30 cm의 절반입니다. 실은 구 모양이므로 부피는 원래의 (1/2)³인 1/8만 남았습니다.","The diameter halves from 30 to 15 cm. A spherical ball scales by the cube of its diameter factor, leaving 1/8 of its volume.","直径从30厘米减半到15厘米。毛线球体积按直径比的立方变化，还剩1/8。"),
      [line(715,836,326),line(601,852,370)], [frac("15","30")+math("=")+frac("1","2"),frac("1","8")]),
    step(tr("사용량 7몫을 1몫으로","Scale seven used shares to one remaining","由已用七份求剩余一份"),
      tr("전체의 7/8로 70개를 만들었습니다. 남은 1/8로는 70÷7＝10개를 더 만들 수 있습니다.","Seven eighths made 70 socks. The remaining eighth makes 70÷7＝10 more.","已用七份做了70只袜子，剩余一份还能做70÷7＝10只。"),
      [box(838,410,896,435)], [math("70÷7=10")])
  ]);
  const chalkboard=[585,682,251,155];
  add(21,[497,525,433,415],[
    step(tr("두 번 적용하면 각각 두 배","Two rounds double the pair","两轮以后两个数都加倍"),
      tr("큰 수를 a, 작은 수를 b라 하면 첫 결과는 a＋b와 a−b입니다. 두 번째 합은 2a, 차는 2b입니다.","Starting with a≥b, the first step gives a＋b and a−b. Their sum is 2a and their positive difference is 2b.","设a≥b。第一轮得a＋b和a−b；第二轮把它们加起来得2a，相减得2b。"),
      [box(616,761,706,800),box(722,724,806,762)], [math("(a+b)+(a−b)=2a"),math("(a+b)−(a−b)=2b")],chalkboard),
    step(tr("50번을 25쌍으로 묶기","Group 50 steps into 25 pairs","把50轮分成25组"),
      tr("두 번마다 3과 5가 각각 두 배가 됩니다. 25쌍을 거치면 각각 2의 25제곱을 곱한 값입니다.","Each pair of steps doubles both entries. After 25 pairs, 3 and 5 have each been multiplied by 2 to the power 25.","每两轮两个数都加倍。25组后，3和5都乘以2的25次幂。"),
      [box(728,882,893,916)], [math("3×")+power("2","25")+math(",5×")+power("2","25")], [513,854,409,86])
  ]);
  add(22,[497,982,433,156],[
    step(tr("남은 비율을 가능한 작게","Minimise the fraction that remains","把剩下的比例降到最小"),
      tr("두 자리 수 10a＋b에서 끝자리를 지우면 a가 남습니다. 남는 비율은 1/(10＋b/a)이므로 b/a가 가장 클 때 감소율이 가장 큽니다.","From 10a＋b only a remains. The remaining fraction is 1/(10＋b/a), so the decrease is greatest when b/a is largest.","从10a＋b删去个位只剩a。剩下的比例为1/(10＋b/a)，所以b/a最大时减少率最大。"),
      [line(531,881,1024)], [frac("a","10a+b")+math("=")+quotient(math("1"),math("10+")+frac("b","a"))]),
    step(tr("19에서 1로 바뀔 때","Compute the drop from 19 to 1","计算19减少到1的比例"),
      tr("a＝1, b＝9이면 b/a가 최대입니다. 감소율은 18/19≈94.74%이므로 보기에서는 95%가 가장 가깝습니다.","The maximum b/a occurs at a＝1 and b＝9. The decrease is 18/19≈94.74%, closest to 95%.","a＝1、b＝9时b/a最大。减少率为18/19≈94.74%，选项中最接近95%。"),
      [box(759,1102,819,1131)], [frac("18","19")+math("≈94.74%")])
  ]);
  const tableSeats=[282,90,203,184];
  add(23,[54,90,432,304],[
    step(tr("진실인 ‘예’는 정확히 두 개","Exactly two true yes answers","真实的‘是’恰好有两个"),
      tr("열쇠를 가진 사람의 양옆 두 사람만 실제로 ‘예’에 해당합니다. 원 모둠이 참말이면 네모의 답을 뒤집어 B·D·E·F 네 개가 되어 불가능합니다.","Only the holder's two neighbours can truthfully say yes. If circles are truthful, flip the square replies: B, D, E and F would all be true yes answers, which is impossible.","只有钥匙持有者的两个邻座能如实答‘是’。若圆形组说真话，翻转方形组后B、D、E、F四人都应答‘是’，不可能。"),
      [ring(346,115,15),ring(346,254,15),box(451,169,482,201),box(410,239,443,271)],
      [math("4≠2")],tableSeats),
    step(tr("참인 두 ‘예’의 공통 이웃","Find the shared neighbour of the two yes answers","找两个真实‘是’的共同邻座"),
      tr("네모가 참말이라면 원의 답만 뒤집어 A와 C가 ‘예’입니다. 두 사람의 공통 이웃은 B이므로 B가 열쇠를 갖습니다.","If squares are truthful, flip only the circle replies. The true yes answers are A and C, whose common neighbour is B.","若方形组说真话，只翻转圆形组。真实答‘是’的是A和C，两人的共同邻座B有钥匙。"),
      [ring(339,185,8),ring(411,146,8),ring(363,146,9),path([339,185],[363,146],[411,146])],
      [math("A→B←C")],tableSeats)
  ]);
  add(24,[54,406,432,216],[
    step(tr("돌아서는 순간의 간격과 만나는 곳","Find the gap and the meeting point","求掉头时的距离和相遇点"),
      tr("20분 뒤 줄리아는 집에서 6 km, 폴라는 4 km에 있습니다. 서로 접근하는 속력은 시속 30 km이므로 2 km를 4분 만에 좁힙니다. 만나는 곳은 집에서 4.8 km입니다.","After 20 minutes Julia is 6 km from home and Paula 4 km. The gap closes at 30 km/h, so they meet four minutes later, 4.8 km from home.","20分钟后朱莉娅距家6公里，葆拉距家4公里。两人以30公里每小时的速度接近，4分钟后相遇，距家4.8公里。"),
      [line(55,481,470),line(55,444,493)], [math("2÷30×60=4"),math("4+12×4÷60=4.8")]),
    step(tr("집까지의 시간을 각각 구하기","Compare the two return times","分别计算回家时间"),
      tr("같은 4.8 km를 시속 18 km로 가면 16분, 시속 12 km로 가면 24분입니다. 폴라는 8분 늦게 도착합니다.","With 4.8 km left, the return times are 16 minutes at 18 km/h and 24 minutes at 12 km/h. Paula arrives eight minutes later.","同样4.8公里，时速18公里用16分钟，时速12公里用24分钟。葆拉晚8分钟到家。"),
      [box(239,592,291,618)], [math("24−16=8")])
  ]);
  const semicircle=[153,731,233,143];
  add(25,[54,633,431,292],[
    step(tr("우선 여덟 점에서 세 점 고르기","First choose any three of the eight points","先从八点任取三个"),
      tr("호 위의 네 점과 지름 위의 네 점에서 세 점을 고릅니다. 순서를 구별하지 않으므로 56가지입니다.","There are four arc points and four diameter points. Choosing an unordered triple gives 56 possible sets.","弧上四点、直径上四点。不计次序地取三点，共56组。"),
      [path([177,848],[362,848]),ring(189,807,5),ring(218,773,5),ring(285,757,5),ring(349,802,5)],
      [frac("8×7×6","3×2×1")+math("=56")],semicircle),
    step(tr("일직선인 세 점만 제외","Discard the collinear triples","去掉共线的三点组"),
      tr("세 점이 한 직선에 있는 경우는 지름 위 네 점에서 셋을 고를 때뿐입니다. 호의 두 점을 잇는 현은 지름 위의 점을 지나지 않습니다. 56에서 4를 빼면 52입니다.","A collinear triple must lie entirely on the diameter. A chord joining two interior arc points stays above the diameter. Remove the four bad triples to get 52.","共线的三点只能全在直径上。弧内两点之间的弦在直径上方。去掉四组共线点，得到52。"),
      [path([177,848],[362,848]),ring(178,848,5),ring(213,848,5),ring(315,848,5),ring(362,848,5)],
      [math("56−4=52")],semicircle)
  ]);
  const hex=[321,939,168,147];
  add(26,[54,940,434,183],[
    step(tr("중심에서 나눈 여섯 삼각형","Split the hexagon at its centre","从中心把六边形分成六个三角形"),
      tr("중심 O에서 꼭짓점을 이으면 넓이가 같은 정삼각형 여섯 개가 생깁니다. 같은 밑변 EF에서 P의 높이는 O의 두 배입니다. △PEF가 64이므로 △OEF는 32, 정육각형은 192입니다.","Join O to the vertices to make six equal triangles. On base EF, P is twice as high as O. Since △PEF has area 64, △OEF has area 32 and the hexagon has area 192.","连接中心O与各顶点，得到六个面积相等的三角形。以EF为底，P到EF的距离是O的两倍。△PEF面积为64，所以△OEF面积为32，正六边形面积为192。"),
      [path([347,1013],[466,1013]),path([377,961],[435,1064]),path([435,961],[377,1064]),path([377,961],[406.5,1013],[435,961],[377,961]),path([417,1064],[417,961]),path([406.5,1013],[406.5,961])],
      [math("64÷2=32"),math("6×32=192")],hex,null,[label("O",416,1027)]),
    step(tr("아래쪽 삼각형의 넓이","Find the area below AD","求AD下方三角形的面积"),
      tr("AD의 위와 아래는 각각 96입니다. △ABC와 △OBC는 밑변 BC와 높이가 같아 둘 다 32입니다. 아래쪽에서 32를 빼면 △ADC는 64입니다. C와 P는 AD와 평행한 BC 위에 있어 △ADP도 64입니다.","Each half of the hexagon has area 96. Triangles ABC and OBC share base BC and have the same height, so both have area 32. This leaves 64 for △ADC. P and C lie on BC parallel to AD, so △ADP also has area 64.","AD上下两半的面积各为96。△ABC与△OBC同底同高，面积都是32。下半部分减去32，△ADC的面积就是64。P和C都在与AD平行的BC上，所以△ADP面积也是64。"),
      [path([347,1013],[466,1013]),path([347,1013],[377,1064],[435,1064],[347,1013]),path([406.5,1013],[377,1064],[435,1064],[406.5,1013]),path([347,1013],[417,1064],[466,1013])],
      [math("192÷2=96"),math("96−32=64")],hex,null,[label("O",416,1027)]),
    step(tr("다각형을 세 삼각형으로 나누기","Split the polygon into three triangles","把多边形分成三个三角形"),
      tr("다각형 APDEF의 넓이는 AD 위쪽 96과 △ADP의 64를 더한 160입니다. △PEF의 64와 △PDE의 42를 빼면 △APF의 넓이는 54입니다.","Add the upper half, 96, and △ADP, 64, to get 160 for APDEF. Subtract the areas of △PEF and △PDE, 64 and 42, to get 54 for △APF.","AD上半部的96与△ADP的64相加，得APDEF的面积160。减去△PEF的64与△PDE的42，△APF的面积是54。"),
      [path([347,1013],[417,1064],[466,1013],[435,961],[377,961],[347,1013]),path([347,1013],[417,1064],[377,961],[347,1013]),path([417,1064],[435,961],[377,961],[417,1064]),path([417,1064],[466,1013],[435,961],[417,1064])],
      [math("96+64=160"),math("160−64−42=54")],hex)
  ]);
  add(27,[497,91,433,247],[
    step(tr("라벨이 모두 틀리는 두 배치","List the two derangements of labels","列出标签全错的两种排法"),
      tr("모든 라벨이 틀렸다면 내용은 세 종류를 어느 한 방향으로 돌린 두 배치뿐입니다. 어느 상자를 열어도 두 후보가 함께 낼 수 있는 색이 있어 한 공으로는 보장할 수 없습니다.","With every label wrong, the contents are one of two cyclic shifts. In any box the two possibilities share at least one ball colour, so one draw cannot guarantee identification.","标签全错时，内容只有两种循环换位。无论选哪盒，两种候选都有共同颜色，抽一球无法保证分辨。"),
      [box(500,181,627,225),box(635,181,764,225),box(774,181,902,225)], [],[497,171,429,62]),
    step(tr("흰 2·검정 1이라 적힌 상자에서 두 공","Take two from the box labelled two white","从标为两白一黑的盒子取两球"),
      tr("가운데 상자의 실제 내용은 ‘흰 공 1개’ 또는 ‘흰 공 3개’입니다. 두 공이 모두 희면 후자이고 검정이 하나라도 있으면 전자입니다. 그 배치로 다른 상자도 정해집니다.","The middle box has either one white or three white balls. Two whites identify the latter; any black identifies the former. This fixes the whole shift.","中间盒实际有一个或三个白球。两球全白则是后者，出现黑球则是前者，因此能确定全部盒子。"),
      [box(634,180,765,225)], [math("2")], [497,171,429,62])
  ]);
  const octagon=[832,343,103,108];
  add(28,[497,345,434,169],[
    step(tr("한 꼭짓점의 가려진 각","Find the part of each arc cut off by neighbours","求每段弧两端被去掉的角"),
      tr("정팔각형의 내각은 135°입니다. 이웃한 꼭짓점 두 개와 두 호의 안쪽 교점은 정삼각형이라 각 끝에서 60°씩 빠집니다.","Each interior angle is 135°. Two adjacent vertices and the inward meeting point of their arcs form an equilateral triangle. This removes 60° at each end.","正八边形内角135°。相邻两顶点与两弧的内侧交点组成等边三角形，所以每端去掉60°。"),
      [path([850,366],[881,353],[913,366]),path([850,366],[875,386],[881,353]),path([881,353],[887,386],[913,366])],
      [math("135°−60°−60°=15°")],octagon),
    step(tr("같은 호 여덟 개의 길이","Add eight equal arc lengths","求八段等长弧的总长度"),
      tr("반지름이 1인 15°짜리 호가 여덟 개입니다. 전체 중심각 120°는 한 바퀴의 1/3이라 둘레는 2π/3입니다.","The boundary contains eight 15° arcs of radius 1. Their combined 120° is a third of a full turn, giving length 2π/3.","边界有八段半径为1、圆心角15°的弧。共120°，是一周的1/3，故周长2π/3。"),
      [ring(882,396,13)], [math("8×15°=120°"),frac("2π","3")],octagon)
  ]);
  const sumGrid=[635,630,156,111];
  const gridX=[646,659,672,685,699,712,725,738,751,764,777];
  const gridY=[638,651,664,677,691,704,717,730];
  const cells=(row,col,h,w)=>box(gridX[col-1],gridY[row-1],gridX[col+w-1],gridY[row+h-1]);
  add(29,[497,528,433,258],[
    step(tr("위에서 시작하는 세 직사각형","Cover the top with three rectangles","先从顶边放三个矩形"),
      tr("왼쪽에는 3행×4열, 가운데와 오른쪽에는 각각 4행×3열을 놓습니다. 각 직사각형 안의 수의 합은 0입니다.","Lay a 3-by-4 rectangle at the upper left and two 4-by-3 rectangles across the rest of the top. Each rectangle sums to zero.","左上放3行4列矩形，右侧剩余顶边放两个4行3列矩形。每块的和为0。"),
      [cells(1,1,3,4),cells(1,5,4,3),cells(1,8,4,3)], [],sumGrid),
    step(tr("아래 세 직사각형과 두 칸의 겹침","Cover the bottom and locate the two overlaps","补下方并找出重叠的两格"),
      tr("나머지를 왼쪽부터 4행×3열, 4행×3열, 3행×4열로 덮습니다. 위의 세 직사각형과 겹친 곳은 20과 25가 놓인 두 칸뿐입니다.","Cover from the bottom with two 4-by-3 rectangles and one 3-by-4 rectangle. Only the cells showing 20 and 25 overlap the upper rectangles.","下面从左到右用4行3列、4行3列、3行4列补齐。只有写20和25的两格与上一层的矩形重叠。"),
      [cells(4,1,4,3),cells(4,4,4,3),cells(5,7,3,4),cells(4,5,1,2)], [],sumGrid),
    step(tr("한 번 더 센 두 수를 빼기","Subtract the two extra counts","减去重复计入的两格"),
      tr("여섯 직사각형의 합 0은 전체 합에 20과 25를 한 번 더 더한 값입니다. 전체 합은 −45입니다.","The six rectangle sums total zero, counting the whole table and one extra 20 and 25. The table sum is −45.","六块矩形和为0，相当于全表和再加一次20和25。因此全表和是−45。"),
      [cells(1,1,7,10),cells(4,5,1,2)], [math("0−20−25=−45")],sumGrid)
  ]);
  const quads=[545,941,337,201];
  add(30,[497,796,435,386],[
    step(tr("첫 번째 삼각형 쌍의 넓이 합","Compare the first pair of triangles","比较第一对三角形的面积和"),
      tr("[XYZ]는 △XYZ의 넓이입니다. 높이가 같으므로 [ADP]는 [ADC]의 3분의 1, [FBC]는 [ABC]의 3분의 1입니다. △ADC와 △ABC를 합하면 ABCD가 됩니다.","[XYZ] is the area of △XYZ. With equal heights, [ADP] is one third of [ADC] and [FBC] is one third of [ABC]. Triangles ADC and ABC make up ABCD.","用[XYZ]表示△XYZ的面积。同高时，[ADP]是[ADC]的三分之一，[FBC]是[ABC]的三分之一。△ADC与△ABC合起来就是ABCD。"),
      [path([578,958],[559,1130],[628,1110],[578,958]),path([769,978],[864,987],[762,1073],[769,978]),path([578,958],[762,1073])],
      [math("DP:DC=FB:AB=1:3"),math("[ADP]+[FBC]=")+frac("[ABCD]","3")],quads),
    step(tr("두 번째 삼각형 쌍의 넓이 합","Compare the second pair of triangles","比较第二对三角形的面积和"),
      tr("P는 DQ의 중점이고 F는 EB의 중점입니다. 같은 높이에서 [DEP]와 [FBQ]는 각각 [DEQ]와 [EBQ]의 절반입니다. 따라서 두 넓이의 합은 사각형 DEBQ 넓이의 절반입니다.","P is the midpoint of DQ and F is the midpoint of EB. With equal heights, [DEP] and [FBQ] are half of [DEQ] and [EBQ], respectively. Their sum is half the area of DEBQ.","P是DQ的中点，F是EB的中点。同高时，[DEP]与[FBQ]分别是[DEQ]与[EBQ]的一半。因此这两个面积之和等于四边形DEBQ面积的一半。"),
      [path([559,1130],[673,967],[628,1110],[559,1130]),path([769,978],[864,987],[694,1092],[769,978]),path([673,967],[694,1092])],
      [math("DP:DQ=FB:EB=1:2"),math("[DEP]+[FBQ]=")+frac("[DEBQ]","2")],quads),
    step(tr("두 번째 합도 전체의 3분의 1","Show the second sum is one third of the whole","证明第二组之和也是整体的三分之一"),
      tr("DB를 기준으로 △DBQ는 △DBC의 넓이의 3분의 2, △DEB는 △DAB의 3분의 2입니다. 따라서 DEBQ는 ABCD 넓이의 3분의 2이고, 그 절반은 전체의 3분의 1입니다.","Along DB, △DBQ has two thirds the area of △DBC and △DEB has two thirds the area of △DAB. Thus DEBQ is two thirds of ABCD, and its half is one third of the whole.","以DB分割，△DBQ的面积是△DBC的三分之二，△DEB的面积是△DAB的三分之二。因此DEBQ的面积是ABCD的三分之二，其一半是整体的三分之一。"),
      [path([559,1130],[673,967],[864,987],[694,1092],[559,1130]),path([559,1130],[864,987])],
      [math("DQ:DC=EB:AB=2:3"),frac("[DEBQ]","2")+math("=")+frac("[ABCD]","3")],quads),
    step(tr("겹치는 삼각형을 빼고 BCN 구하기","Cancel the shared triangles to find BCN","扣除重叠三角形，求BCN面积"),
      tr("두 쌍의 넓이 합이 같아 [ADP]−[DEP]=[FBQ]−[FBC]입니다. 왼쪽에서 겹치는 △DMP를 빼면 [AMD]−[EMP], 오른쪽에서 △FBN을 빼면 [FNQ]−[BCN]이 남습니다.","The pair sums are equal, so [ADP]−[DEP]=[FBQ]−[FBC]. Cancel △DMP on the left to leave [AMD]−[EMP], and △FBN on the right to leave [FNQ]−[BCN].","两组面积之和相等，所以[ADP]−[DEP]=[FBQ]−[FBC]。左边消去重叠的△DMP，剩下[AMD]−[EMP]；右边消去△FBN，剩下[FNQ]−[BCN]。"),
      [path([578,958],[612,1054],[559,1130],[578,958]),path([673,967],[612,1054],[628,1110],[673,967]),path([769,978],[765,1048],[694,1092],[769,978]),path([864,987],[762,1073],[765,1048],[864,987])],
      [math("154−112=99−[BCN]"),math("[BCN]=57")],quads)
  ]);

  window.GFIELDKangaroo2025Grade1112Board=Object.freeze(lessons);
})(window);
