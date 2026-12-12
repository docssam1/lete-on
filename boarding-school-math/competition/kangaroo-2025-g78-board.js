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
  const fraction = (top,bottom) => `<mfrac><mrow>${math(top)}</mrow><mrow>${math(bottom)}</mrow></mfrac>`;
  const table = (caption,columns,rows,marked=[]) => ({caption,columns,rows,marked});
  const step = (title,text,marks,eq=[],crop,lines,labels) => ({
    title,text,marks,math:eq,showOnlyStepMath:true,
    ...(crop && {crop:crop.map(pt)}), ...(lines && {table:lines}), ...(labels && {labels})
  });
  const lessons = {};
  function add(number,frame,steps) {
    const practice = practiceBank.referenceFor(2025,"7-8",number);
    lessons[number] = {
      title:practice.title, hint:practice.hint, page:practiceBank.sourcePageFor(2025,"7-8",number),
      crop:frame.map(pt), steps, practice:{
        question:practice.prompt, answer:String(practice.answer), solution:practice.solution, hint:practice.hint
      }
    };
  }

  add(1,[31,382,452,251],[
    step(tr("가장 큰 자리에 5 놓기", "Place the 5 in the largest place", "把5放在最高位"),
      tr("네 자리 수는 천의 자리부터 비교합니다. 5는 한 장뿐이므로 천의 자리에 놓고, 남은 카드는 2, 2, 0입니다.", "Compare four-digit numbers from the thousands place. Put the only 5 there. The remaining digits are 2, 2 and 0.", "从千位比较四位数。把唯一的5放在千位，余下2、2、0。"),
      [box(345,471,406,548),line(118,323,553)]),
    step(tr("남은 숫자도 큰 순서대로", "Order the remaining digits", "把剩余数字从大到小排列"),
      tr("다음으로 큰 자리인 백의 자리부터 2, 2, 0을 차례로 놓습니다. 5를 두 번 쓴 보기는 조건에 맞지 않습니다.", "Place 2, 2 and 0 in descending order. The choices that use 5 twice do not satisfy the digit count.", "从百位依次放2、2、0。使用两次5的选项不满足条件。"),
      [box(347,571,438,600)], [math("5000+200+20=5220")])
  ]);
  add(2,[31,647,452,233],[
    step(tr("한 번 돌 때 옮겨가는 칸", "Follow one rotation", "看一次旋转移动几格"),
      tr("연한 회색인 오른쪽 아래 조각은 한 번 돌면 아래쪽으로 갑니다. 따라서 한 번에 시계 방향으로 한 칸만큼 돕니다.", "The light sector at lower right moves to the bottom in the next picture. Each rotation moves the pattern one sector clockwise.", "浅灰的右下格旋转后到了底部，所以每次顺时针转一格。"),
      [ring(340,694,8),ring(435,703,8),path([367,684],[383,678],[391,681])], [], [276,644,203,76]),
    step(tr("처음 모습이 돌아오는 회전 수", "Find when the pattern returns", "求图案回到原样的次数"),
      tr("연한 회색 칸은 한 곳뿐입니다. 정확히 여섯 칸을 돌아야 다시 같은 자리이므로, 가능한 횟수는 6의 배수입니다. 보기에서는 12회입니다.", "There is just one light sector. It returns to its place only after a multiple of six steps. Among the choices, that is 12.", "只有一个浅灰格，必须转6格的整数倍才回到原位。选项中只有12符合。"),
      [box(391,844,453,869)], [math("12=6×2")])
  ]);
  add(3,[31,891,452,249],[
    step(tr("가장 작은 눈은 반드시 1", "The smallest roll must be 1", "最小点数必为1"),
      tr("세 눈이 모두 2 이상이면 서로 달라야 하므로 적어도 2, 3, 4이고 합은 9입니다. 합이 8이면 한 눈은 1이어야 합니다.", "Three distinct values of at least two sum to at least 2+3+4=9. A total of eight therefore forces one roll of 1.", "三个互不相同且至少为2的点数，和至少是2＋3＋4＝9。总和为8时，必有一颗是1。"),
      [line(193,420,913),line(31,261,938)], [math("2+3+4=9>8")]),
    step(tr("나머지 두 눈의 합은 7", "The other two rolls add to seven", "另外两个点数之和是7"),
      tr("1을 다시 쓰지 않고 서로 다른 두 눈으로 7을 만들면 2+5 또는 3+4입니다. 따라서 6은 나올 수 없습니다.", "The remaining distinct values, both above one, are 2 and 5 or 3 and 4. The value 6 cannot occur.", "另外两颗不同且大于1，和为7，只能是2和5或3和4。因此6不会出现。"),
      [box(227,1060,320,1132)], [math("1+2+5=8"),math("1+3+4=8")])
  ]);
  add(4,[497,342,455,323],[
    step(tr("중심에서 육각형을 여섯 조각으로", "Split the hexagon into six wedges", "把六边形从中心分成六部分"),
      tr("중심과 이웃한 두 꼭짓점을 이으면 큰 삼각형 하나가 됩니다. 이렇게 나눈 여섯 큰 삼각형은 같고, 각각 작은 삼각형 6개로 이루어져 있습니다.", "Join the centre to two neighbouring vertices to trace one large triangle. The six wedges are identical, each made of six small triangles.", "连接中心与相邻两个顶点，得到一个大三角形。六个大三角形完全相同，每个由6个小三角形组成。"),
      [path([650,399],[776,399],[713,508],[650,399])], [math("6×6=36")], [579,391,270,236]),
    step(tr("한 조각에서 색칠한 수의 비", "Count the shaded part of one wedge", "数一个大三角形里的涂色块"),
      tr("큰 삼각형마다 작은 색칠 삼각형은 2개입니다. 한 조각도 전체도 같은 비율이므로 6분의 2를 약분한 3분의 1입니다.", "Two of the six small triangles in each wedge are shaded. The fraction is the same for one wedge and the whole hexagon: 2/6 simplifies to 1/3.", "每个大三角形的6个小三角形中有2个涂色。一个大三角形的涂色比例就是整体的比例，2/6约成1/3。"),
      [path([650,399],[713,436],[682,454],[650,399]),path([776,399],[744,454],[713,436],[776,399])],
      [fraction("2","6")+math("=")+fraction("1","3")], [579,391,270,236])
  ]);
  add(5,[497,676,455,57],[
    step(tr("12시간을 분으로 바꾸기", "Convert twelve hours to minutes", "把12小时换成分钟"),
      tr("한 시간은 60분입니다. 12시간은 12를 60배 한 720분입니다.", "An hour has 60 minutes. Twelve hours is 12 times 60, or 720 minutes.", "1小时等于60分钟，12小时是720分钟。"),
      [line(865,942,699)], [math("12×60=720")]),
    step(tr("한 묶음의 길이로 나누기", "Divide by the size of each block", "除以每组的时长"),
      tr("720분을 12분씩 묶으면 60묶음입니다.", "Split 720 minutes into groups of twelve. There are 60 groups.", "把720分钟按每组12分钟分成60组。"),
      [box(515,704,579,731)], [math("720÷12=60")])
  ]);
  add(6,[497,745,455,79],[
    step(tr("지금 두 사람의 나이", "Find both ages now", "先求两人现在的年龄"),
      tr("대니얼은 5살입니다. 도미닉은 6살 더 많으므로 11살이고, 현재의 합은 16살입니다.", "Daniel is five and Dominic is six years older, so Dominic is eleven. Their current ages sum to sixteen.", "丹尼尔5岁，多米尼克大6岁，因此是11岁，年龄和为16。"),
      [line(518,910,769)], [math("5+6=11"),math("5+11=16")]),
    step(tr("두 사람 모두 7살씩 늘기", "Add seven years for each brother", "两人的年龄各加7"),
      tr("7년 뒤에는 각 나이에 7을 더합니다. 나이의 합은 14만큼 늘어 30이 됩니다.", "Seven years are added to each age. The total increases by fourteen, reaching 30.", "7年后两人各增加7岁，年龄和增加14，成为30。"),
      [box(854,795,925,824)], [math("16+7+7=30")])
  ]);
  add(7,[497,840,455,126],[
    step(tr("두 수를 더하고 두 수를 빼기", "Group the positive and negative places", "分清加的两格和减的两格"),
      tr("첫째와 셋째 칸의 수는 더하고, 둘째와 넷째 칸의 수는 뺍니다. 작은 결과를 얻으려면 더하는 합을 작게 하고 빼는 합을 크게 만드세요.", "The first and third values are added; the second and fourth are subtracted. Make the added sum small and the subtracted sum large.", "第一、第三格的数相加，第二、第四格的数相减。要让结果小，就要让加的和小、减的和大。"),
      [line(740,767,879),line(860,889,879),line(801,829,879),line(922,950,879)]),
    step(tr("작은 두 숫자는 더하는 칸에", "Add the smaller pair", "把较小的两个数字相加"),
      tr("0과 2를 더하고, 남은 2와 5를 빼면 결과가 가장 작습니다.", "Add 0 and 2, and subtract the remaining 2 and 5. This gives the smallest result.", "加0和2，减去剩下的2和5，得到最小值。"),
      [box(687,937,758,963)], [math("(0+2)−(2+5)=−5")])
  ]);
  add(8,[497,979,455,174],[
    step(tr("누가 ‘예’라고 답하는지 비교", "Work out who says yes", "判断谁会回答‘是’"),
      tr("참말하는 사람은 자신이 참말한다고 답합니다. 거짓말하는 사람도 ‘아니요’가 사실이라서 ‘예’라고 답합니다. 따라서 방에는 모두 20명이 있습니다.", "Truth-tellers say yes truthfully. A liar's truthful answer would be no, so the liar also says yes. There are twenty people altogether.", "说真话者如实答‘是’。说假话者若如实应答‘否’，所以也说‘是’。总人数是20。"),
      [line(510,847,1067),line(535,793,1118)]),
    step(tr("더 많은 10명을 먼저 빼기", "Remove the difference of ten", "先减去多出的10人"),
      tr("참말하는 쪽의 10명을 먼저 덜면 남은 두 집단의 수가 같습니다. 합 10을 둘로 나누면 거짓말하는 사람은 5명입니다.", "After removing the ten extra truth-tellers, the two groups match in size. Split the remaining ten in half to find five liars.", "先去掉多出的10个说真话者，余下两组人数相等。把剩下的10人平分，得到5个说假话者。"),
      [box(599,1126,656,1150)], [math("(20−10)÷2=5")])
  ]);

  add(9,[30,84,456,277],[
    step(tr("원 다섯 개의 넓이를 먼저 합하기", "Start with the sum of five circle areas", "先把五个圆的面积相加"),
      tr("겹침을 잠시 빼고 원을 따로 세면, 8 cm²인 원 다섯 개의 넓이 합은 40 cm²입니다.", "Before correcting for overlaps, five circles of area 8 cm² each have total area 40 cm².", "先不扣重叠，把五个面积为8平方厘米的圆分别相加，得到40平方厘米。"),
      [box(140,193,376,275)], [math("5×8=40")], [130,184,257,99]),
    step(tr("두 번 센 겹침을 한 번만 빼기", "Subtract each double-counted overlap", "每处重复覆盖只减一次"),
      tr("겹치는 곳은 이웃한 원 사이의 네 곳입니다. 각 부분은 원 넓이의 합에서 두 번 세었으므로 1 cm²씩 한 번 뺍니다.", "There are four overlaps between neighbouring circles. Each was counted twice, so subtract 1 cm² once for each.", "相邻圆之间有四处重叠。求圆面积总和时每处算了两次，所以每处只需减去1平方厘米。"),
      [ring(196,233,8),ring(238,234,8),ring(280,233,8),ring(322,233,8)], [math("40−4×1=36")], [130,184,257,99])
  ]);
  add(10,[30,406,456,349],[
    step(tr("측면에서 정면까지 두 칸", "Move two positions from side to front", "从侧面到正面移两位"),
      tr("같은 숫자판에서 측면 8 아래에 9, 그다음 정면에 0이 보입니다. 각 자리의 측면 숫자에서 두 칸 이동하면 정면 숫자입니다.", "On the same wheel, 8 at the side is followed by 9 and then 0 at the front. Move two positions from each side digit to its front digit.", "同一转轮上，侧面的8之后是9，再到正面的0。每个侧面数字往前移两位，就得到正面数字。"),
      [box(194,546,269,605),path([282,555],[282,600],[278,592])], [], [171,532,143,87]),
    step(tr("9를 지나면 0부터 세기", "Wrap from nine back to zero", "过9后回到0"),
      tr("측면 2, 8, 1, 5에서 각각 두 칸 이동합니다. 8에서만 9를 지나 0으로 돌아가므로 정면은 4, 0, 3, 7입니다.", "Move two steps from each side digit 2, 8, 1 and 5. The 8 wraps to 0. The front reads 4, 0, 3, 7.", "把侧面的2、8、1、5各移两位。8会经过9回到0，所以正面是4、0、3、7。"),
      [box(44,723,134,751)], [math("2815→4037")])
  ]);
  const routeGrid=[293,822,190,196];
  add(11,[30,826,456,309],[
    step(tr("왼쪽과 위에서 오는 경로 더하기", "Add paths entering from left and above", "加上从左方和上方来的路径数"),
      tr("쥐가 있는 칸까지의 경로를 1로 놓습니다. 첫 줄 오른쪽 칸과 다음 줄 왼쪽 칸에는 각각 한 경로가 있습니다. 둘째 줄 둘째 칸에는 왼쪽과 위에서 각각 한 경로가 들어옵니다.", "Give the starting cell count 1. Its immediate right and lower neighbours each have count 1. The next cell diagonally down and right receives one path from each direction.", "起点记1。右邻格和下邻格各有一条路径。右下方的格子从左和上各来一条，合为2。"),
      [box(304,837,391,924)], [math("1+1=2")], routeGrid, null,
      [label("1",335,860),label("1",369,860),label("1",325,907),label("2",369,907)]),
    step(tr("세 치즈 칸에 도착하는 경로", "Count routes to the three cheese cells", "数到达三块奶酪的路径"),
      tr("오른쪽 위 치즈까지 2개, 그 아래 왼쪽 치즈까지 4개, 가장 아래 치즈까지 2개입니다. 세 곳에 도착하는 경로를 합하면 8개입니다.", "There are 2 routes to the upper cheese, 4 to the middle one and 2 to the lowest one. This gives eight routes.", "到最上方奶酪有2条，到中间有4条，到最下方有2条，共8条。"),
      [ring(456,903,17),ring(412,946,17),ring(369,989,17)], [math("2+4+2=8")], routeGrid, null,
      [label("1",335,860),label("1",369,860),label("1",325,907),label("2",369,907),label("2",412,907),
        label("2",456,909),label("2",369,951),label("4",412,953),label("2",369,995)])
  ]);
  add(12,[497,85,455,141],[
    step(tr("첫 허들부터 마지막까지 네 간격", "Count the four gaps between hurdles", "数出五栏之间的四个间隔"),
      tr("허들 다섯 개 사이에는 네 칸의 간격이 있습니다. 처음 12 m 지점에서부터 8 m를 네 번 더합니다.", "Five hurdles have four gaps between them. Add four intervals of eight to the first position of 12 m.", "五个栏架之间有四个间隔。从第一栏的12米起，再加四段8米。"),
      [line(641,894,129),line(507,882,158)], [math("12+4×8=44")]),
    step(tr("결승선까지 남은 거리", "Find the remaining distance", "求到终点剩下的路程"),
      tr("마지막 허들은 출발선에서 44 m에 있습니다. 60 m 결승선까지는 16 m입니다.", "The final hurdle is 44 m from the start. The 60 m finish is another 16 m away.", "最后一栏离起点44米，距60米处的终点还差16米。"),
      [box(514,188,593,215)], [math("60−44=16")])
  ]);
  const neighbours=[841,254,112,125];
  add(13,[497,254,455,207],[
    step(tr("위쪽 빈 원의 수", "Fill the top circle", "先填最上方的圆"),
      tr("맨 위 원의 두 이웃은 1과 2입니다. 두 값을 더한 3을 맨 위에 놓습니다.", "The top circle is between 1 and 2. Its value is their sum, 3.", "最上方圆的两个邻数是1和2，和为3，所以填3。"),
      [ring(866,299,13),ring(930,298,13),ring(897,279,16)], [math("1+2=3")], neighbours),
    step(tr("오른쪽 원에서 아래로 이어 계산", "Work around the right side", "沿右侧向下计算"),
      tr("오른쪽 위 원의 2는 맨 위 3과 오른쪽 아래 원의 합입니다. 따라서 오른쪽 아래는 −1입니다. 이 −1이 2와 회색 원의 합이므로 회색은 −3입니다.", "The upper-right 2 equals the top 3 plus the lower-right value, so that value is −1. The −1 equals 2 plus the grey value, making the grey value −3.", "右上方的2等于最上方的3与右下数之和，因此右下是−1。右下的−1又等于2和灰圆数之和，所以灰圆是−3。"),
      [ring(930,334,16),ring(897,351,16)], [math("2−3=−1"),math("−1−2=−3")], neighbours)
  ]);
  const frames=[537,530,367,255];
  add(14,[497,489,455,336],[
    step(tr("왼쪽 사진의 변과 수평선", "Relate the left frame to the horizontal", "比较左边画框与水平线"),
      tr("62°는 왼쪽 사진의 아래 변과 아래 사진의 수직 변이 이루는 각입니다. 수평선과 수직선이 90°이므로 왼쪽 사진의 아래 변은 수평에서 28° 기울어져 있습니다.", "The 62° angle is between the lower side of the left frame and a vertical side of the bottom frame. A right angle leaves a tilt of 28° from the horizontal.", "62°是左画框下侧与下方画框竖边的夹角。水平线与竖线成90°，所以左画框下侧与水平线相差28°。"),
      [path([592,698],[751,611]),path([627,686],[627,766]),box(590,702,623,730)], [math("90−62=28")], frames),
    step(tr("세로 방향 양쪽의 각을 더하기", "Add the two tilts from the vertical", "把竖直方向两侧的偏角相加"),
      tr("직사각형의 이웃한 변은 수직입니다. 따라서 x의 왼쪽 변은 수직에서 왼쪽으로 28°, 오른쪽 변은 수직에서 오른쪽으로 42° 기울어져 있습니다. 두 각을 더하면 70°입니다.", "Adjacent sides of each frame are perpendicular. The left ray of x is 28° left of vertical and the right ray is 42° right of vertical, because the other right-frame side makes 42° with the horizontal. Add the two tilts.", "画框相邻边互相垂直。x的左边从竖直向左偏28°，右边从竖直向右偏42°，因为右画框的另一边与水平线成42°。两角相加是70°。"),
      [path([711,536],[752,612],[814,552]),path([752,612],[752,554]),box(741,663,770,685)],
      [math("28+42=70")], frames, null, [label("28°",738,580),label("42°",773,579)])
  ]);
  add(15,[497,864,455,286],[
    step(tr("먼저 운동 전체의 길이", "Find the duration of the session", "先求训练总时长"),
      tr("왼쪽은 지난 시간, 오른쪽은 앞으로 남은 시간입니다. 두 수를 더하면 36분 30초입니다.", "The left display is elapsed time and the right display is time remaining. Together they give 36 minutes 30 seconds.", "左边是已用时间，右边是剩余时间，相加为36分30秒。"),
      [box(655,970,793,1015)], [math("14:58+21:32=36:30")]),
    step(tr("두 표시가 같을 때는 절반", "Both displays agree halfway through", "两表相同时各占一半"),
      tr("두 표시의 합은 어느 순간에도 전체 시간입니다. 같아질 때는 각각 36분 30초의 절반인 18분 15초입니다.", "The two times always sum to the full session. When equal, each shows half of 36 min 30 s, or 18 min 15 s.", "两表显示的时间之和始终是总时长。两者相等时，各是36分30秒的一半，即18分15秒。"),
      [box(514,1118,606,1148)], [math("36:30÷2=18:15")])
  ]);

  add(16,[30,84,456,244],[
    step(tr("여덟 소수를 모두 쓰는 구조", "Use the sum of all eight primes", "利用八个质数的总和"),
      tr("20보다 작은 소수는 2, 3, 5, 7, 11, 13, 17, 19뿐입니다. 서로 다른 소수 여덟 개를 모두 쓰므로 전체 합은 77입니다.", "There are exactly eight primes below 20. Their sum is 77, so choosing a denominator p leaves 77−p in the numerator.", "小于20的质数恰有八个，总和为77。若分母选p，分子就是77−p。"),
      [box(98,189,467,237),box(264,246,301,293)], [math("2+3+5+7+11+13+17+19=77")]),
    step(tr("77의 약수 중 작은 분모", "Choose the smaller prime divisor of 77", "在77的质因数中选较小的分母"),
      tr("분수는 77을 분모로 나눈 값에서 1을 뺀 것과 같습니다. 정수가 되려면 분모가 77의 약수여야 합니다. 가능한 7과 11 중 작은 7을 놓으면 값이 가장 큽니다.", "The expression is 77 divided by the denominator, minus one. To be an integer, the prime denominator must divide 77. Of 7 and 11, the smaller one makes the result larger.", "原式等于77除以分母再减1。要为整数，质数分母必须整除77。在7和11中取较小的7，结果最大。"),
      [box(264,246,301,293),box(214,298,283,324)], [fraction("77−7","7")+math("=10")])
  ]);

  const grid17=[144,441,207,204];
  const gridPoint17=(r,c)=>[165+32.5*c,462+32.5*r];
  const gridLine17=(a,b)=>path(gridPoint17(...a),gridPoint17(...b));
  const symbol17=(r,c,v)=>{
    const [x,y]=gridPoint17(r,c);
    return v==="○" ? [ring(x,y,9)] : [path([x-8,y-8],[x+8,y+8]),path([x+8,y-8],[x-8,y+8])];
  };
  const firstSymbols17=[[3,3,"○"],[1,3,"×"],[4,3,"×"]];
  const bottomSymbols17=[[5,2,"○"],[5,4,"×"],[2,4,"○"]];
  const nextSymbols17=[[4,2,"×"],[4,1,"○"]];
  add(17,[30,350,456,442],[
    step(tr("대각선과 그 옆 열에서 시작", "Start at the diagonal and the adjacent column", "先找对角线，再看旁边一列"),
      tr("2행 2열에서 5행 5열까지의 대각선에는 ×가 세 개 있어 4행 4열은 ○입니다. 그러면 4열의 위쪽과 아래쪽에 ○가 네 개 이어지지 않도록 2행과 5행은 ×가 됩니다.", "The diagonal from row 2, column 2 to row 5, column 5 already has three crosses, so row 4, column 4 is a circle. This forces crosses in rows 2 and 5 of column 4 to stop four circles in a row.", "第2行第2列到第5行第5列的对角线上已有三个叉，所以第4行第4列是圆。为避免第4列连成四个圆，第2行和第5行必须是叉。"),
      [gridLine17([1,1],[4,4]),...firstSymbols17.flatMap(args=>symbol17(...args))], [], grid17),
    step(tr("맨 아래 가운데 칸과 회색 칸", "Fill the bottom cells and the grey column", "填最下一行，再推灰列"),
      tr("오른쪽에서 내려오는 대각선의 × 세 개 때문에 맨 아래 3열은 ○입니다. 맨 아래 2·3·4열이 모두 ○이므로 5열은 ×입니다. 회색 5열에서 4·5·6행이 ×이므로 3행은 ○입니다.", "Three crosses on the downward-left diagonal force a circle in bottom-row column 3. Columns 2–4 on the bottom row are now circles, so column 5 there is a cross. Three crosses in rows 4–6 of the grey column force a circle in row 3.", "右上到左下的对角线已有三个叉，故底行第3列为圆。底行第2至4列都是圆，迫使第5列为叉。灰色第5列的第4至6行都是叉，故第3行是圆。"),
      [gridLine17([2,5],[5,2]),...[...firstSymbols17,...bottomSymbols17].flatMap(args=>symbol17(...args))], [], grid17),
    step(tr("다섯째 줄에서 이어지는 ×", "Use the three crosses in row five", "利用第5行的三个叉"),
      tr("3행 5열에서 6행 2열로 잇는 대각선에 ○가 세 개이므로 5행 3열은 ×입니다. 5행의 3·4·5열이 ×여서 5행 2열은 ○입니다.", "Three circles on the diagonal from row 3, column 5 to row 6, column 2 force a cross at row 5, column 3. Three crosses in row 5 then force a circle at column 2.", "第3行第5列到第6行第2列的对角线已有三个圆，故第5行第3列是叉。第5行有三个叉相连，迫使第2列为圆。"),
      [gridLine17([2,4],[5,1]),...[...firstSymbols17,...bottomSymbols17,...nextSymbols17].flatMap(args=>symbol17(...args))], [], grid17),
    step(tr("회색 열의 마지막 두 칸", "Resolve the last two grey cells", "推出灰列最后两个空格"),
      tr("○ 세 개가 이어지는 두 줄에서 2행 5열과 4행 2열이 ×가 됩니다. 4행 2열부터 오른쪽 위로 ×가 세 개 이어지므로 회색 1행은 ○입니다.", "Two runs of three circles force crosses at row 2, column 5 and row 4, column 2. The three crosses slanting up from row 4, column 2 force a circle in the top grey cell.", "两组三个圆连在一起，迫使第2行第5列和第4行第2列为叉。从第4行第2列向右上有三个叉，因此最上方灰格为圆。"),
      [gridLine17([1,4],[4,1]),gridLine17([0,4],[3,1]),
        ...[...firstSymbols17,...bottomSymbols17,...nextSymbols17,[1,4,"×"],[3,1,"×"],[0,4,"○"]].flatMap(args=>symbol17(...args))],
      [], grid17),
    step(tr("회색 열의 기호 세기", "Count the symbols in the grey column", "数灰色列的符号"),
      tr("위에서부터 ○, ×, ○, ×, ×, ×입니다. ○ 2개와 × 4개가 들어갑니다.", "From top to bottom: circle, cross, circle, cross, cross, cross. That is two circles and four crosses.", "从上到下是圆、叉、圆、叉、叉、叉，所以有2个圆和4个叉。"),
      [box(278,445,312,641),...[0,1,2,5].flatMap(r=>symbol17(r,4,[0,2].includes(r)?"○":"×"))], [], grid17)
  ]);

  const rectangle18=[299,812,181,137];
  add(18,[30,807,456,183],[
    step(tr("45° 때문에 가로와 세로가 같기", "Equal legs in each 45° right triangle", "45°直角三角形的两股相等"),
      tr("직사각형의 높이를 h라 하면 DF와 EC는 모두 h입니다. 직각삼각형 ADF와 BCE에서 가로와 세로의 길이가 같기 때문입니다.", "Let h be the height. DF and EC are each h, since ADF and BCE are isosceles right triangles.", "设高为h。ADF和BCE都是等腰直角三角形，因此DF与EC都等于h。"),
      [path([318,934],[318,838],[417,838],[318,934]),path([454,934],[454,838],[358,838],[454,934])],
      [math("DF=EC=h")], rectangle18),
    step(tr("두 가로 길이의 겹침", "Account for the overlap of the two runs", "处理两条水平边的重叠"),
      tr("DF와 EC를 더하면 위 변 전체 DC와 겹치는 EF를 한 번 더 센 값입니다. DC는 AB와 같고 AB+EF=20이므로 높이 두 개의 합은 20 cm입니다.", "Adding DF and EC covers all of DC and counts the overlap EF a second time. Since DC=AB, the sum is AB+EF=20 cm, which is twice the height.", "DF和EC相加覆盖整条DC，并把重叠的EF多算一次。DC＝AB，故两段和为AB＋EF＝20厘米，也就是高的两倍。"),
      [path([317,839],[454,839]),path([358,833],[417,833])], [math("2h=20"),math("h=10")], rectangle18)
  ]);
  add(19,[30,1006,456,178],[
    step(tr("두 그릇의 평균부터 비교", "Find both starting means", "先求两碗原来的平均数"),
      tr("X의 합은 49이고 공이 7개여서 평균 7입니다. Y의 합은 29이고 5개이므로 평균 5.8입니다.", "Bowl X has sum 49 from seven balls, so its mean is 7. Bowl Y has sum 29 from five balls, so its mean is 5.8.", "X碗七个球的数之和为49，平均7。Y碗五个球的和为29，平均5.8。"),
      [line(44,429,1088),line(62,439,1115)], [math("49÷7=7"),math("29÷5=5.8")]),
    step(tr("두 평균 사이에 있는 수", "Choose a value strictly between the means", "选严格介于两个平均数的值"),
      tr("X에서 평균보다 작은 수를 빼야 X의 평균이 커집니다. 동시에 Y의 평균보다 큰 수를 더해야 Y의 평균도 커집니다. 이 사이에 있는 공은 6입니다.", "Removing a value below X's mean raises its mean. Adding a value above Y's mean raises Y's mean. The only listed value between those means is 6.", "从X取出小于7的数会让X的平均数升高。加入Y的数须大于5.8才能让Y的平均数也升高。只有6同时符合。"),
      [box(47,1156,106,1181)], [math("5.8<6<7")])
  ]);
  const rectangle20=[518,180,304,252];
  add(20,[497,84,455,413],[
    step(tr("위쪽과 양옆에서 맞닿는 반지름", "Pair radii along the sides where arcs meet", "配对在边上相接的半径"),
      tr("위쪽 변에서 맞닿는 두 사분원의 반지름 합은 12 cm입니다. 왼쪽에 있는 위·아래 반지름의 합과 오른쪽에 있는 위·아래 반지름의 합은 각각 9 cm입니다.", "The top two radii add to 12 cm. On each vertical side, its upper and lower radii add to 9 cm.", "上边相接的两条半径和为12厘米。左边上下两条半径的和与右边上下两条半径的和各为9厘米。"),
      [path([547,211],[701,211],[813,211]),path([545,212],[545,367],[545,385]),path([814,212],[814,324],[814,386])],
      [math("9+9=18")], rectangle20),
    step(tr("밑변에서 반지름이 차지하지 않은 길이", "Find the gap along the bottom edge", "求底边上两弧端点的间隔"),
      tr("네 반지름의 합은 18 cm입니다. 위쪽의 12 cm를 빼면 아래쪽의 반지름 합은 6 cm입니다. 가로 12 cm 중 아래 반지름 두 개가 차지한 6 cm를 빼면 간격은 6 cm입니다.", "The four radii total 18 cm. Subtracting the top pair leaves 6 cm for the bottom pair. The remaining part of the 12 cm bottom edge is 6 cm.", "四条半径总长18厘米，减去上方12厘米，得下方两条半径之和6厘米。底边长12厘米，剩余间隔为6厘米。"),
      [path([546,387],[568,387]),path([747,387],[813,387]),path([568,392],[746,392])],
      [math("18−12=6"),math("12−6=6")], rectangle20)
  ]);
  add(21,[497,639,455,136],[
    step(tr("Y가 되어야 하는 한 자리 공배수", "Find a single-digit common multiple", "找一位数公倍数"),
      tr("Y는 2P이면서 3A이므로 2와 3의 공배수입니다. Y가 0이면 P와 A도 0이 되어 서로 다른 숫자라는 조건을 어깁니다. 한 자리 가능한 수는 6입니다.", "Y is both 2P and 3A, so it is a common multiple of two and three. Y cannot be zero, which would also make P and A zero. The only remaining one-digit value is six.", "Y既等于2P又等于3A，是2和3的公倍数。若Y为0，P和A也是0，违反各数字不同的条件。一位数只能是6。"),
      [line(719,942,707)], [math("2P=3A=Y=6")]),
    step(tr("같은 글자의 값으로 대입", "Substitute the values for all occurrences", "代入每一个字母的值"),
      tr("P는 3, A는 2입니다. P가 두 번, A가 세 번, Y가 한 번 나오므로 곱은 432입니다.", "P=3 and A=2. The product contains two Ps, three As and one Y, and equals 432.", "P＝3，A＝2。乘积里P出现两次、A出现三次，Y出现一次，结果为432。"),
      [box(513,741,589,770)], [math("3×2×3×2×6×2=432")])
  ]);
  add(22,[497,821,455,157],[
    step(tr("시도 횟수의 배수 조건", "Restrict the number of attempts", "用成功率限制投射次数"),
      tr("60%는 3/5, 75%는 3/4입니다. 성공 횟수는 정수여서 첫째 시도 횟수는 5의 배수이고 둘째는 4의 배수입니다.", "60% is 3/5 and 75% is 3/4. Hits are whole numbers, so the first number of attempts is a multiple of 5 and the second a multiple of 4.", "60%等于3/5，75%等于3/4。命中数为整数，所以第一次投射数是5的倍数，第二次是4的倍数。"),
      [line(692,905,865),line(624,884,892)], [fraction("3","5")+math(",")+fraction("3","4")]),
    step(tr("합이 17이 되는 두 횟수", "Find the two counts that total seventeen", "找出和为17的两个次数"),
      tr("첫째가 5, 10, 15라면 둘째는 각각 12, 7, 2입니다. 그중 4의 배수는 12뿐입니다. 둘째의 명중 횟수는 12번의 75%인 9번입니다.", "If the first count is 5, 10 or 15, the second is 12, 7 or 2. Only 12 is a multiple of four. Three quarters of those twelve shots hit, giving nine.", "第一次是5、10、15次时，第二次分别为12、7、2次。只有12是4的倍数，12次的75%为9次。"),
      [box(769,952,826,976)], [math("12×")+fraction("3","4")+math("=9")])
  ]);
  add(23,[497,1031,455,153],[
    step(tr("1 km를 이동하는 데 걸리는 시간", "Find the time for one kilometre", "求走完1千米的时间"),
      tr("걷는 데는 한 시간의 1/4인 15분, 자전거는 한 시간의 1/15인 4분이 걸립니다.", "Walking takes one quarter of an hour, or 15 min. Cycling takes one fifteenth of an hour, or 4 min.", "步行用四分之一小时，即15分钟。骑车用十五分之一小时，即4分钟。"),
      [line(719,929,1077),line(650,891,1101)], [math("60÷4=15"),math("60÷15=4")]),
    step(tr("절약한 시간을 일찍 도착한 시간에 더하기", "Add the time saved to the early arrival", "把节省的时间加到原先提前的时间"),
      tr("자전거로 오면 11분을 아낍니다. 걸어서도 5분 일찍 도착하므로 자전거로는 16분 일찍 도착합니다.", "Cycling saves 11 minutes. Add that to the five minutes early when walking to get 16 minutes early.", "骑车节省11分钟，步行已提前5分钟，所以骑车会提前16分钟。"),
      [box(854,1156,928,1183)], [math("5+(15−4)=16")])
  ]);

  const squares24=[308,95,179,212];
  add(24,[30,84,456,219],[
    step(tr("사각형을 둘러싸는 직사각형", "Enclose the quadrilateral in a rectangle", "用长方形围住四边形"),
      tr("가로는 3+4+2=9입니다. 왼쪽 위 정사각형은 한 변이 7, 아래쪽 오른편 정사각형은 한 변이 6입니다. 큰 직사각형의 높이는 13입니다.", "The full width is 3+4+2=9. The upper-left square has side 7 and the lower-right square side 6, so the enclosing rectangle has height 13.", "总宽为3＋4＋2＝9。左上正方形边长7，右下正方形边长6，因此外框高13。"),
      [box(336,104,459,282),path([336,201],[459,201])], [math("9×13=117")], squares24),
    step(tr("바깥 삼각형 세 개 빼기", "Subtract the three outside triangles", "减去外侧三个三角形"),
      tr("윗쪽 삼각형의 두 직각변은 9와 5, 오른쪽 아래는 6과 8, 왼쪽 아래는 3과 3입니다. 넓이의 합 51을 빼면 색칠한 부분은 66입니다.", "The upper outside triangle has legs 9 and 5, the lower right has legs 6 and 8, and the lower left has legs 3 and 3. Their areas total 51, leaving 66.", "上方外侧三角形的两股为9和5，右下为6和8，左下为3和3。三者面积和为51，剩余66。"),
      [path([336,104],[459,104],[459,173],[336,104]),path([459,173],[459,282],[377,282],[459,173]),
        path([336,241],[336,282],[377,282],[336,241])],
      [math("(9×5+6×8+3×3)÷2=51"),math("117−51=66")], squares24)
  ]);
  add(25,[30,318,456,133],[
    step(tr("연속한 다섯 수의 전체 합", "Express the total of five consecutive integers", "表示五个连续整数的总和"),
      tr("가운데 수를 m이라고 하면 양끝의 차이가 대칭이므로 합은 5m입니다. 두 쌍의 합은 69+72=141이라서 남은 r은 5m−141입니다.", "If the middle value is m, the five numbers total 5m. The two pairs account for 69+72=141, leaving r=5m−141.", "设中间数为m，五个数的和是5m。两对的和为69＋72＝141，所以r＝5m−141。"),
      [line(45,421,380),line(58,346,409)], [math("r=5m−141")]),
    step(tr("가운데 수에서 두 칸 이내", "Bound the remaining value", "用中间数限制剩下的数"),
      tr("r은 m보다 최대 2 작거나 큽니다. 이 범위를 5m−141에 적용하면 4m이 139부터 143까지이고 m=35입니다. 남은 수는 34이며 나머지는 33+36=69와 35+37=72로 짝지을 수 있습니다.", "The remaining value is within two of m. This puts 4m between 139 and 143, so m=35 and r=34. The other values pair as 33+36=69 and 35+37=72.", "r与m相差不超过2，因此4m在139至143之间，得m＝35，r＝34。余下的数可配成33＋36＝69和35＋37＝72。"),
      [box(218,421,286,450)], [math("139≤4m≤143"),math("5×35−141=34")])
  ]);
  add(26,[30,482,456,184],[
    step(tr("높이 3 cm만큼 줄어든 옆면", "Count the lateral strips removed", "计算减去的四条侧带"),
      tr("잘라 낸 뒤 정육면체가 되므로 밑면은 정사각형입니다. 그 한 변을 s라 하면 옆면 네 곳에서 가로 s, 세로 3인 띠가 줄어듭니다.", "The remaining shape is a cube, so the base is a square. If its side is s, each of the four side faces loses a strip s by 3.", "剩余部分是正方体，所以底面是正方形。若边长为s，四个侧面各减少一条s乘3的长方形条带。"),
      [path([377,517],[453,528],[481,502]),path([377,562],[453,573],[481,548]),path([369,519],[369,561])],
      [math("4×s×3=60"),math("s=5")], [355,480,131,177]),
    step(tr("잘라 내기 전 높이로 부피 계산", "Use the original height for the volume", "用原来的高计算体积"),
      tr("정육면체의 한 변이 5 cm라서 잘라 내기 전 높이는 8 cm입니다. 밑면 넓이 25 cm²에 8을 곱하면 200 cm³입니다.", "The cube has side 5 cm, so the original height was 8 cm. Multiply the 25 cm² base by 8 to get 200 cm³.", "正方体边长为5厘米，因此原高8厘米。底面积25平方厘米乘8，体积为200立方厘米。"),
      [box(47,640,128,665)], [math("5×5×(5+3)=200")])
  ]);
  const quad27=[300,693,179,204];
  add(27,[30,686,456,250],[
    step(tr("대각선 AC 위쪽 삼각형", "Find the triangle above diagonal AC", "求对角线AC上方的三角形"),
      tr("AN과 AC를 이용해 비교하면, △ABN과 △ABC의 꼭짓점 A에서 BC까지의 높이가 같습니다. BN은 BC의 2/3이므로 넓이 6은 △ABC 넓이의 2/3입니다. △ABC의 넓이는 9입니다.", "Triangles ABN and ABC share the altitude from A to BC. Since BN is two thirds of BC, area 6 is two thirds of ABC's area. Triangle ABC has area nine.", "ABN与ABC共用从A到底边BC的高。BN是BC的2/3，因此面积6是ABC面积的2/3，ABC面积为9。"),
      [path([328,805],[347,714],[464,714],[328,805]),path([328,805],[424,714])],
      [math("6÷")+fraction("2","3")+math("=9")], quad27),
    step(tr("대각선 AC 아래쪽 넓이 더하기", "Add the triangle below diagonal AC", "加上对角线AC下方的面积"),
      tr("△CKD와 △CAD는 C에서 AD까지의 높이가 같습니다. KD는 AD의 절반이므로 △CAD는 2의 두 배인 4입니다. 사각형의 넓이는 9+4=13입니다.", "Triangles CKD and CAD share the altitude from C to AD. KD is half of AD, so area CAD is twice two, or four. The quadrilateral has area 9+4=13.", "CKD与CAD共用从C到AD的高。KD是AD的一半，故CAD面积是2的两倍，即4。四边形面积为9＋4＝13。"),
      [path([464,714],[328,805],[406,879],[464,714]),path([464,714],[366,841])],
      [math("2×2=4"),math("9+4=13")], quad27)
  ]);
  add(28,[30,951,456,231],[
    step(tr("롱이 있을 수 있는 두 줄", "Locate Long's two possible wires", "确定Long可能所在的两根线"),
      tr("하보다 위에 10마리, 롱보다 위에 25마리가 있으므로 롱은 하보다 아래입니다. 하가 맨 위일 수 없어서 롱은 셋째나 넷째 줄입니다.", "With 10 birds above Ha and 25 above Long, Long is lower. Ha cannot be on the top wire, leaving only the third and fourth wires for Long.", "Ha上方有10只，Long上方有25只，所以Long在Ha下方。Ha不可能在第一根，Long只能在第三或第四根。"),
      [line(201,460,1002),line(167,376,1027)], [math("10<25")]),
    step(tr("나와 짱은 둘째와 셋째 줄", "Place Nha and Trang on wires two and three", "Nha和Trang在第二、第三根线"),
      tr("롱은 하보다 아래이므로 하가 있는 줄부터 롱 위까지 15마리가 있습니다. 따라서 첫째 줄 아래에는 적어도 15마리가 있어, 아래에 5마리인 나와 2마리인 짱은 첫째 줄에 있을 수 없습니다. 아래에 새가 있으므로 맨 아래도 아니고, 나는 둘째, 짱은 셋째 줄입니다.", "The wires from Ha's wire up to the one just above Long contain 15 birds. All of those wires are below the top wire, so Nha and Trang, with only 5 and 2 below, cannot be on the top. Neither is on the bottom. Nha is higher, hence second, and Trang third.", "从Ha所在的线到Long上一根线共有15只鸟，这些线都在最上方那根下面。下方只有5只的Nha与下方只有2只的Trang都不在第一根，也不在最下根。Nha位置较高，在第二根，Trang在第三根。"),
      [line(42,477,1050),line(45,389,1075)], [math("25−10=15")]),
    step(tr("셋째 줄의 짱과 롱은 다른 줄", "Use Trang's even count to place Long", "用Trang上方的偶数确定Long的位置"),
      tr("짱보다 위에 있는 새의 수는 2의 배수입니다. 롱은 위에 25마리가 있으므로 짱과 같은 셋째 줄에 있을 수 없습니다. 롱은 맨 아래, 짱보다 아래에 있는 2마리와 같은 줄입니다. 전체는 25+2=27마리입니다.", "Trang has an even number above, so she cannot share Long's wire with 25 above. Long is on the bottom wire, which has the two birds below Trang. There are 25+2=27 birds.", "Trang上方数量是2的倍数，不能与上方有25只的Long同在第三根。Long在最下根，正是Trang下方的2只所在处。总数25＋2＝27。"),
      [box(46,1156,116,1182)], [math("25+2=27")])
  ]);
  const net29=[519,316,267,145];
  const markedBlack=[586,395], leftLight=[534,431], bottomGray=[591,456], q=[638,359], r=[643,421],
    s=[689,322], t=[694,385], u=[747,349], v=[752,411];
  add(29,[497,83,455,530],[
    step(tr("한 면의 세 꼭짓점은 색이 각각 다름", "Read the three vertex colours on one face", "读出一个面上三个顶点的颜色"),
      tr("정팔면체의 마주 보는 꼭짓점은 세 쌍입니다. 한 면에는 각 쌍에서 꼭짓점이 하나씩 들어갑니다. 왼쪽의 색칠한 면에서 왼쪽 아래는 연한 회색, 오른쪽 아래는 진한 회색, 위쪽은 검정입니다.", "An octahedron has three pairs of opposite vertices, and each face uses one from each pair. In the coloured face, the lower-left vertex is light grey, the lower-right dark grey and the upper vertex black.", "正八面体有三对相对顶点，每个面从各对取一个。在已涂色的面上，左下是浅灰，右下是深灰，上方是黑色。"),
      [path(leftLight,markedBlack,bottomGray,leftLight),ring(...leftLight,5),ring(...bottomGray,5),ring(...markedBlack,5)],
      [], net29),
    step(tr("공유한 변의 양끝 색은 그대로", "Carry the colours across common edges", "沿公共棱传递端点颜色"),
      tr("이웃한 두 면은 공유한 두 꼭짓점의 색이 같습니다. 나머지 꼭짓점끼리는 정팔면체에서 마주 보므로 역시 같은 색입니다. 검정과 진한 회색을 공유하는 첫 조각의 새 꼭짓점은 연한 회색입니다.", "Adjacent faces keep the colours at both ends of their common edge. Their other two vertices are opposite on the folded solid, so they also share a colour. Across the first black–dark edge, the new vertex is light grey.", "相邻两面共享棱两端的颜色；另两个顶点折起后相对，颜色也相同。先跨过黑色与深灰色之间的棱，新的顶点是浅灰。"),
      [path(markedBlack,bottomGray),path(markedBlack,r,q,markedBlack),ring(...r,6)], [], net29),
    step(tr("점이 있는 면까지 한 면씩 따라가기", "Carry the three colours to the dotted region", "逐面把颜色传到有点的区域"),
      tr("표시한 변을 차례로 넘으면 새 꼭짓점의 색은 진한 회색, 검정, 연한 회색, 진한 회색, 연한 회색입니다. 점이 있는 부분은 마지막 연한 회색 꼭짓점에서 뻗은 곳입니다.", "Following the marked faces, the next vertex colours are dark grey, black, light grey, dark grey and light grey. The dotted region meets the final light-grey vertex.", "沿标出的面依次越过公共棱，新顶点的颜色依次是深灰、黑、浅灰、深灰、浅灰。有点的部分连到最后的浅灰色顶点。"),
      [path(q,r),path(q,t),path(s,t),path(t,u),ring(...v,7),ring(742,396,6)], [], net29)
  ]);
  add(30,[497,676,460,379],[
    step(tr("검정 구슬이 들어갈 두 상자", "Find where black pearls can go", "找出黑珠可能在哪两个盒子"),
      tr("표시를 보면 검정은 B나 C에만 들어갑니다. D를 열어 금색이면 바로 답이고, 빨강이면 A가 반드시 금색입니다.", "Only B and C can hold black pearls. Open D: if it contains gold, the location is known. If it contains red, A must contain gold.", "根据标签，黑珠只能在B或C。打开D，若是金珠便已找到；若是红珠，A只能是金珠。"),
      [box(703,870,805,956),box(852,870,954,956),box(552,966,655,1054)], [], [505,860,451,196]),
    step(tr("D가 분홍이나 흰색일 때", "Resolve the pink and white cases", "处理D是粉色或白色的情形"),
      tr("D가 분홍이면 E는 흰색, D가 흰색이면 E는 분홍입니다. 두 경우 모두 B에는 검정이 들어가야 하므로 C가 금색입니다. D의 네 가지 가능성 모두에서 금색 상자가 정해집니다.", "If D is pink, E is white; if D is white, E is pink. In either case B has to be black, forcing gold into C. All four possible contents of D therefore locate the gold.", "D为粉色时E为白色，D为白色时E为粉色。两种情况中B都只能装黑珠，C只能装金珠。检查D就能在四种可能下确定金珠位置。"),
      [box(551,966,654,1054),box(705,966,806,1054)], [], [505,860,451,196],
      table(tr("열어 본 D와 금색 상자", "Contents of D and location of gold", "D的颜色与金珠所在盒"),["D",tr("금색","Gold","金色")],
        [[tr("금색","Gold","金色"),"D"],[tr("빨강","Red","红色"),"A"],[tr("분홍 또는 흰색","Pink or white","粉色或白色"),"C"]]))
  ]);

  window.GFIELDKangaroo2025Grade78Board=Object.freeze(lessons);
})(window);
