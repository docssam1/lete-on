(function (root, factory) {
  "use strict";
  const builder = typeof module === "object" && module.exports
    ? require("./kangaroo-cyprus-board-data.js") : root.GFIELDKangarooCyprusBoardData;
  const data = factory(builder);
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2021Grade910 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function (builder) {
  "use strict";

  // GFIELD lessons aligned to the Mawhiba A4 paper, with one question per page.
  const questionBottoms = [
    899, 828, 804, 739, 739, 715, 559, 739, 804, 520,
    817, 739, 739, 710, 688, 688, 790, 739, 648, 683,
    724, 721, 739, 739, 705, 704, 749, 455, 590, 784
  ];
  const pageEnds = questionBottoms.map((_, index) => index + 1);
  const answers = "CBBBBCCCDEBCAAAEECCEEEAEBDDDCD";
  const questionFrames = questionBottoms.map(bottom => [40, 161, 677, bottom]);
  const { lesson, step, tr, line, rect, practice } = builder.forPaper(pageEnds, answers, questionFrames, {
    firstPage: 3, pointsPerPixel: [595.276 / 708, 841.89 / 1001]
  });

  return [
    lesson(1,"number","bound-the-third-occurrence-of-a-weekday",tr("한 달의 세 번째 목요일이 가능한 날짜 찾기","Bound the date of the third Thursday","确定一个月第三个星期四的日期范围"),tr("3월의 첫 목요일은 1일부터 7일 사이예요. 세 번째 목요일까지 며칠이 지나나요?","The first Thursday is between 1 and 7 March. How many days later is the third Thursday?","三月的第一个星期四在1日至7日。再过多少天是第三个星期四？"),[
      step(tr("세 번째 목요일은 15일부터 21일 사이예요","The third Thursday falls between the 15th and 21st","第三个星期四在15日至21日"),
        tr("첫 목요일에서 세 번째 목요일까지는 2주, 즉 14일이에요. 가장 빠른 1일과 가장 늦은 7일에 각각 14일을 더해요.","Two weeks, or 14 days, separate the first and third Thursdays. Add 14 to the earliest possible date 1 and latest possible date 7.","第一和第三个星期四相隔两周，也就是14天。最早1日、最晚7日分别加上14天。"),[77,575,631,665],
        [line(147,607,468,607)],["1 + 14 = 15","7 + 14 = 21"]),
      step(tr("3월 14일은 세 번째 목요일이 될 수 없어요","14 March cannot be the third Thursday","3月14日不可能是第三个星期四"),
        tr("2024년 3월 14일은 15일보다 이르므로 세 번째일 수 없어요. 실제 목요일은 7일, 14일, 21일 순서예요.","14 March 2024 comes before the earliest possible third Thursday. In 2024 the first three Thursdays were the 7th, 14th and 21st.","2024年3月14日早于第三个星期四的最早日期。该年前三个星期四依次是7日、14日、21日。"),[71,686,637,895],
        [rect(76,775,244,814)],["7 → 14 → 21"])
    ],practice(tr("어떤 달의 첫 월요일이 4일이라면 네 번째 월요일은 며칠인가요?","If the first Monday of a month is the 4th, on which date is the fourth Monday?","若某月第一个星期一是4日，第四个星期一是几日？"),25,tr("첫 번째에서 네 번째까지 3주인 21일이 지나므로 4＋21＝25일이에요.","The fourth comes three weeks after the first. Add 21 days: 4＋21＝25.","第一到第四个星期一相隔三周，即21天，所以是4＋21＝25日。"))),
    lesson(2,"data","read-a-temperature-graph-in-order",tr("온도의 오르내림을 꺾은선그래프에서 확인하기","Match temperature changes to a line graph","把气温变化与折线图一一对应"),tr("금요일에서 화요일까지 최고 기온을 순서대로 읽고 어느 날 가장 높고 낮은지 확인해요.","Read the five maximum temperatures in order and identify the highest and lowest days.","依次读出五天最高气温，找最高与最低的日期。"),[
      step(tr("토요일이 가장 낮고 월요일이 가장 높아요","Saturday is lowest and Monday is highest","周六最低，周一最高"),
        tr("기온은 −1, −2, 0, 6, 2°C 순서예요. 둘째 점이 가장 낮고 넷째 점이 가장 높아요.","The temperatures are −1, −2, 0, 6 and 2°C. The second point is lowest and the fourth is highest.","气温依次为−1、−2、0、6、2摄氏度。第二个点最低，第四个点最高。"),[163,284,547,503],
        [rect(246,365,319,404),rect(388,364,461,404)],["−1, −2, 0, 6, 2"]),
      step(tr("내려갔다가 두 번 오르고 다시 내려가는 것은 B예요","B falls, rises twice, then falls again","B先降、连升两次，再下降"),
        tr("금요일에서 토요일에는 내려가고, 일요일과 월요일에는 올라가요. 화요일에는 6에서 2로 내려가요. 다섯 점이 이 순서인 그래프는 B예요.","The graph falls from Friday to Saturday, rises through Sunday and Monday, and falls from 6 to 2 on Tuesday. B matches that order.","从周五到周六下降，周日和周一连续上升，周二从6降到2。符合这个顺序的是B。"),[274,649,475,728],
        [[[334,706],[363,712],[392,701],[421,668],[449,690]]],["↓ ↑ ↑ ↓"])
    ],practice(tr("월요일부터 목요일까지 최고 기온이 3, 1, 5, 2°C예요. 앞날보다 기온이 오른 날은 몇 번인가요?","The maximum temperatures from Monday to Thursday are 3, 1, 5 and 2°C. How many times does the temperature rise from the previous day?","周一至周四的最高气温是3、1、5、2摄氏度。比前一天上升了几次？"),1,tr("3→1은 내리고, 1→5는 오르고, 5→2는 내려요. 오른 날은 한 번이에요.","It falls from 3 to 1, rises from 1 to 5 and falls from 5 to 2. There is one rise.","3到1下降，1到5上升，5到2下降。共上升一次。"))),
    lesson(3,"geometry","compare-horizontal-lengths-at-different-heights",tr("같은 높이만큼 내려가는 빗길과 가로 길이 비교하기","Compare the sloping and horizontal parts of the paths","比较路线中的斜段与水平段"),tr("세 길은 모두 꼭대기에서 밑변까지 내려와요. 빗길의 합과 가로 길의 합을 따로 비교해요.","All three paths descend from the apex to the base. Compare their sloping lengths and horizontal lengths separately.","三条路都从顶点下到基底。分别比较斜段总长与水平段总长。"),[
      step(tr("세 길의 빗길을 합한 길이는 같아요","The total length of the sloping parts is the same","三条路的斜段总长相同"),
        tr("빗길은 모두 변 위에서 60°로 내려가요. 같은 높이만큼 내려가는 길이가 같으므로 세 경로의 빗길 전체는 각각 정삼각형 한 변과 같아요.","Every sloping part goes down a side at 60°. The same drop needs the same sloping length, so all sloping parts together equal one full side in every path.","所有斜段沿边以60°下行。相同落差对应相同的斜长，所以每条路线斜段总长等于一条边。"),[137,310,574,458],
        [line(210,325,189,360),line(232,360,254,397),line(172,397,148,434),
         line(354,324,312,397),line(396,397,410,421),line(297,421,291,434),
         line(496,325,475,360),line(517,360,553,421),line(440,421,433,434)]),
      step(tr("밑변은 같고 중간의 두 가로 길이만 달라요","The base is shared; only the two middle widths differ","底边共用，差别只在两条中间水平线"),
        tr("아래로 갈수록 가로 길이는 길어져요. P는 위·가운데, R은 위·아래, Q는 가운데·아래 가로 길을 지나므로 P＜R＜Q예요.","The widths grow from top to bottom. P uses the top and middle widths, R uses the top and lower, and Q uses the middle and lower. Hence P＜R＜Q.","水平线越往下越长。P走上、中两条，R走上、下两条，Q走中、下两条，所以P＜R＜Q。"),[138,310,574,457],
        [line(189,360,232,360),line(172,397,254,397),line(312,397,396,397),line(297,421,410,421),
         line(475,360,517,360),line(440,421,554,421)],["P < R < Q"])
    ],practice(tr("세 길의 빗길은 각각 18 m예요. 길 A의 가로 길은 2 m와 5 m, 길 B의 가로 길은 5 m와 8 m예요. B는 A보다 몇 m 더 긴가요?","Each path has 18 m of sloping parts. A has horizontal parts of 2 m and 5 m; B has 5 m and 8 m. How many metres longer is B?","每条路的斜段总长18米。A的水平段为2米与5米，B为5米与8米。B比A长多少米？"),6,tr("빗길과 공통인 5 m가 같으므로 가로 길 중 8−2＝6 m가 차이예요.","The sloping parts and one 5 m horizontal part cancel. The difference is 8−2＝6 m.","斜段和共有的5米水平段相抵，差为8−2＝6米。"))),
    lesson(4,"geometry","carry-widths-and-heights-through-adjacent-rectangles",tr("붙어 있는 직사각형의 가로·세로 길이 차례로 구하기","Find shared rectangle widths and heights in order","沿相邻长方形依次求相同的宽与高"),tr("왼쪽 위 직사각형의 넓이와 높이를 이용해 첫 열의 가로부터 구해요.","Use the top-left rectangle’s area and height to find the width of the first column.","用左上长方形的面积和高，先求第一列的宽。"),[
      step(tr("첫 열의 가로는 3 cm, 왼쪽 아래의 높이는 4 cm예요","The first column is 3 cm wide and its bottom rectangle is 4 cm high","第一列宽3厘米，左下高4厘米"),
        tr("높이 6 cm인 넓이 18 cm² 직사각형의 가로는 3 cm예요. 그 아래의 가로도 3 cm이므로 높이는 12÷3＝4 cm예요.","The top-left width is 18÷6＝3 cm. The lower-left rectangle has that same width, so its height is 12÷3＝4 cm.","左上宽18÷6＝3厘米。左下同样宽3厘米，所以高12÷3＝4厘米。"),[228,304,458,497],
        [rect(262,338,305,477)],["18 ÷ 6 = 3","12 ÷ 3 = 4"]),
      step(tr("가운데 열의 가로는 4 cm, 위쪽의 높이는 8 cm예요","The middle column is 4 cm wide and its top rectangle is 8 cm high","中列宽4厘米，中上高8厘米"),
        tr("가운데 아래도 높이가 4 cm이므로 가로는 16÷4＝4 cm예요. 그 위의 높이는 32÷4＝8 cm예요.","The middle bottom shares the height of 4 cm, so its width is 16÷4＝4 cm. Above it the height is 32÷4＝8 cm.","中下也高4厘米，宽16÷4＝4厘米。中上宽同样为4厘米，高32÷4＝8厘米。"),[230,300,466,499],
        [rect(303,312,359,477)],["16 ÷ 4 = 4","32 ÷ 4 = 8"]),
      step(tr("오른쪽 열은 가로 6 cm이고 마지막 높이는 5 cm예요","The last column is 6 cm wide, making the last height 5 cm","右列宽6厘米，右下高5厘米"),
        tr("오른쪽 위도 높이 8 cm이므로 가로는 48÷8＝6 cm예요. 오른쪽 아래에서 같은 가로로 30을 나누면 높이는 5 cm예요.","The upper right shares height 8 cm, giving width 48÷8＝6 cm. Divide 30 by that width to get the final height 5 cm.","右上也高8厘米，宽48÷8＝6厘米。右下同宽，高30÷6＝5厘米。"),[228,298,478,501],
        [rect(358,311,441,491),line(450,422,450,490)],["48 ÷ 8 = 6","30 ÷ 6 = 5"])
    ],practice(tr("두 직사각형이 같은 가로 길이로 위아래에 붙어 있어요. 위쪽은 높이 4 cm, 넓이 28 cm²예요. 아래쪽의 넓이가 42 cm²이면 높이는 몇 cm인가요?","Two rectangles stacked vertically share a width. The upper one is 4 cm high and has area 28 cm². The lower rectangle has area 42 cm². How high is it?","上下相接的两个长方形同宽。上面高4厘米，面积28平方厘米。下面面积42平方厘米，高多少厘米？"),6,tr("가로는 28÷4＝7 cm예요. 아래쪽의 높이는 42÷7＝6 cm예요.","The width is 28÷4＝7 cm. The lower height is 42÷7＝6 cm.","宽为28÷4＝7厘米。下面的高为42÷7＝6厘米。"))),
    lesson(5,"number","compare-the-deficit-and-winning-margin",tr("뒤진 점수와 이긴 점수의 차이로 후반 득점 구하기","Use the change in margin to find second-half scores","根据比分差的变化求下半场得分"),tr("홈팀이 5점 뒤진 상태에서 1점 앞서려면 후반에 상대보다 몇 점 더 내야 하나요?","How many more goals must the home team score in the second half to go from five behind to one ahead?","主队从落后5球变为领先1球，下半场必须比对手多进几球？"),[
      step(tr("홈팀은 후반에 상대보다 6골을 더 넣었어요","The home team gained six goals in the second half","主队下半场比对手多进6球"),
        tr("전반에 14−9＝5골 뒤졌어요. 후반에 그 차이를 메우고 한 골 더 앞섰으므로 후반 득점 차는 6골이에요.","At halftime the deficit was 14−9＝5. The home team made up that deficit and finished one ahead, a swing of six goals.","半场落后14−9＝5球，下半场追平并反超1球，所以下半场多进6球。"),[74,526,652,665],
        [line(89,560,634,560),line(89,637,641,637)],["14 − 9 = 5","5 + 1 = 6"]),
      step(tr("후반 12:6을 더하면 최종 21:20이에요","Adding the second-half 12:6 gives 21:20","下半场12比6，最终21比20"),
        tr("홈팀은 후반에 상대의 두 배를 넣었어요. 두 몫에서 한 몫을 뺀 차가 6이라 상대는 6골, 홈팀은 12골을 넣었어요.","The home team scored twice the visitors’ second-half goals. The difference, one of those shares, is six. The second-half scores are 12 and 6.","主队下半场进球数是客队的两倍，两份减一份等于6球。因此下半场主队12球、客队6球。"),[71,686,606,744],
        [rect(186,693,276,735)],["9 + 12 = 21","14 + 6 = 20"])
    ],practice(tr("홈팀이 전반을 6:9로 마쳤어요. 후반에는 상대의 두 배를 넣고 최종 한 골 차이로 이겼어요. 홈팀의 최종 득점은 몇 골인가요?","The home team trails 6:9 at halftime. In the second half it scores twice the visitors’ goals and wins by one. What is its final goal total?","半场主队以6比9落后。下半场主队进球数是客队两倍，最终赢一球。主队最终进了几球？"),14,tr("후반에 4골을 더 넣어야 해요. 상대는 4골, 홈팀은 8골이므로 홈팀은 6＋8＝14골이에요.","The second-half margin must be four. The guests score four and the home team eight, so its total is 6＋8＝14.","下半场主队须多进4球。客队进4球，主队进8球，共6＋8＝14球。"))),
    lesson(6,"geometry","match-the-triangular-gaps-to-half-rhombi",tr("마름모를 반으로 나눠 육각형의 빈 곳 넓이 구하기","Match each gap to half a rhombus","把空隙与半个菱形配对求面积"),tr("마름모의 짧은 대각선을 그어 바깥 빈 삼각형과 밑변과 높이를 비교해요.","Draw the short diagonal of a rhombus and compare the resulting triangle’s base and height with a gap.","画出菱形的短对角线，把半个菱形与相邻空白三角形的底和高比较。"),[
      step(tr("빈 삼각형 하나는 마름모 반쪽의 넓이와 같아요","One gap has the area of half a rhombus","一个空白三角形等于半个菱形的面积"),
        tr("위쪽 마름모의 짧은 대각선을 가로로 그어요. 대각선과 그 옆의 가로 선분은 길이가 같고, 두 삼각형은 같은 꼭짓점에서 같은 직선으로 내려 높이도 같아요.","Draw the upper rhombus’s short horizontal diagonal. It has the same length as the neighbouring horizontal segment, and both triangles have the same apex and height to that line.","画上方菱形的水平短对角线。它与相邻水平段一样长；两个三角形共用顶点，且到底所在直线的距离相同。"),[249,268,462,504],
        [[[260,330],[323,330],[354,276],[260,330]],[[323,330],[386,330],[354,276],[323,330]]],["5 ÷ 2 = 2.5"]),
      step(tr("마름모 여섯 개와 반쪽 여섯 개를 더해요","Combine six rhombi and six halves","六个菱形加六个半菱形"),
        tr("마름모 여섯 개의 넓이는 30 cm²예요. 빈 삼각형 여섯 개는 15 cm²이므로 정육각형의 넓이는 45 cm²예요.","The six rhombi total 30 cm². The six gaps total 15 cm², making the hexagon 45 cm².","六个菱形共30平方厘米，六个空白三角形共15平方厘米，正六边形面积是45平方厘米。"),[244,265,468,506],
        [[[260,330],[354,276],[448,330],[448,438],[354,492],[260,438],[260,330]]],["6 × 5 + 6 × 2.5 = 45"])
    ],practice(tr("같은 정육각형 그림에서 마름모 한 개의 넓이를 8 cm²로 바꾸면 정육각형의 넓이는 몇 cm²인가요?","In the same construction, each rhombus has area 8 cm². What is the hexagon’s area in square centimetres?","用同样方法拼成正六边形，每个菱形面积为8平方厘米。正六边形面积是多少平方厘米？"),72,tr("마름모 여섯 개는 48 cm², 반쪽 크기의 빈 삼각형 여섯 개는 24 cm²예요. 합은 72 cm²예요.","The six rhombi total 48 and the six half-rhombus gaps total 24, so the area is 72 cm².","六个菱形共48，每个空白是半个菱形，六个共24，合计72平方厘米。"))),
    lesson(7,"data","subtract-known-ages-from-the-total",tr("평균으로 전체 나이 합을 구해 같은 나이 찾기","Use the mean to find the shared age","用平均数求总年龄，再求相同的年龄"),tr("평균 나이에 인원수를 곱하면 여섯 명의 나이를 더한 값이 돼요.","Multiply the mean age by the group size to find the sum of the six ages.","平均年龄乘人数就是六人的年龄总和。"),[
      step(tr("여섯 명의 나이 합은 126이에요","All six ages add to 126","六人的年龄总和是126"),
        tr("평균 21세에 여섯 명을 곱하면 나이 합은 126이에요. 나이를 아는 세 명의 합은 19＋20＋21＝60이에요.","The mean age is 21 for six people, giving a sum of 126. The three known ages add to 19＋20＋21＝60.","六人平均21岁，总和126。三个已知年龄之和是19＋20＋21＝60。"),[72,332,652,463],
        [line(88,369,632,369),line(89,422,631,422)],["6 × 21 = 126","19 + 20 + 21 = 60"]),
      step(tr("남은 나이 합 66을 세 명에게 나눠요","Share the remaining 66 among three equal ages","把剩余66平分给三个同龄人"),
        tr("나머지 세 명의 합은 126−60＝66이에요. 나이가 모두 같으므로 바드르는 66÷3＝22세예요.","The remaining ages total 126−60＝66. The three are equal, so Badr is 66÷3＝22.","余下三人年龄共126−60＝66岁。三人同龄，巴德尔为66÷3＝22岁。"),[72,502,610,556],
        [rect(290,510,354,549)],["126 − 60 = 66","66 ÷ 3 = 22"])
    ],practice(tr("다섯 명의 평균이 16세예요. 두 명은 각각 13세, 16세이고 나머지 세 명은 같은 나이예요. 세 명은 각각 몇 살인가요?","The mean age of five people is 16. Two are 13 and 16; the other three are the same age. How old is each of the three?","五人的平均年龄16岁。两人分别13岁、16岁，另外三人同龄。他们各几岁？"),17,tr("나이 합 80에서 13＋16＝29를 빼면 51이에요. 51÷3＝17세예요.","Subtract 29 from the total of 80 to leave 51. Then 51÷3＝17.","总和80减去13＋16＝29，余51，51÷3＝17岁。"))),
    lesson(8,"geometry","subtract-square-sides-from-a-rectangle-perimeter",tr("정사각형 한 변의 길이로 작은 직사각형의 둘레 구하기","Use the corner square to find the smaller perimeter","用角上正方形的边长求小长方形周长"),tr("넓이가 9 cm²인 정사각형의 한 변은 몇 cm인가요?","What is the side length of a square of area 9 cm²?","面积为9平方厘米的正方形边长是多少？"),[
      step(tr("큰 직사각형의 가로와 세로에서 3 cm씩 줄어요","The smaller rectangle loses 3 cm in each dimension","小长方形的宽和高各减少3厘米"),
        tr("정사각형의 한 변은 3 cm예요. ABCD는 큰 직사각형에서 왼쪽 너비 3 cm와 위쪽 높이 3 cm를 빼고 남은 부분이에요.","The corner square has side 3 cm. ABCD leaves off the 3 cm strip on the left and the 3 cm strip at the top.","角上的正方形边长3厘米。ABCD比大长方形少左边宽3厘米的部分和上边高3厘米的部分。"),[193,281,526,466],
        [rect(205,294,293,381),line(207,438,291,438),line(491,296,491,380)],["3 × 3 = 9"]),
      step(tr("둘레에서 3 cm를 네 번 빼요","The perimeter loses four lengths of 3 cm","周长减少四个3厘米"),
        tr("가로 두 변과 세로 두 변이 각각 3 cm씩 짧아져 둘레는 12 cm 줄어요. 30 cm에서 빼면 18 cm예요.","Each of the two widths and two heights shrinks by 3 cm, reducing the perimeter by 12 cm. The result is 30−12＝18 cm.","两条宽与两条高各短3厘米，周长缩短12厘米。结果为30−12＝18厘米。"),[192,275,523,471],
        [rect(292,380,491,438)],["30 − 4 × 3 = 18"])
    ],practice(tr("큰 직사각형의 둘레는 42 cm예요. 가로와 세로가 각각 4 cm씩 짧아진 작은 직사각형의 둘레는 몇 cm인가요?","A rectangle’s perimeter is 42 cm. A smaller rectangle is 4 cm shorter in both width and height. What is its perimeter?","大长方形的周长是42厘米。小长方形的宽与高都比它短4厘米。小长方形的周长是多少厘米？"),26,tr("가로 두 변과 세로 두 변에서 4 cm씩 빼면 42−16＝26 cm예요.","Subtract 4 cm from each of four sides: 42−16＝26 cm.","四条边各少4厘米，所以42−16＝26厘米。"))),
    lesson(9,"geometry","combine-area-and-angle-conditions-to-find-a-triangle",tr("넓이와 변·각 조건을 모두 만족하는 삼각형 찾기","Find the triangle that meets all the area, side and angle conditions","找出同时满足面积、边和角条件的三角形"),tr("이미 나온 두 삼각형의 넓이, 직각, 길이가 같은 두 변을 각각 확인해요.","Check each given triangle’s area, right angle and equal sides.","分别检查已给两个三角形的面积、直角和等长的边。"),[
      step(tr("두 삼각형은 모두 직각이고 오른쪽만 이등변이에요","Both are right triangles, but only the right-hand one is isosceles","两者皆为直角三角形，只有右边的等腰"),
        tr("왼쪽은 밑변 5, 높이 4라서 넓이 10이에요. 오른쪽은 두 직각변이 4씩이라 이등변이고 넓이는 8이에요.","The left triangle has base 5 and height 4, for area 10. The right one has equal perpendicular sides of 4, so it is isosceles and has area 8.","左图底5、高4，面积10。右图两条直角边均为4，既等腰，面积也为8。"),[214,284,492,419],
        [line(248,314,248,390),line(248,390,343,390),line(382,314,458,314),line(382,314,382,390)],["5 × 4 ÷ 2 = 10","4 × 4 ÷ 2 = 8"]),
      step(tr("D는 직각이 없는 이등변삼각형이고 넓이는 8이에요","D has equal sides, no right angle and area 8","D等腰，无直角，面积为8"),
        tr("세 번째는 직각이 없어야 하고 이등변이어야 해요. D의 꼭짓점은 밑변의 가운데 바로 아래에 있어요. 밑변과 높이가 네 칸이라 오른쪽 삼각형과 같은 넓이 8이에요.","The third must be isosceles without a right angle. D’s vertex lies under the midpoint of the base. Its base and height are four cells each, so it matches area 8.","第三个不能有直角，且须等腰。D顶点正对底边中点，底和高都是四格，面积同右图为8。"),[72,711,242,838],
        [line(149,746,211,746),line(180,744,180,809)],["4 × 4 ÷ 2 = 8"])
    ],practice(tr("밑변이 8 cm이고 꼭짓점에서 밑변의 중점으로 내린 높이가 3 cm인 이등변삼각형이 있어요. 넓이는 몇 cm²인가요?","An isosceles triangle has base 8 cm and altitude 3 cm to its midpoint. What is its area in square centimetres?","等腰三角形的底长8厘米，顶点到底边中点的高为3厘米。面积是多少平方厘米？"),12,tr("삼각형의 넓이는 8×3÷2＝12 cm²예요.","The triangle’s area is 8×3÷2＝12 cm².","面积为8×3÷2＝12平方厘米。"))),
    lesson(10,"algebra","equate-a-subtraction-and-a-fraction-of-a-number",tr("같은 결과가 되는 뺄셈과 곱셈을 등식으로 나타내기","Set the subtraction and product equal","把相同结果的减法与乘法列成等式"),tr("처음 수를 x로 두고 10분의 1을 뺀 식과 10분의 1을 곱한 식을 각각 써요.","Let x be the starting number, and write the result of subtracting one tenth and the result of taking one tenth of x.","设原数为x，分别写出减去十分之一与乘十分之一的结果。"),[
      step(tr("두 식의 값이 같으므로 방정식을 세워요","The two results give one equation","两种结果相同，所以列成方程"),
        tr("10분의 1을 뺀 수는 x−0.1, 10분의 1을 곱한 수는 0.1x예요. 둘을 같게 놓고 양쪽에 10을 곱해요.","Subtracting one tenth gives x−0.1. Multiplying by one tenth gives 0.1x. Set them equal and multiply both sides by 10.","减去十分之一得x−0.1，乘十分之一得0.1x。两式相等，两边同时乘10。"),[77,310,651,406],
        [rect(286,332,322,370),rect(236,363,267,400)],["x − 0.1 = 0.1x","10x − 1 = x"]),
      step(tr("x의 아홉 배가 1이므로 x는 9분의 1이에요","Nine times x is 1, so x is one ninth","9x等于1，所以x为九分之一"),
        tr("양변에서 x를 빼고 1을 더하면 9x＝1이에요. 양변을 9로 나누면 처음 수는 9분의 1이에요.","Subtract x from both sides and add 1 to get 9x＝1. Divide both sides by 9 to find one ninth.","两边减去x，再加1，得到9x＝1。两边除以9，原数是九分之一。"),[491,466,593,528],
        [rect(512,476,582,515)],["9x = 1","x = 1/9"])
    ],practice(tr("어떤 수에서 2를 뺀 값과 그 수의 3분의 1이 같아요. 처음 수는 얼마인가요?","A number minus 2 equals one third of the number. What is the number?","一个数减2等于它的三分之一。原数是多少？"),3,tr("x−2＝x÷3의 양변에 3을 곱하면 3x−6＝x예요. 2x＝6이라서 x＝3이에요.","Multiply x−2＝x÷3 by 3 to get 3x−6＝x. Then 2x＝6 and x＝3.","x−2＝x÷3两边乘3，得3x−6＝x。于是2x＝6，x＝3。"))),
    lesson(11,"number","count-start-intervals-and-the-last-burn",tr("아홉 번의 점화 간격과 마지막 연소 시간 더하기","Add the nine lighting intervals and the last burn","相加九次点燃间隔与最后一支的燃烧时间"),tr("다음 불꽃 막대에 불을 붙일 때 앞선 막대는 길이의 10분의 9가 탄 상태예요.","Each next sparkler is lit after nine tenths of the previous sparkler has burned.","点燃下一支时，前一支已经烧掉十分之九。"),[
      step(tr("점화 사이의 간격은 108초예요","The time between lights is 108 seconds","相邻两次点燃相隔108秒"),
        tr("막대 하나가 다 타는 데 120초가 걸려요. 다음 막대를 켜기까지 10분의 9가 타므로 120×0.9＝108초예요.","Each sparkler burns for 120 seconds. The next is lit after nine tenths of that time: 120×0.9＝108 seconds.","每支完全烧完需120秒。下一支在前一支烧掉十分之九时点燃，间隔120×0.9＝108秒。"),[76,390,644,532],
        [line(88,447,632,447),line(91,475,637,475)],["120 × 9/10 = 108"]),
      step(tr("열 번째 막대는 972초에 켜고 1092초에 다 타요","The tenth starts at 972 seconds and ends at 1092","第十支在972秒点燃，1092秒烧完"),
        tr("첫 막대부터 열 번째까지 점화 간격이 아홉 번이에요. 아홉 번의 108초에 마지막 막대가 타는 120초를 더하면 18분 12초예요.","There are nine intervals before the tenth sparkler starts. Add its full 120-second burn to 9×108 to get 18 minutes 12 seconds.","点到第十支前有九次间隔。9×108再加最后一支完整的120秒，得到18分12秒。"),[69,639,630,685],
        [rect(74,645,244,685)],["9 × 108 + 120 = 1092","1092 = 18 × 60 + 12"])
    ],practice(tr("양초 네 개가 각각 완전히 타는 데 60초가 걸려요. 앞 양초가 반만 남을 때마다 다음 양초에 불을 붙이면 모두 다 타기까지 몇 초 걸리나요?","Four candles each burn for 60 seconds. Light each next candle when half of the previous one remains. How many seconds until all four have burned out?","四支蜡烛每支燃尽需60秒。前一支剩一半时点下一支。从开始到全烧完需多少秒？"),150,tr("점화 간격은 30초씩 세 번이에요. 마지막 60초까지 더해 3×30＋60＝150초예요.","Three 30-second intervals precede the last full burn. The total is 3×30＋60＝150 seconds.","三个30秒间隔，再加最后一支的60秒，共3×30＋60＝150秒。"))),
    lesson(12,"counting","count-ways-to-the-step-before-a-gap",tr("건너뛰어야 하는 계단 바로 앞까지 가는 방법 세기","Count the routes to the step just before the gap","数出到达坏台阶前一阶的走法"),tr("6번을 밟지 않으려면 어디에서 어디로 두 칸 올라야 하나요?","Which two-step jump avoids touching step 6?","要避开第6阶，必须从哪里跨两阶到哪里？"),[
      step(tr("5번에서 7번으로 건너야 해요","Jump from step 5 to step 7","必须从第5阶跨到第7阶"),
        tr("한 번에 최대 두 칸만 가므로 6번을 건너려면 5번에서 7번으로 가야 해요. 7번에서는 8번으로 한 칸만 남아요.","With a maximum jump of two steps, the only way across the gap is from 5 to 7. After that there is just the single step to 8.","每次最多跨两阶，越过第6阶只能由5到7。之后从7到8只有一步。"),[76,555,649,651],
        [line(87,611,618,611),line(87,643,464,643)],["5 → 7 → 8"]),
      step(tr("5번에 오르는 방법이 여덟 가지예요","There are eight ways to reach step 5","到第5阶共有八种走法"),
        tr("각 칸에는 한 칸 전이나 두 칸 전에서만 와요. 바닥부터 5번까지 경우의 수를 차례로 더하면 1, 1, 2, 3, 5, 8이에요. 그 뒤 경로는 한 가지예요.","Each step can be entered from one or two steps below. The route counts from the floor to step 5 are 1, 1, 2, 3, 5 and 8. After that the route is forced.","每阶只能从前一阶或前两阶到达。地面至第5阶的方法数依次是1、1、2、3、5、8。之后只有一种走法。"),[70,682,583,749],
        [rect(292,693,354,734)],["1, 1, 2, 3, 5, 8"])
    ],practice(tr("7번까지 있는 계단을 한 칸 또는 두 칸씩 올라요. 5번 계단을 밟을 수 없다면 7번에 도착하는 방법은 몇 가지인가요?","Climb to step 7 taking one or two steps at a time. Step 5 cannot be used. How many routes reach step 7?","每次上1阶或2阶到第7阶，但不能踩第5阶。有几种走法？"),5,tr("4번에서 6번으로 건너 7번에 가야 해요. 바닥에서 4번까지의 방법 수는 1, 1, 2, 3, 5라서 답은 5가지예요.","The final route is forced: 4 to 6 to 7. Counts from the floor through step 4 are 1, 1, 2, 3, 5, so the answer is five.","最后必须从4到6再到7。地面至第4阶的方法数为1、1、2、3、5，故共5种。"))),
    lesson(13,"number","count-intersections-twice-to-find-each-ring-sum",tr("세 고리의 교점에서 두 번씩 세는 수 이용하기","Count each intersection twice to find each ring’s total","交点各数两次，求每个圆环的和"),tr("교점에 있는 수는 두 고리에 속해요. 고리 세 개의 합을 모두 더하면 각 수가 몇 번씩 더해지나요?","Each intersection belongs to two rings. How often is each number counted when the three ring totals are added?","交点上的数属于两个圆环。把三个圆环的和相加，每个数算几次？"),[
      step(tr("고리 한 개에 적힌 수의 합은 14예요","The numbers on each ring sum to 14","每个圆环上的数之和是14"),
        tr("1부터 6까지의 합은 21이에요. 고리 셋의 합에서는 각 수를 두 번씩 더해 42가 돼요. 세 고리의 합이 같으므로 각각 14예요.","Numbers 1 through 6 total 21. Each belongs to two rings, so the ring totals together give 42. Each equal ring total is 14.","1至6的和是21。每个数被两个圆环计入，三个圆环总和42；每环的和相同，所以各为14。"),[229,270,479,510],
        [rect(276,348,301,377),rect(405,349,431,377),rect(323,399,347,425),rect(361,398,385,425)],["2 × (1 + 2 + 3 + 4 + 5 + 6) ÷ 3 = 14"]),
      step(tr("맨 위 고리에 없는 두 수의 합은 7이에요","The two values outside the upper ring add to 7","上环之外的两个数之和是7"),
        tr("위 고리에 놓인 네 수의 합은 14예요. 21에서 14를 빼면 위 고리 밖의 6과 물음표의 합은 7이에요. 물음표는 1이에요.","The four points on the upper ring total 14. The two outside it, 6 and the unknown, total 21−14＝7. The unknown is 1.","上环四点合计14。上环之外的6和问号合计21−14＝7，所以问号是1。"),[235,274,476,511],
        [rect(339,365,368,395),rect(339,462,369,490)],["21 − 14 − 6 = 1"])
    ],practice(tr("세 고리의 교점에 1부터 6까지 한 번씩 쓰고 고리의 합을 같게 했어요. 맨 위 고리에 없는 두 수 중 하나가 5라면 다른 수는 얼마인가요?","Place 1 to 6 once at the intersections of three rings so that their totals are equal. If one of the two values outside the top ring is 5, what is the other?","将1至6各填一次，使三个圆环的和相同。上环之外的两个数中一个是5，另一个是几？"),2,tr("위 고리의 합은 14, 전체는 21이에요. 빠진 두 수의 합 7에서 5를 빼면 2예요.","The top sum is 14 out of 21. Subtract 5 from the missing total of 7 to get 2.","上环和是14，总和21。其余两数和为7，减去5得2。"))),
    lesson(14,"number","use-the-least-common-multiple-after-subtracting-the-remainder",tr("공통 나머지를 빼고 공배수 찾기","Subtract the remainder and find common multiples","减去相同余数后找公倍数"),tr("어느 수로 나누어도 나머지가 5라면 그 수에서 5를 뺀 값은 어떤 수들의 공배수인가요?","If the remainder is 5 in every division, which numbers must divide the original number minus 5?","每次相除都余5，那么原数减5能被哪些数整除？"),[
      step(tr("5를 빼면 6, 7, 8, 9로 모두 나누어떨어져요","After subtracting 5 the result is divisible by 6, 7, 8 and 9","减去5后能被6、7、8、9整除"),
        tr("6, 7, 8, 9의 최소공배수는 2³×3²×7＝504예요. 따라서 가능한 수는 504의 배수보다 5 큰 수예요.","The least common multiple of 6, 7, 8 and 9 is 2³×3²×7＝504. A qualifying number is 5 more than a multiple of 504.","6、7、8、9的最小公倍数是2³×3²×7＝504。满足的数比504的某个倍数大5。"),[75,562,649,625],
        [line(88,587,625,587)],["8 × 9 × 7 = 504"]),
      step(tr("2021보다 작은 수는 5, 509, 1013, 1517이에요","The smaller numbers are 5, 509, 1013 and 1517","小于2021的数有5、509、1013、1517"),
        tr("504의 0배부터 3배에 각각 5를 더해요. 0배에 더한 5도 양의 정수이며 조건을 만족해요. 4배에 더하면 2021이라 범위에서 빠져요.","Add 5 to multiples from zero through three. The zero multiple gives 5, which is positive and qualifies. The fourth multiple plus 5 is 2021 and is excluded.","504的0至3倍各加5都符合，0倍加5得到正整数5。第4倍加5是2021，不在范围内。"),[71,657,615,736],
        [rect(79,671,144,708)],["5, 509, 1013, 1517","504 × 4 + 5 = 2021"])
    ],practice(tr("4와 6으로 나눌 때 모두 나머지가 1인, 40보다 작은 양의 정수는 몇 개인가요?","How many positive integers below 40 leave a remainder of 1 when divided by either 4 or 6?","小于40的正整数中，除以4或6都余1的有几个？"),4,tr("12의 배수에 1을 더한 1, 13, 25, 37이 돼요. 모두 네 개예요.","Add 1 to a multiple of 12: 1, 13, 25 and 37. There are four.","在12的倍数上加1，得到1、13、25、37，共四个。"))),
    lesson(15,"geometry","use-a-diameter-and-equal-radii-to-find-the-angle",tr("지름을 보는 원주각과 반지름이 같은 삼각형 이용하기","Use the diameter angle and equal radii","用直径所对的角与等长半径求角度"),tr("지름의 왼쪽 끝을 A, 오른쪽을 B, 오른쪽 위 원 위의 점을 C, 왼쪽 원 위의 점을 D라 해요.","Call the diameter endpoints A and B, the upper-right point C and the left point on the arc D.","记直径左右端为A、B，右上圆弧上的点为C，左边圆弧上的点为D。"),[
      step(tr("지름을 보는 각은 직각이고 남은 각은 23°예요","The diameter gives a right angle and leaves 23°","直径所对圆周角是直角，余角为23°"),
        tr("지름 AB를 보는 ∠ACB는 90°예요. 따라서 ∠CAO는 180°−90°−67°＝23°예요. OA와 OC는 반지름이라 ∠ACO도 23°예요.","The diameter AB subtends ∠ACB＝90°. Angle CAO is therefore 23°. OA and OC are equal radii, so ∠ACO is also 23°.","直径AB所对的∠ACB为90°，所以∠CAO为23°。OA和OC都是半径，∠ACO也为23°。"),[186,258,525,451],
        [[[202,422],[458,312],[506,422],[202,422]],line(353,422,458,312)],["180° − 90° − 67° = 23°"],
        [[196,437,"A"],[508,437,"B"],[466,307,"C"]]),
      step(tr("32°에서 23°를 빼면 9°예요","Subtract 23° from 32° to get 9°","从32°减去23°得到9°"),
        tr("OD와 OC도 반지름이어서 ∠DCO는 ∠CDO와 같은 32°예요. ∠DCO에서 ∠ACO의 23°를 빼면 α는 9°예요.","OD and OC are equal radii, so ∠DCO equals ∠CDO＝32°. Subtract ∠ACO＝23° to find α＝9°.","OD与OC同为半径，∠DCO＝∠CDO＝32°。减去∠ACO的23°，得α＝9°。"),[186,262,530,456],
        [[[209,374],[458,311],[352,422],[209,374]],line(202,422,458,311)],["32° − 23° = 9°"],
        [[202,366,"D"],[467,305,"C"]])
    ],practice(tr("원의 지름을 AB, 원 위의 점을 C라 해요. ∠ABC가 58°이면 ∠CAB는 몇 도인가요?","AB is a diameter and C is on the circle. If ∠ABC measures 58°, what is ∠CAB in degrees?","AB为直径，C在圆上。若∠ABC为58°，∠CAB是多少度？"),32,tr("지름을 보는 ∠ACB는 90°이므로 ∠CAB＝180°−90°−58°＝32°예요.","The angle ACB subtended by the diameter is 90°, leaving 180°−90°−58°＝32°.","直径所对的∠ACB是90°，故∠CAB＝180°−90°−58°＝32°。"))),
    lesson(16,"counting","filter-team-sizes-by-total-and-a-subset",tr("네 몫 조건과 팀 인원으로 먼저 출발한 팀 찾기","Use the four-share total and the remaining team sizes","用四等份的总人数和组队条件找先出发的队"),tr("남은 학생 중 여학생이 남학생의 세 배라면 남은 전체 인원은 4의 배수예요.","With three times as many girls as boys remaining, the total remaining must be divisible by four.","剩下女生是男生的三倍，所以剩余总人数是4的倍数。"),[
      step(tr("먼저 출발한 팀은 9명, 17명, 21명 중 하나예요","The departed team can have 9, 17 or 21 members","先出发的队只能有9、17或21人"),
        tr("전체 81명에서 팀 하나를 뺀 나머지가 4의 배수여야 해요. 9, 17, 21을 빼면 각각 72, 64, 60명이고, 15나 19를 빼면 조건에 맞지 않아요.","Removing one team from 81 must leave a multiple of four. Removing 9, 17 or 21 leaves 72, 64 or 60. Removing 15 or 19 does not work.","81人减去一队后必须是4的倍数。减9、17或21得到72、64或60，减15或19不符合。"),[77,422,650,593],
        [line(91,507,634,507),line(91,532,630,532)],["81 − 9 = 72","81 − 17 = 64","81 − 21 = 60"]),
      step(tr("남학생 15명을 만들 수 있는 21명 팀이 먼저 나갔어요","Only removing 21 leaves a possible 15-boy group","只有21人队先出发，才可留下15名男生"),
        tr("남학생은 남은 전체의 4분의 1인 18, 16, 15명 중 하나예요. 해당 팀 크기를 비교하면 18과 16은 한 팀도 두 팀의 합도 될 수 없어요. 21명 팀이 나간 뒤 15명 팀은 남학생, 나머지 세 팀은 여학생이에요.","The remaining boy counts would be 18, 16 or 15. Neither 18 nor 16 can be built from the available whole teams. Removing 21 leaves a 15-boy team and three girls’ teams.","剩下男生须为总数的四分之一，即18、16或15人。18和16都无法用余下完整队伍凑出。21人队出发后，15人队是男生，余下三队是女生。"),[73,639,608,691],
        [rect(505,648,577,682)],["60 ÷ 4 = 15","9 + 17 + 19 = 45"])
    ],practice(tr("남학생 12명과 여학생 36명이 기다려요. 여학생이 남학생의 세 배라는 조건에서 남학생은 전체의 몇 분의 1인가요? 분모를 써요.","Twelve boys and 36 girls are waiting. The girls outnumber the boys by three to one. Write the denominator of the unit fraction for the boys’ share.","有12名男生和36名女生在等候，女生是男生的三倍。男生占总数的几分之一？写分母。"),4,tr("전체 48명 중 12명이므로 4분의 1이에요. 분모는 4예요.","The boys are 12 out of 48, or one fourth. The denominator is 4.","48人中男生有12人，占四分之一，分母为4。"))),
    lesson(17,"counting","count-pairs-that-reverse-order",tr("순서가 뒤바뀐 자동차의 쌍","Pairs of cars that switch order","顺序颠倒的汽车对"),tr("출발과 도착에서 앞뒤가 뒤바뀐 두 자동차를 찾아보세요.","Compare the starting and finishing orders. Look for pairs whose relative order changes.","比较起点和终点的排列，找出相对顺序颠倒的汽车对。"),[
      step(tr("앞뒤가 뒤바뀐 쌍마다 적어도 한 번 추월해요","Every reversed pair requires an overtake","每对顺序颠倒的车至少互相超越一次"),
        tr("Ⅲ은 Ⅰ·Ⅱ와, Ⅴ는 Ⅰ·Ⅱ·Ⅳ와, Ⅳ는 Ⅱ와 앞뒤가 바뀌어요. 서로 다른 여섯 쌍이므로 적어도 6점이에요.","III switches order with I and II. V switches with I, II and IV. IV switches with II. The six different pairs require at least six points.","Ⅲ与Ⅰ、Ⅱ的顺序颠倒；Ⅴ与Ⅰ、Ⅱ、Ⅳ的顺序颠倒；Ⅳ与Ⅱ的顺序颠倒。六对车至少得6分。"),[135,497,560,646],
        [rect(296,500,326,533),rect(446,500,480,533),rect(146,610,226,642)],["2 + 3 + 1 = 6"]),
      step(tr("여섯 번 추월해서 도착 순서를 만들 수 있어요","Six overtakes can produce the finish order","六次超车就能得到终点顺序"),
        tr("Ⅲ을 맨 앞으로 두 칸, Ⅴ를 둘째로 세 칸 옮겨요. 마지막으로 Ⅳ가 Ⅱ를 추월하면 Ⅲ, Ⅴ, Ⅰ, Ⅳ, Ⅱ가 돼요.","Move III two places to the front, then V three places into second. Finally IV passes II. The order is III, V, I, IV, II.","把Ⅲ向前移两位到第一，再把Ⅴ向前移三位到第二。最后Ⅳ超过Ⅱ，顺序就是Ⅲ、Ⅴ、Ⅰ、Ⅳ、Ⅱ。"),[137,590,552,650],
        [line(148,617,505,617)],["2 + 3 + 1 = 6"])
    ],practice(tr("1, 2, 3, 4 순으로 출발한 자동차가 3, 1, 4, 2 순으로 도착했어요. 추월은 적어도 몇 번 있었나요?","Cars start in order 1, 2, 3, 4 and finish 3, 1, 4, 2. What is the least number of overtakes?","四辆车出发顺序是1、2、3、4，到达顺序是3、1、4、2。至少有几次超车？"),3,tr("3이 1과 2를, 4가 2를 추월하면 돼요. 이 세 쌍의 앞뒤가 모두 바뀌므로 최소 3번이에요.","Let 3 pass 2 and 1, then let 4 pass 2. Those three reversed pairs also prove that three is the minimum.","让3超过2和1，再让4超过2。三对车的顺序都颠倒了，所以最少超车3次。"))),
    lesson(18,"algebra","count-increments-through-overlapping-squares",tr("겹친 정사각형에서 더한 횟수 찾기","Track additions in the overlapping squares","用重叠的正方形追踪加数次数"),tr("가운데 칸은 가능한 네 가지 2×2 정사각형에 모두 들어가요.","The centre cell belongs to all four possible 2×2 squares.","中心格属于四个可能的2×2正方形。"),[
      step(tr("가운데의 47은 전체 횟수예요","The centre value 47 counts every move","中心格47等于总操作次数"),
        tr("윗변 가운데의 18은 위쪽 두 정사각형을 고른 횟수의 합이에요. 왼쪽 아래의 13은 왼쪽 아래 정사각형을 고른 횟수예요.","The 18 at the top counts moves on the top two squares. The 13 at the bottom left counts moves on the bottom-left square.","上边中央的18来自上方两个正方形，左下角的13只来自左下方的正方形。"),[344,290,535,468],
        [rect(413,315,449,354),rect(413,363,449,399),rect(367,416,400,447)],["47 = 18 + 13 + ?"]),
      step(tr("오른쪽 아래를 고른 횟수만 남겨요","Isolate the moves on the bottom-right square","求右下方正方形的操作次数"),
        tr("전체 47회에서 위쪽의 18회와 왼쪽 아래의 13회를 빼면 16회예요. 물음표 칸은 오른쪽 아래 정사각형에만 들어가므로 16이에요.","Subtract 18 and 13 from 47 to get 16. Only the bottom-right square contains the question-mark cell, so its value is 16.","47减去18和13得16。问号格只属于右下方的正方形，所以填16。"),[355,308,522,460],
        [rect(411,355,520,459),rect(466,414,503,448)],["47 − 18 − 13 = 16"])
    ],practice(tr("같은 방법으로 수를 더했어요. 가운데가 40, 윗변 가운데가 14, 왼쪽 아래가 9라면 오른쪽 아래는 얼마인가요?","The same game gives 40 in the centre, 14 in the top middle and 9 at the bottom left. What is at the bottom right?","按同样的规则加数。中心格是40，上边中央是14，左下角是9。右下角是几？"),17,tr("40에서 위쪽의 14와 왼쪽 아래의 9를 빼요. 40−14−9＝17이에요.","Subtract the top 14 and the bottom-left 9 from the total 40 to get 17.","从总次数40中减去上方的14和左下方的9，得到17。"))),
    lesson(19,"geometry","sum-the-angle-spaces-around-a-hexagon",tr("육각형 내각과 색칠한 각의 합","Interior angles and shaded angles","六边形内角与阴影角之和"),tr("육각형 위쪽 네 꼭짓점은 한 바퀴, 밑변 양 끝은 반 바퀴에서 내각을 빼요.","Use full turns at the upper four vertices and straight angles at the two ends of the base.","上方四个顶点用周角，底边两端用平角，再减去各处的内角。"),[
      step(tr("밑변을 포함하면 육각형이에요","The base completes a hexagon","加上底边，图形是六边形"),
        tr("꼭짓점 여섯 개의 내각의 합은 삼각형 네 개의 내각의 합과 같아요. 4×180°＝720°예요.","Six vertices give the same interior-angle sum as four triangles: 4×180°＝720°.","六个顶点的内角和等于四个三角形的内角和，即4×180°＝720°。"),[170,267,510,505],
        [[[217,480],[276,360],[324,408],[372,289],[420,456],[494,480],[217,480]]],["(6 − 2) × 180° = 720°"]),
      step(tr("네 바퀴와 두 반 바퀴에서 720°를 빼요","Subtract 720° from four full and two half turns","从四个周角和两个平角中减去720°"),
        tr("위쪽 네 곳은 색칠한 각과 내각이 합쳐 360°예요. 밑변 양 끝은 각각 180°예요. 여섯 내각을 한꺼번에 빼면 1080°예요.","At each upper vertex, the mark and the interior angle total 360°. At each base endpoint they total 180°. Subtract all six interior angles to get 1080°.","上方四处，阴影角加内角各为360°；底边两端各为180°。减去六个内角，得1080°。"),[169,251,527,501],
        [rect(242,330,292,376),rect(308,377,331,403),rect(344,259,397,303),rect(408,429,444,459),rect(191,453,223,482),rect(464,453,516,482)],["4 × 360° + 2 × 180° − 720° = 1080°"])
    ],practice(tr("오각형의 세 꼭짓점에는 360°에서 내각을 뺀 각을, 나머지 두 꼭짓점에는 180°에서 내각을 뺀 각을 표시했어요. 다섯 각의 합은 몇 도인가요?","At three vertices of a pentagon mark 360° minus the interior angle. At the other two mark 180° minus the interior angle. What is the sum, in degrees?","五边形的三个顶点各标出360°减内角，其余两个顶点各标出180°减内角。五个标出的角之和是多少度？"),900,tr("오각형의 내각의 합은 540°예요. 3×360°＋2×180°−540°＝900°예요.","The interior angles sum to 540°. The marked sum is 3×360°＋2×180°−540°＝900°.","五边形内角和为540°。所标角之和为3×360°＋2×180°−540°＝900°。"))),
    lesson(20,"algebra","subtract-overlapping-pairs-in-an-alternating-sum-strip",tr("이웃한 두 합에서 공통인 수 빼기","Subtract the overlapping pair sums","相邻两组和相减"),tr("첫째·둘째 칸의 합과 둘째·셋째 칸의 합을 비교해요.","Compare the first two entries with the second and third entries.","比较第1、2格的和与第2、3格的和。"),[
      step(tr("홀수 번째 칸의 수는 하나씩 커져요","The odd-numbered entries increase by 1","奇数位置的数依次增加1"),
        tr("두 합의 차는 1이고 둘째 칸은 공통이에요. 따라서 셋째 칸은 첫째 칸보다 1 커요. 같은 이유로 다섯째와 일곱째도 차례로 1씩 커져요.","The sums differ by 1 and share the second entry. The third is 1 more than the first. The same comparison gives each next odd-position entry.","两组和相差1，且都含第2格，所以第3格比第1格大1。同理，第5、7格也依次加1。"),[158,289,568,456],
        [rect(160,345,308,401),line(185,413,482,413)],["(a + 1) − a = 1","2021 → 2022 → 2023 → 2024"]),
      step(tr("마지막 두 칸의 합은 4045예요","The last pair totals 4045","最后两格的和是4045"),
        tr("일곱째 칸은 2024, 여덟째 칸은 2021이에요. 그림에서 이 두 칸을 더한 값이 a이므로 a＝4045예요.","The seventh entry is 2024 and the eighth is 2021. Their sum is marked a, so a＝4045.","第7格是2024，第8格是2021。图中最后两格的和标为a，所以a＝4045。"),[154,282,596,453],
        [rect(459,341,557,400)],["a = 2024 + 2021 = 4045"])
    ],practice(tr("여섯 칸의 첫째와 여섯째 칸에 10을 썼어요. 이웃한 두 수의 합이 왼쪽부터 a, a＋1, a, a＋1, a일 때 a는 얼마인가요?","The first and sixth slots both contain 10. From left to right, adjacent sums are a, a＋1, a, a＋1, a. Find a.","六格的第1格和第6格都是10。相邻两格的和从左到右是a、a＋1、a、a＋1、a。求a。"),22,tr("공통인 수를 빼면 홀수 번째 칸은 10, 11, 12예요. 마지막 두 칸의 합은 12＋10＝22예요.","Cancelling the shared entries gives 10, 11 and 12 in the odd slots. The last two add to 22.","消去共同的数，三个奇数位置为10、11、12。最后两格之和是12＋10＝22。"))),
    lesson(21,"geometry","find-stair-length-from-horizontal-and-vertical-totals",tr("계단 길이를 가로와 세로의 합으로 구하기","Find a staircase length by adding rise and run","把所有水平段和竖直段相加"),tr("A에서 BC로 수선을 그으면 계단의 전체 높이와 가로 길이를 나타낼 수 있어요.","Drop a perpendicular from A to BC to see the total vertical and horizontal travel.","从A向BC作垂线，找出楼梯的总竖直长度和总水平长度。"),[
      step(tr("B의 각이 45°라서 가로와 세로가 같아요","The 45° angle at B makes rise equal run","B处为45°，总水平长度等于总竖直长度"),
        tr("삼각형의 B각은 180°−75°−60°＝45°예요. A에서 내린 수선의 발을 H라 하면 BH＝AH예요. 계단 길이는 BH＋AH＝2AH예요.","Angle B is 45°. Let H be the foot from A. Then BH＝AH, and the stairs total BH＋AH＝2AH.","∠B＝45°。设A处垂线的垂足为H，则BH＝AH。楼梯总长为BH＋AH＝2AH。"),[180,271,529,504],
        [[[211,475],[211,445],[241,445],[241,414],[272,414],[272,385],[302,385],[302,355],[332,355],[332,325],[362,325],[362,293],[392,293]],[[211,475],[393,475],[393,294]]],["180° − 75° − 60° = 45°","BH + AH = 2 × AH"],[[397,493,"H"]]),
      step(tr("60°를 써서 오르막과 계단의 길이를 비교해요","Use 60° to compare the ascent and descent","用60°比较上坡与下楼梯的路程"),
        tr("직각삼각형 AHC에서 AH는 AC의 √3배의 절반이에요. 계단의 길이 2AH는 AC의 √3배이므로 오르막과 계단의 길이의 비는 1：√3이에요.","In right triangle AHC the height AH is half of √3 times AC. The stairs total 2AH, which is √3 times AC. The ascent to descent ratio is 1：√3.","在直角三角形AHC中，AH是AC的√3倍的一半。楼梯长2AH是AC的√3倍，所以上行和下行的路程比为1：√3。"),[207,266,531,503],
        [[[393,294],[496,475],[393,475],[393,294]],[[393,459],[409,459],[409,475]]],["2 × AH = √3 × AC","1 ÷ √3 = √3/3"],[[397,493,"H"]])
    ],practice(tr("계단의 시작점과 끝점의 높이 차가 9 m이고 가로 거리도 9 m예요. 계단을 따라 이동한 길이는 몇 m인가요?","A staircase rises 9 m and runs 9 m horizontally. How many metres long is the path along the steps?","楼梯的总高度为9米，总水平距离也是9米。沿楼梯行走的路程是多少米？"),18,tr("세로 부분을 모두 더하면 9 m, 가로 부분을 모두 더하면 9 m이므로 합은 18 m예요.","All vertical pieces total 9 m and all horizontal pieces total 9 m, giving 18 m.","所有竖直段共9米，所有水平段共9米，合计18米。"))),
    lesson(22,"algebra","replace-pairwise-sums-using-the-zero-total",tr("세 수의 합을 이용해 두 수의 합 바꾸기","Replace each pair sum using the zero total","用三数和为零改写两数之和"),tr("a＋b＋c＝0에서 a＋b만 남기면 무슨 식이 되나요?","What does a＋b equal if a＋b＋c＝0?","若a＋b＋c＝0，那么a＋b等于什么？"),[
      step(tr("두 수의 합은 나머지 수의 반대 부호예요","Each pair sum is the negative of the remaining number","任意两数之和等于剩下一个数的相反数"),
        tr("a＋b＝−c예요. 같은 방법으로 b＋c＝−a, c＋a＝−b예요.","Since a＋b＋c＝0, the sum a＋b is −c. Likewise b＋c＝−a and c＋a＝−b.","因为a＋b＋c＝0，所以a＋b＝−c。同理b＋c＝−a，c＋a＝−b。"),[66,513,661,586],
        [line(77,548,540,548)],["a + b = −c","b + c = −a","c + a = −b"]),
      step(tr("세 음수 부호를 곱하면 −78이에요","Three negative signs give −78","三个负号相乘，结果为−78"),
        tr("세 식의 곱은 −abc이고 abc＝78이므로 −78이에요. 이 값은 A–D에 없어서 E예요.","The product is −abc, which is −78. It does not appear among A–D, so select E.","三个和的积为−abc＝−78。A至D中没有这个数，所以选E。"),[71,601,652,746],
        [rect(78,661,310,735)],["(−c) × (−a) × (−b) = −78"])
    ],practice(tr("x＋y＋z＝0, xyz＝24일 때 (x＋y)(y＋z)(z＋x)를 구하세요.","If x＋y＋z＝0 and xyz＝24, find (x＋y)(y＋z)(z＋x).","已知x＋y＋z＝0、xyz＝24，求(x＋y)(y＋z)(z＋x)。"),-24,tr("각 괄호는 각각 −z, −x, −y라서 곱은 −xyz＝−24예요.","The factors are −z, −x and −y. Their product is −xyz＝−24.","三个因式分别是−z、−x、−y，积为−xyz＝−24。"))),
    lesson(23,"number","minimize-leading-digit-then-use-carrying",tr("가장 작은 수를 만들고 올림 이용하기","Make the least number and use carrying","构造最小的数，再用进位计算"),tr("먼저 필요한 자릿수를 구하고 맨 앞 숫자를 가능한 한 작게 만드세요.","Find the minimum digit count, then make the leading digit as small as possible.","先求最少需要几位，再使首位数字尽量小。"),[
      step(tr("맨 앞이 5이고 나머지는 모두 9예요","The first digit is 5 and all others are 9","首位是5，其余各位都是9"),
        tr("224자리로는 자릿수 합이 최대 2016이에요. 225자리에서 뒤의 224자리를 모두 9로 쓰면 맨 앞 숫자는 가장 작은 5가 돼요.","With 224 digits the maximum sum is 2016. With 225 digits, using 9 in every trailing position makes the leading digit as small as 5.","224位的各位数字和最多为2016。用225位，把末尾224位全写成9，首位就能取最小的5。"),[77,589,656,673],
        [line(80,625,623,625)],["224 × 9 = 2016","2021 − 2016 = 5"]),
      step(tr("1을 먼저 더하면 뒤의 9가 전부 0이 돼요","Adding 1 first turns all trailing 9s to 0","先加1，末尾的9全变成0"),
        tr("1을 더하면 맨 앞이 6이 되고 뒤는 모두 0이에요. 남은 2020을 더하면 끝 네 자리가 2020이에요. 자릿수 합은 6＋2＋2＝10이에요.","Add 1 to get a 6 followed by zeros. Then add 2020 to put 2020 in the last four places. The digit sum is 6＋2＋2＝10.","加1后首位变成6，其余各位变成0。再加2020，末四位变成2020。各位数字和是6＋2＋2＝10。"),[76,689,647,761],
        [rect(78,699,148,736)],["599…999 + 1 = 600…000","6 + 2 + 0 + 2 + 0 = 10"])
    ],practice(tr("자릿수의 합이 32인 가장 작은 양의 정수에 21을 더했어요. 새 수의 자릿수 합은 얼마인가요?","Add 21 to the least positive integer whose digits sum to 32. What is the new digit sum?","各位数字和为32的最小正整数加21，所得数的各位数字和是多少？"),8,tr("세 자리의 최대 합은 27이라 네 자리가 필요해요. 최소 수는 5999이고, 21을 더한 6020의 자릿수 합은 8이에요.","Three digits total at most 27, so four are needed. The minimum is 5999. Adding 21 gives 6020, with digit sum 8.","三位数的各位数字和至多27，因此至少需要四位。最小数是5999，加21得6020，数字和是8。"))),
    lesson(24,"counting","compare-word-game-scores-by-counting-shared-words",tr("공통으로 쓴 단어 수와 점수의 관계","Relate shared words to game scores","比较相同单词数与得分"),tr("혼자 쓴 단어와 두 사람이 쓴 단어의 점수 차는 2점이에요. 세 사람이 모두 쓴 단어 수는 모두에게 같아요.","An unshared word scores two more points than a word shared by two. Everybody has the same number of three-way shared words.","独有单词比两人共有单词多得2分。三人共有的单词数对每个人都相同。"),[
      step(tr("세 사람 모두 쓴 단어가 한 개예요","Exactly one word is shared by all three","三人共有的单词恰好有一个"),
        tr("공통 단어 t개를 빼면 기본 10−t점이고, 혼자 쓴 단어마다 2점을 더해요. 따라서 19점처럼 모두 홀수예요. 최고점이 23점 이상이므로 3(10−t)≥23, 홀수 t는 1이에요.","Start at 10−t points after excluding t three-way words. Add 2 per unique word. Scores are odd, like 19. The highest is at least 23, so 3(10−t)≥23 and odd t is 1.","去掉三人共有的t个词后，以10−t分为基础，独有词再加2分。三人得分都和19一样是奇数。最高分至少23，故3(10−t)≥23，奇数t只能是1。"),[60,434,665,654],
        [line(76,486,605,486),line(76,522,606,522)],["s = 10 − t + 2u","3 × (10 − t) ≥ 23"]),
      step(tr("오마르는 27점을 받을 수 없어요","Omar cannot score 27","奥马尔不可能得27分"),
        tr("남은 아홉 단어가 모두 혼자 쓴 것이면 27점이에요. 오마르가 27점이면 다른 두 사람은 서로만 단어가 겹쳐, 겹친 수와 점수가 같아져요.","Nine unique words give 27 points. If Omar scored 27, the other two could share words only with each other. Their shared counts and scores would tie.","九个词全是独有词才得27分。若奥马尔得27分，另外两人只可能互相重复，重复词数相等，得分也相等。"),[68,540,674,663],
        [line(79,574,591,574),line(79,598,597,598)],["9 × 3 = 27"]),
      step(tr("두 사람이 쓴 단어는 두 번씩 세어져요","Words shared by two are counted twice","两人共有的词每个计数两次"),
        tr("27점에서 두 사람만 쓴 단어 하나마다 2점을 빼요. 점수 조합 (19, 21, 23), (19, 21, 25), (19, 23, 25)의 겹친 횟수 합은 9, 8, 7이에요. 짝수인 8만 가능하므로 최고는 25점이에요.","A two-way word costs 2 points from 27. Score triples 19,21,23 and 19,21,25 and 19,23,25 give shared totals 9, 8 and 7. Each word is counted twice, so only the middle triple works.","两人共有词使得分比27少2。分数组合（19，21，23）、（19，21，25）、（19，23，25）的共有词计数和为9、8、7。每词计两次，所以只取8，最高25分。"),[65,686,595,752],
        [rect(499,697,577,732)],["(4 + 3 + 1) = 8","9 × 3 − 2 = 25"])
    ],practice(tr("세 사람이 각각 열 단어를 썼어요. 세 사람이 모두 쓴 단어는 한 개이고, 지우는 그와 별도로 한 사람하고만 겹치는 단어가 두 개예요. 같은 규칙에서 지우의 점수는 몇 점인가요?","Each player writes ten words. One word is shared by all three. Jiwoo has two additional words each shared with just one other player. What is Jiwoo’s score under the same rules?","三人各写十个词，其中一个是三人共有。除此以外，小语有两个词各与另一人相同。按同样的规则，小语得几分？"),23,tr("혼자 쓴 일곱 단어는 21점, 두 사람만 쓴 두 단어는 2점, 세 사람이 쓴 한 단어는 0점이에요. 합은 23점이에요.","Seven unique words give 21, two two-way words give 2, and the three-way word gives 0. The score is 23.","七个独有词得21分，两个两人共有词得2分，三人共有词得0分，共23分。"))),
    lesson(25,"geometry","use-the-shaded-triangle-to-find-the-leg-of-a-square",tr("색칠한 삼각형으로 큰 정사각형의 넓이 구하기","Use the shaded triangle to find the larger square’s area","用阴影三角形求较大正方形的面积"),tr("작은 정사각형의 한 변은 4 cm예요. 큰 정사각형의 기울어진 변을 직각삼각형의 빗변으로 보세요.","The smaller square has side 4 cm. Use a tilted side as the hypotenuse of a right triangle.","小正方形边长为4厘米。把斜边看成一个直角三角形的斜边。"),[
      step(tr("색칠한 삼각형의 밑변과 높이는 같아요","The shaded triangle has equal base and height","阴影三角形的底与高相等"),
        tr("큰 정사각형의 이웃한 두 변은 같은 길이이고 90°를 이루어요. 한 변의 세로 성분과 이웃한 변의 가로 성분은 같아요. 그래서 색칠한 삼각형의 밑변과 높이는 모두 t예요.","Adjacent sides of the large square are equal and perpendicular. A vertical component of one matches the horizontal component of the next. The shaded triangle’s base and height are both t.","大正方形相邻两边等长且垂直。一边的竖直分量等于另一边的水平分量。因此阴影三角形的底和高都是t。"),[201,238,493,506],
        [[[231,316],[410,253],[475,432]],[[231,316],[410,316],[410,253]],line(231,294,316)],["t × t ÷ 2 = 1","t² = 2"],[[253,308,"t"],[420,291,"t"]]),
      step(tr("기울어진 변 길이의 제곱이 구하는 넓이예요","Square the tilted side to get the area","斜边长度的平方就是所求面积"),
        tr("공통 꼭짓점에서 오른쪽 끝까지 가로로 4, 세로로 t만큼 이동해요. 피타고라스 정리를 쓰면 큰 정사각형의 넓이는 4²＋t²＝18 cm²예요.","From the shared corner to the right vertex, the horizontal move is 4 and the vertical move is t. Pythagoras gives the area 4²＋t²＝18 cm².","从共同顶点到右侧顶点，水平移动4厘米、竖直移动t厘米。由勾股定理，大正方形面积是4²＋t²＝18平方厘米。"),[250,306,514,522],
        [[[294,496],[474,496],[474,433],[294,496]],[[459,496],[459,480],[474,480]]],["4² + t² = 16 + 2 = 18"],[[377,514,"4"],[482,467,"t"]])
    ],practice(tr("같은 모양에서 작은 정사각형의 한 변이 5 cm이고 색칠한 삼각형의 넓이가 2 cm²예요. 더 큰 정사각형의 넓이는 몇 cm²인가요?","In the same construction the smaller square has side 5 cm and the shaded triangle has area 2 cm². Find the area of the larger square in cm².","同样的构图中，小正方形边长5厘米，阴影三角形面积2平方厘米。大正方形的面积是多少平方厘米？"),29,tr("색칠한 삼각형의 밑변과 높이가 t이므로 t²＝4예요. 큰 정사각형의 넓이는 5²＋4＝29 cm²예요.","The triangle has base and height t, so t²＝4. The larger square’s area is 5²＋4＝29 cm².","阴影三角形的底和高都是t，所以t²＝4。大正方形面积为5²＋4＝29平方厘米。"))),
    lesson(26,"number","factor-a-prime-difference-of-two-squares",tr("두 제곱수의 차를 인수분해하여 소수 찾기","Factor the difference of squares to find a prime","分解平方差来判断质数"),tr("m²−n²을 두 정수의 곱으로 나타내고 소수의 약수를 생각해요.","Write m²−n² as a product of integers and use the factors of a prime.","把m²−n²写成两个整数的积，再利用质数的因数。"),[
      step(tr("두 제곱근은 연속하는 양의 정수예요","The positive square roots are consecutive","两个正平方根是相邻的整数"),
        tr("a＝m², b＝n²라 하면 차는 (m−n)(m＋n)이에요. m＋n은 1보다 크고 곱은 소수이므로 m−n＝1이에요.","Write a＝m² and b＝n². Their difference is (m−n)(m＋n). Since m＋n is greater than 1 and the product is prime, m−n＝1.","设a＝m²、b＝n²，差为(m−n)(m＋n)。m＋n大于1，乘积为质数，因此m−n＝1。"),[77,515,663,602],
        [line(84,548,610,548)],["m² − n² = (m − n) × (m + n)","m − n = 1"]),
      step(tr("후보 가운데 2n＋1이 소수인 것은 61이에요","Only 61 is prime among the values of 2n＋1","候选的2n＋1中只有61是质数"),
        tr("b의 제곱근은 10, 12, 16, 30, 100이에요. 2n＋1은 21, 25, 33, 61, 201이에요. 61만 소수이므로 b＝30²＝900이에요.","The possible values of 2n＋1 are 21, 25, 33, 61 and 201. Only 61 is prime, so n＝30 and b＝900.","2n＋1依次为21、25、33、61、201。只有61是质数，故n＝30，b＝900。"),[66,628,652,723],
        [rect(463,653,530,704)],["2 × 30 + 1 = 61","b = 30² = 900"])
    ],practice(tr("b＝64예요. a가 b보다 큰 제곱수이고 a−b가 소수일 때 a−b는 얼마인가요?","Let b＝64. If a is a larger square and a−b is prime, what is a−b?","设b＝64。a是比b大的平方数，且a−b是质数。求a−b。"),17,tr("두 수의 양의 제곱근 차가 1이어야 해요. 따라서 a＝9²이고 a−b＝81−64＝17이에요.","The positive square roots differ by 1, so a＝9² and a−b＝81−64＝17.","正平方根必须相差1，所以a＝9²，a−b＝81−64＝17。"))),
    lesson(27,"counting","split-grid-fillings-by-the-corner-cell",tr("모서리 칸의 색으로 나누어 격자 세기","Count grid fillings by the corner cell","按角格颜色分类数涂法"),tr("0이 적힌 둘째 행과 둘째 열을 빼면 3×3 격자가 돼요.","Remove the second row and column, both marked zero, to leave a 3×3 grid.","删去标0的第二行和第二列，剩下3×3方格。"),[
      step(tr("오른쪽 아래가 검은색이면 한 가지예요","A black bottom-right cell gives one filling","右下角为黑格时只有一种涂法"),
        tr("0이 적힌 행과 열은 모두 흰색이에요. 오른쪽 아래를 검게 칠하면 마지막 행과 열의 검은 칸이 하나씩 채워져요. 남은 왼쪽 위 네 칸은 모두 검은색이에요.","The zero row and column stay white. A black bottom-right fills the last row and column quotas. The four remaining upper-left cells must all be black.","标0的行列全白。把右下角涂黑就满足末行、末列的要求。剩下左上区域的四格都涂黑。"),[236,273,481,494],
        [line(256,425,356),[[320,293],[320,462]],rect(388,426,420,457),rect(261,299,292,330),rect(347,299,377,330),rect(261,383,292,414),rect(347,383,377,414)],["1"]),
      step(tr("오른쪽 아래가 흰색이면 네 가지예요","A white bottom-right cell gives four fillings","右下角为白格时有四种涂法"),
        tr("끝 행에서 두 칸 중 하나, 끝 열에서도 두 칸 중 하나를 검게 칠해요. 고른 행과 열이 만나는 왼쪽 위 칸만 흰색이고 왼쪽 위의 다른 세 칸은 검은색이에요.","Choose one of two positions in the last row and one of two in the last column. Their row and column meet at the only white cell in the upper-left block.","末行从两格中选一格涂黑，末列也一样。所选行和列在左上区域的交点是唯一的白格，其余三格涂黑。"),[241,274,481,492],
        [rect(261,426,292,457),rect(347,426,377,457),rect(388,298,420,330),rect(388,383,420,414)],["2 × 2 = 4","1 + 4 = 5"])
    ],practice(tr("3×3 격자의 행과 열에 차례로 검은 칸이 2개, 2개, 1개 필요해요. 오른쪽 아래를 흰 칸으로 정했을 때 검은색을 칠하는 방법은 몇 가지인가요?","Rows and columns of a 3×3 grid require 2, 2 and 1 black cells, in order. With the bottom-right cell fixed white, how many fillings are possible?","3×3格子的各行和各列依次需要2、2、1个黑格。若右下角固定为白格，有几种涂法？"),4,tr("끝 행과 끝 열에서 각각 두 곳 중 하나를 고르고 나면 남은 네 칸의 색이 정해져요. 2×2＝4가지예요.","There are two choices in the last row and two in the last column. These choices determine the other four cells. There are four fillings.","末行有两种选法，末列也有两种。两处选定后，其余四格颜色确定，所以有4种。"))),
    lesson(28,"counting","place-distinct-digits-after-factoring-the-product",tr("자릿수의 곱을 소인수분해하여 배열하기","Factor the digit product, then arrange the digits","把数字乘积分解后排列"),tr("0은 쓸 수 없어요. 1부터 9까지 중 5를 약수로 갖는 숫자는 무엇인가요?","Zero is excluded. Which digit from 1 to 9 has a factor of 5?","不能用0。1到9中哪个数字含有因数5？"),[
      step(tr("다섯 자리 중 세 자리는 5예요","Three of the five digits are 5","五位中有三位是5"),
        tr("1000＝2³×5³이고, 숫자 하나에서 인수 5를 얻는 방법은 5뿐이에요. 5 세 개를 정하면 나머지 두 숫자의 곱은 8이에요. 가능한 쌍은 1·8과 2·4예요.","Since 1000＝2³×5³, exactly three digits are 5. The two remaining digits have product 8. The pairs are 1 and 8, or 2 and 4.","1000＝2³×5³，所以恰有三个5。剩下两个数字的乘积是8，只能是1和8，或2和4。"),[67,303,649,393],
        [line(80,345,547,345)],["1000 = 5³ × 8","8 = 1 × 8 = 2 × 4"]),
      step(tr("두 쌍에서 각각 20가지씩 나와요","Each digit pair gives 20 arrangements","每组数字有20种排列"),
        tr("서로 다른 두 숫자의 자리를 순서대로 고르면 5×4＝20가지예요. 남은 세 자리는 모두 5예요. 두 쌍을 합쳐 40가지예요.","Place the two distinct digits in order: five choices then four. The other positions are filled by 5. Both pairs together yield 40.","先放一位非5数字有5个位置，再放另一位有4个位置。其余位置全填5。两组共40种。"),[73,398,662,454],
        [rect(394,411,456,448)],["5 × 4 + 5 × 4 = 40"])
    ],practice(tr("자릿수의 곱이 125인 네 자리 자연수는 몇 개인가요?","How many four-digit positive integers have a digit product of 125?","各位数字的乘积为125的四位正整数有几个？"),4,tr("125＝5³이므로 5가 세 자리이고 남은 한 자리는 1이에요. 1의 자리를 고르는 4가지가 있어요.","Since 125＝5³, three digits are 5 and one is 1. The 1 can occupy any of four positions.","125＝5³，所以三个数字是5，另一个是1。1有四种位置可选。"))),
    lesson(29,"number","build-the-lightest-coins-from-a-balance-inequality",tr("저울 조건을 만족하는 가장 작은 무게","Find the lightest weights that satisfy the balance rule","按天平条件求最小重量"),tr("가장 무거운 동전에 가장 가벼운 동전을 짝지으면 그쪽 저울이 가장 불리해요.","Pair the heaviest coin with the lightest. This is the hardest pairing for its side to win.","把最重和最轻的硬币放在一起，这一侧最难获胜。"),[
      step(tr("가장 불리한 두 쌍을 비교해요","Compare the two most demanding pairs","比较条件最紧的两对硬币"),
        tr("무게를 작은 순서로 w₁, w₂, …라 해요. 가장 무거운 것이 wᵢ이면 그쪽의 최소 합은 wᵢ＋w₁이고, 상대의 최대 합은 바로 아래 두 무게의 합이에요.","Order the weights w₁, w₂, and so on. When wᵢ is heaviest, its lightest partner is w₁. The strongest rival pair is the two immediately below wᵢ.","从轻到重记为w₁、w₂、……。若wᵢ最重，它最轻的搭档是w₁，对面最重的一对是紧挨着wᵢ的两枚。"),[73,333,675,503],
        [line(82,416,629,416)],["wᵢ + w₁ > wᵢ₋₁ + wᵢ₋₂"]),
      step(tr("가장 가벼운 동전과의 무게 차로 바꿔요","Use the gaps above the lightest coin","改用与最轻硬币的重量差"),
        tr("무게 차 d를 쓰면 새 차는 앞의 두 차의 합보다 적어도 1 커야 해요. 첫 차 세 개를 0, 1, 2로 두고 매번 가능한 최소를 고르면 33까지 이어져요.","In terms of gaps above w₁, each new gap is at least 1 more than the previous two added together. Start with the smallest gaps 0, 1 and 2, then continue to 33.","改用与w₁的重量差后，新的差至少比前两个差的和大1。从最小的0、1、2开始，后面每次取最小值得到33。"),[76,352,648,509],
        [line(87,482,566,482)],["dᵢ ≥ dᵢ₋₁ + dᵢ₋₂ + 1","0, 1, 2, 4, 7, 12, 20, 33"]),
      step(tr("최솟값 34 g으로 실제로 조건을 만족해요","Weights reaching 34 g satisfy the rule","最大为34克的一组重量满足条件"),
        tr("가장 가벼운 1 g을 각 차에 더하면 1, 2, 3, 5, 8, 13, 21, 34 g이에요. 이 배열은 가장 불리한 쌍도 항상 1 g 차이로 이겨요.","Add the lightest weight 1 g to each gap. The resulting weights are 1, 2, 3, 5, 8, 13, 21, 34 g. Each worst-case pair wins by 1 g.","把每个差加上最轻的1克，得到1、2、3、5、8、13、21、34克。最不利的配对也每次重1克。"),[68,521,658,615],
        [rect(289,545,375,600)],["34 + 1 = 35","21 + 13 = 34"])
    ],practice(tr("같은 저울 조건을 만족하는 서로 다른 양의 정수 무게의 동전이 여섯 개라면 가장 무거운 동전은 최소 몇 g인가요?","For six coins of distinct positive integer weights under the same balance rule, what is the least possible heaviest weight, in grams?","六枚硬币的重量是互不相同的正整数，满足同样的天平规则。最重的一枚至少多少克？"),13,tr("1, 2, 3 g부터 두고 이전 두 무게의 합을 새 무게로 삼으면 5, 8, 13 g이에요. 가장 불리한 쌍도 1 g 차이로 이겨요.","Start at 1, 2, 3 g and use the sum of the prior two for each new weight: 5, 8, 13 g. The worst case wins by 1 g.","从1、2、3克起，后面每枚取前两枚重量之和，得5、8、13克。最不利的配对也重1克。"))),
    lesson(30,"number","infer-a-five-ball-colour-pattern",tr("연속한 다섯 공에서 색의 반복 규칙 찾기","Find the repeating colour pattern of five balls","用连续五球确定颜色周期"),tr("연속한 공 다섯 개를 한 칸 밀면 빠지는 공과 새로 들어오는 공의 색이 같아요.","When the five-ball window shifts one place, the leaving and entering balls have the same colour.","把连续五球的区间右移一格，移出的球与移入的球颜色相同。"),[
      step(tr("다섯 칸씩 색이 반복되고 2번·5번 칸은 초록이에요","Colours repeat every five, with green in slots 2 and 5","颜色每五位重复，第2、5位为绿色"),
        tr("어느 연속 다섯 공도 빨강·노랑·파랑 각 하나와 초록 둘이에요. 한 칸 밀어도 이 구성이 같으므로 색이 다섯 칸마다 반복돼요. 2와 20의 자리로 초록 두 칸을 찾아요.","Each window contains one red, one yellow, one blue and two green. Shifting keeps those counts, so colours repeat every five. Positions 2 and 20 identify the greens.","每组连续五球都有红、黄、蓝各一颗和绿球两颗。右移后数量相同，所以每五位重复。第2、20颗球确定两个绿球位置。"),[70,366,667,534],
        [line(79,489,602,489)],["20 = 5 × 4","202 = 5 × 40 + 2"]),
      step(tr("빨강과 노랑은 3번·4번 칸에만 놓여요","Only slots 3 and 4 fit red followed by yellow","只有第3、4位能依次放红球和黄球"),
        tr("빨강 바로 뒤가 노랑이에요. 1번·4번 칸 뒤는 초록이라 빨강은 3번, 노랑은 4번이에요. 남은 1번은 파랑이고 2021도 그 자리예요.","Red is followed by yellow. Slots 1 and 4 are followed by green, so red is in 3 and yellow is in 4. Slot 1 is blue, and so is ball 2021.","红球后面紧接黄球。第1、4位后面都是绿球，因此红球在第3位，黄球在第4位。第1位剩蓝色，第2021颗也是蓝色。"),[65,528,654,782],
        [rect(74,697,153,733)],["2021 = 5 × 404 + 1"])
    ],practice(tr("초록·노랑·파랑·초록·빨강의 다섯 공이 이 순서대로 반복돼요. 처음 28개에는 노란 공이 몇 개 있나요?","Green, yellow, blue, green, red repeat in that order. How many yellow balls are among the first 28?","绿、黄、蓝、绿、红五颗球按此顺序重复。前28颗中有多少颗黄色球？"),6,tr("28＝5×5＋3이에요. 완전한 다섯 묶음마다 노란 공이 하나 있고, 남은 세 공에도 노란 공이 하나 있어요. 모두 여섯 개예요.","There are five full groups and three extra balls. Each group contains one yellow and the extra three contain one more, making six.","28颗中有五个整组和三颗零头。每组有一颗黄球，剩余三颗也有一颗，所以共六颗。")))
  ];
});
