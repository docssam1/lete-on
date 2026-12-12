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
  const frac = (n,d) => `<mfrac><mrow>${math(n)}</mrow><mrow>${math(d)}</mrow></mfrac>`;
  const table = (caption,columns,rows,marked=[]) => ({caption,columns,rows,marked});
  const step = (title,text,marks,eq=[],crop,lines,labels) => ({
    title,text,marks,math:eq,showOnlyStepMath:true,
    ...(crop && {crop:crop.map(pt)}), ...(lines && {table:lines}), ...(labels && {labels})
  });
  const lessons = {};
  function add(number,frame,steps) {
    const practice = practiceBank.referenceFor(2025,"9-10",number);
    lessons[number] = {
      title:practice.title, hint:practice.hint, page:practiceBank.sourcePageFor(2025,"9-10",number),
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

  const flap = [190,520,166,86];
  add(1,[60,381,427,270],[
    step(tr("두 날개의 창을 대칭이동","Reflect the windows from each flap","把两翼的窗口分别对称移入"),
      tr("왼쪽 날개를 접으면 위 두 줄의 가운데·오른쪽 열에 창이 옵니다. 오른쪽 날개를 접으면 왼쪽·가운데 열에 창이 옵니다.","On the first two rows, the left flap opens the middle and right columns; the right flap opens the left and middle columns.","在上面两行，折入左翼后中列、右列开窗；折入右翼后左列、中列开窗。"),
      [box(202,536,231,578),box(314,536,344,578),...arrow([231,546],[282,546]),...arrow([314,568],[265,568])],[],flap),
    step(tr("두 창을 모두 통과하는 칸","Keep only cells open in both layers","保留两层都开窗的格子"),
      tr("양쪽 창이 겹치는 곳은 가운데 열의 위 두 칸입니다. 9와 5가 보이므로 합은 14입니다.","Both layers are open only in the top two cells of the middle column. They show 9 and 5, whose sum is 14.","只有中间一列的上两格在两层都开窗，能看到9和5，和是14。"),
      [box(265,533,282,576)], [math("9+5=14")],flap)
  ]);
  add(2,[60,662,427,137],[
    step(tr("밑변과 높이의 새 배율","Write the new scale factors","写出底和高的新倍数"),
      tr("밑변은 원래의 1.5배입니다. 높이는 3분의 1만큼 줄었으므로 원래의 3분의 2입니다.","The base is 1.5 times its old length. The height loses one-third, leaving two-thirds of its old length.","底变为原来的1.5倍。高减少三分之一，还剩原来的三分之二。"),
      [line(346,481,683),line(63,238,706)], [frac("3","2")+math(",")+frac("2","3")]),
    step(tr("넓이 배율은 두 배율의 곱","Multiply the factors for the area","相乘得到面积倍数"),
      tr("넓이는 밑변과 높이의 곱에 비례합니다. 두 배율의 곱이 1이므로 넓이 비는 1:1입니다.","Area is proportional to base times height. The product of the two factors is 1, so the area ratio is 1:1.","面积与底、高的乘积成正比。两个倍数的乘积是1，面积比为1:1。"),
      [box(160,767,217,791)], [frac("3","2")+math("×")+frac("2","3")+math("=1")])
  ]);
  const hexes=[73,880,407,152];
  add(3,[60,807,427,225],[
    step(tr("등분한 삼각형으로 바꾸어 세기","Count equal triangular pieces","按等面积三角形来数"),
      tr("육각형 하나는 같은 넓이의 삼각형 여섯 개로 나뉩니다. 검정은 6개 중 2개, 흰색은 6개 중 3개여야 합니다.","Each hexagon has six equal-area triangles. Exactly two must be black and three must be white.","每个六边形分为六个等面积三角形。恰好两块黑色、三块白色。"),
      [box(115,884,193,953),ring(154,917,6)], [math("6×")+frac("1","3")+math("=2"),math("6×")+frac("1","2")+math("=3")],hexes),
    step(tr("검정과 흰색 조건을 함께 확인","Check both colour counts","同时核对黑色和白色"),
      tr("E는 검정 2개, 흰색 3개, 회색 1개입니다. 두 조건을 모두 만족합니다.","E has two black, three white and one grey triangle. It satisfies both conditions.","E有两块黑色、三块白色、一块灰色，两个条件都满足。"),
      [choice(237,1015),ring(295,970,5),ring(277,1002,5)], [math("2+3+1=6")],hexes)
  ]);
  add(4,[60,1045,427,136],[
    step(tr("첫 번째 목요일의 최솟값","Start with the earliest first Thursday","从最早的第一个星期四算起"),
      tr("3월 첫 번째 목요일은 1일부터 7일 사이입니다. 가장 이르면 1일입니다.","The first Thursday of March is between the 1st and the 7th. Its earliest date is the 1st.","三月的第一个星期四在1日至7日之间，最早是1日。"),
      [line(183,418,1089)], [math("1≤d≤7")]),
    step(tr("세 번째까지 두 주 더하기","Add two weeks to reach the third","再过两周来到第三个"),
      tr("두 번째와 세 번째는 각각 7일 뒤입니다. 가장 이른 세 번째 목요일은 15일입니다.","Each next Thursday is seven days later. The earliest third Thursday is the 15th.","每过7天来到下一个星期四。第三个最早是15日。"),
      [box(220,1128,336,1151)], [math("1→8→15")])
  ]);
  add(5,[497,342,426,125],[
    step(tr("쌀 한 컵에 필요한 물","Find the water per cup of rice","求每杯米需要的水量"),
      tr("쌀 한 컵에 물 1과 2분의 1컵, 즉 2분의 3컵을 씁니다. 양을 바꾸어도 이 비는 같습니다.","One cup of rice needs one and a half cups of water, or 3/2 cups. This ratio stays fixed when scaling.","每杯米用一杯半水，即3/2杯。增减用量时这个比保持不变。"),
      [line(683,873,363)], [frac("3","2")]),
    step(tr("쌀 양에 맞추어 물도 늘리기","Scale the water with the rice","按米量同比增加水量"),
      tr("쌀도 2분의 3컵이므로 물은 2분의 3의 2분의 3배입니다. 4분의 9컵은 2와 4분의 1컵입니다.","There are 3/2 cups of rice, so multiply the water per cup by 3/2. The result 9/4 is 2 and 1/4 cups.","米量也是3/2杯，所以把每杯米需水量乘3/2。得到9/4杯，即2又1/4杯。"),
      [box(756,424,820,454)], [frac("3","2")+math("×")+frac("3","2")+math("=")+frac("9","4")])
  ]);
  add(6,[497,490,426,270],[
    step(tr("천의 자리가 5인 경우","Start with a thousands digit of five","先看千位为5"),
      tr("5로 시작하면 모두 2025보다 큽니다. 남은 0·2·2에서 0의 자리가 세 곳이므로 3개입니다.","Every number starting with 5 is large enough. With 0, 2 and 2 remaining, there are three positions for 0.","以5开头的数都大于2025。剩下0、2、2，0可以放在三个位置，因此有3个。"),
      [ring(878,650,44),ring(653,656,33)], [math("5022,5202,5220")], [495,589,430,122]),
    step(tr("천의 자리가 2인 경우","Count those starting with two","再数千位为2"),
      tr("나머지 0·2·5의 배열 6개 중 2025만 작거나 같습니다. 여기서 5개를 더해 모두 8개입니다.","There are six orders of 0, 2 and 5. Only 2025 fails the strict inequality. Add five to the earlier three to get eight.","0、2、5有6种排列，其中只有2025不大于2025。再加5个，共8个。"),
      [box(677,725,727,753)], [math("3+(6−1)=8")])
  ]);
  const fold = [502,937,423,133];
  add(7,[497,789,426,354],[
    step(tr("접는 선은 각의 이등분선","Use the fold as an angle bisector","折痕是角平分线"),
      tr("정사각형 대각선으로 접으면 C에서 45°가 됩니다. 다시 접어 CB를 CA에 포개므로 접는 선 CX가 그 각을 반으로 나눕니다.","The square diagonal creates 45° at C. The next fold brings CB onto CA, so crease CX bisects the angle at C.","正方形沿对角线折叠后，C处是45°。再把CB折到CA上，折痕CX平分C角。"),
      [path([756,954],[720,1047]),path([756,954],[663,1047]),path([756,954],[758,1047]),path([734,977],[740,982],[747,983],[757,986])], [math("45°÷2=22.5°")],fold),
    step(tr("삼각형 AXC의 남은 각","Find the remaining angle in AXC","求三角形AXC的剩余角"),
      tr("A에서 45°, C에서 22.5°입니다. 삼각형 내각의 합 180°에서 두 각을 빼면 X에서 112.5°입니다.","Angle A is 45° and angle C is 22.5°. Subtract both from 180° to get 112.5° at X.","A角为45°、C角为22.5°。用180°减去两角，得到X角112.5°。"),
      [path([806,1048],[861,1048],[902,952],[806,1048]),path([842,1048],[844,1038],[851,1030],[861,1029],[869,1030])], [math("180°−45°−22.5°=112.5°")],fold)
  ]);
  add(8,[60,85,427,125],[
    step(tr("8과 9의 공배수","Use a common multiple of eight and nine","找8和9的公倍数"),
      tr("8과 9는 서로소이므로 찾는 수는 72의 배수입니다. 8000 바로 아래의 72 배수는 7992입니다.","Eight and nine are coprime, so the number is a multiple of 72. The multiple just below 8000 is 7992.","8与9互质，所以所求数是72的倍数。8000之前最近的72的倍数是7992。"),
      [line(254,410,129)], [math("8×9=72"),math("72×111=7992")]),
    step(tr("8000대 초반에 있는 한 배수","Find the one multiple in range","找范围内唯一的倍数"),
      tr("다음 배수는 8064, 그다음은 8136입니다. 조건을 만족하는 수는 8064뿐이고 빈자리의 곱은 24입니다.","The next multiples are 8064 and 8136. Only 8064 lies in the range, so the missing digits multiply to 24.","接下来的倍数是8064和8136。范围内只有8064，末两位之积为24。"),
      [box(321,170,376,196)], [math("6×4=24")])
  ]);
  add(9,[60,233,427,143],[
    step(tr("동물마다 두 모임에 포함","Each pet appears in two counts","每只动物被数两次"),
      tr("예를 들어 개는 ‘개가 아님’에는 빠지지만 ‘토끼가 아님’과 ‘고양이가 아님’에는 모두 포함됩니다. 다른 종류도 두 번씩 셉니다.","A dog is excluded only from the non-dogs. It is counted in both the non-rabbits and non-cats. Every pet is counted twice.","狗只在‘不是狗’中被排除，在‘不是兔’和‘不是猫’中都算。每只宠物都被数两次。"),
      [line(117,433,273),line(63,478,297),line(63,426,321)], [math("8+5+7=20")]),
    step(tr("두 번 센 합을 반으로","Halve the double count","把重复计数的和减半"),
      tr("세 수를 합한 20은 전체의 두 배입니다. 동물은 10마리입니다.","The sum 20 counts the whole group twice. There are 10 pets.","三个数的和20是总数的两倍，所以有10只宠物。"),
      [box(81,337,137,367)], [math("20÷2=10")])
  ]);
  const square = [348,398,140,148];
  add(10,[60,397,427,214],[
    step(tr("반지름이 정사각형의 대각선","Identify the radius as a square diagonal","半径是正方形的对角线"),
      tr("O는 원의 중심, Q는 원 위이므로 OQ는 10 cm입니다. 정사각형의 한 변을 s라 놓으면 피타고라스 정리로 두 변의 제곱합이 100입니다.","OQ joins the circle centre to its boundary, so it is 10 cm. If the square side is s, Pythagoras gives 2s²＝100.","OQ从圆心连到圆周，长10厘米。设正方形边长s，由勾股定理得2s²＝100。"),
      [path([419,475],[464,521]),path([419,475],[419,521],[464,521])], [math("2s²=10²"),math("s²=50")],square),
    step(tr("대각선이 가르는 넓이의 절반","Take one half along the other diagonal","沿另一条对角线取一半"),
      tr("PQR은 대각선 PR로 나눈 정사각형의 절반입니다. 정사각형 넓이 50의 절반은 25 cm²입니다.","Diagonal PR cuts the square into equal halves. Triangle PQR has half of 50 cm², or 25 cm².","对角线PR把正方形平分，三角形PQR的面积为50的一半，即25平方厘米。"),
      [path([419,521],[464,475],[464,521],[419,521])], [math("50÷2=25")],square)
  ]);
  const photos=[84,865,379,231];
  add(11,[60,693,427,458],[
    step(tr("공통인 두 메달을 빼고 비교","Cancel the two shared medals","去掉两张照片共有的两块奖牌"),
      tr("첫 사진 두 장은 2번과 3번을 공유합니다. 각각 금이 하나라서 남은 1번과 4번의 색이 같습니다.","The first two photos share medals 2 and 3. Each contains one gold medal, so the remaining medals 1 and 4 have the same colour.","前两张照片共有2号、3号。每张恰有一块金牌，所以剩下的1号与4号同色。"),
      [ring(129,907,22),ring(413,907,22),line(184,229,933),line(316,363,933)], [], photos),
    step(tr("같은 색으로 묶이는 다섯 메달","Collect five medals of the same colour","找出五块同色奖牌"),
      tr("사진을 차례로 비교하면 1·4·7·5·2번은 모두 같은 색입니다. 금은 두 개뿐이라 이 다섯 개는 모두 은입니다.","Comparing consecutive photos links medals 1, 4, 7, 5 and 2. Only two medals are gold, so all five must be silver.","逐对比较连续照片，把1、4、7、5、2号连成同色组。金牌只有两块，这五块都是银牌。"),
      [box(94,874,453,941),box(94,1024,453,1092)], [math("1,4,7,5,2")],photos),
    step(tr("남은 두 메달은 금","The two remaining medals are gold","剩下两块都是金牌"),
      tr("남은 번호는 3과 6입니다. 두 번호의 합은 9입니다.","The remaining numbers are 3 and 6, whose sum is 9.","剩下的是3号与6号，号码和为9。"),
      [ring(230,909,23),ring(412,982,23)], [math("3+6=9")],photos)
  ]);
  const phones=[726,88,201,123];
  add(12,[497,85,426,243],[
    step(tr("폭에 맞춰 두 길이를 같은 비로 줄이기","Fit the width with one scale factor","按同一个倍数缩放两条边"),
      tr("가로로 볼 때 사진의 폭은 16입니다. 화면을 세로로 돌리면 새 폭이 9이므로, 사진의 가로와 세로를 각각 16분의 9배로 줄입니다.","The photo originally has width 16. Turning the screen makes the available width 9, so both photo dimensions scale by 9/16.","照片原来宽16。旋转屏幕后可用宽度变为9，因此照片的宽和高都缩为原来的9/16。"),
      [box(735,140,846,205),box(853,131,919,167),...arrow([841,162],[856,154])], [frac("9","16")],phones),
    step(tr("화면 넓이는 돌아가도 그대로","Compare with the unchanged screen area","对照旋转后不变的屏幕面积"),
      tr("사진의 넓이 배율은 길이 배율의 제곱입니다. 화면 넓이는 그대로이므로 차지하는 비율은 256분의 81입니다.","Square the length factor to get the photo's area factor. The screen area does not change, so the occupied fraction is 81/256.","照片面积按长度倍数的平方变化。屏幕总面积不变，所以所占比例为81/256。"),
      [box(832,277,910,323)], [frac("9","16")+math("×")+frac("9","16")+math("=")+frac("81","256")])
  ]);
  add(13,[494,339,429,133],[
    step(tr("나이를 같은 단위로 나타내기","Express both ages with one unit","用同一单位表示两人年龄"),
      tr("같은 값 k를 기준으로 케이트는 19k살, 톰은 17k살입니다. 두 정수 나이에서 17과 19가 서로소이므로 k도 정수입니다.","Write the ages as 19k and 17k. Since the ages are integers and 17 and 19 are coprime, k is an integer.","两人的年龄为19k和17k。年龄是整数，17与19互质，因此k也是整数。"),
      [ring(712,377,13),ring(509,404,13)], [math("19k+17k=36k")]),
    step(tr("합이 범위에 드는 배수","Find the only multiple in the range","找范围内唯一的倍数"),
      tr("40과 100 사이의 36의 배수는 72 하나입니다. k는 2이고 케이트는 38살입니다.","The only multiple of 36 strictly between 40 and 100 is 72. Hence k＝2 and Kate is 38.","40和100之间，36的倍数只有72。因此k＝2，凯特38岁。"),
      [box(677,439,731,468)], [math("40<72<100"),math("19×2=38")])
  ]);
  const targets=[755,474,169,124];
  add(14,[497,479,426,234],[
    step(tr("두 표적에서 빗나간 비율","Use the two miss rates","按两种未命中率列式"),
      tr("위쪽을 x번 겨누면 아래쪽은 27−x번입니다. 빗나간 비율은 각각 50%와 20%입니다.","With x shots at the upper target, the lower gets 27−x. Their miss rates are 50% and 20%.","瞄准上靶x次，下靶27−x次。两处未命中率分别为50%与20%。"),
      [ring(790,509,19),ring(892,566,19)], [math("0.5x+0.2(27−x)=9")],targets,null,[label("x",781,515),label("27−x",875,571)]),
    step(tr("조준 횟수에서 명중 횟수로","Go from attempts to hits","由射击次数求命中次数"),
      tr("정리하면 0.3x＝3.6, 즉 x＝12입니다. 위쪽 명중률이 50%이므로 6번 맞혔습니다.","Simplifying gives 0.3x＝3.6 and x＝12. Half those shots hit, giving six.","化简得0.3x＝3.6，所以x＝12。上靶命中率50%，命中6次。"),
      [box(679,680,723,708)], [math("0.3x=3.6"),math("12×0.5=6")])
  ]);
  add(15,[497,725,426,155],[
    step(tr("소수가 아닌 수부터 세기","Count the non-primes first","先数非素数"),
      tr("1부터 18까지의 소수는 2, 3, 5, 7, 11, 13, 17입니다. 1을 포함한 나머지 11개는 소수가 아닙니다.","The primes from 1 to 18 are 2, 3, 5, 7, 11, 13 and 17. The other eleven values, including 1, are non-prime.","1至18中的素数是2、3、5、7、11、13、17。其余11个数，包括1，都不是素数。"),
      [line(648,907,748)], [math("18−7=11")]),
    step(tr("첫 열한 번이 모두 빗나가는 경우","Allow for eleven unwanted draws first","考虑先抽到全部十一颗非素数"),
      tr("소수가 아닌 11개가 먼저 나올 수 있습니다. 여기서 세 개를 더 뽑으면 반드시 소수 공 3개가 생깁니다. 13개만으로는 보장할 수 없습니다.","All eleven non-primes could come out first. Three more draws then guarantee three primes; thirteen draws do not suffice.","11颗非素数球可能先全被抽出。再抽3颗才保证有三颗素数球；只抽13颗不能保证。"),
      [box(758,849,812,876)], [math("11+3=14")])
  ]);
  const grid=[810,898,112,144];
  add(16,[497,893,426,260],[
    step(tr("이을 수 있는 곳이 하나뿐인 두 칸","Find the two cells with one possible neighbour","找只能连到一格的两个位置"),
      tr("위쪽 안쪽 가운데 칸의 연속수는 X에만 올 수 있습니다. 아래쪽 안쪽 가운데 칸의 연속수는 맨 위에만 올 수 있습니다. 이 두 가운데 칸은 1과 8입니다.","The upper interior centre can link only to X; the lower interior centre can link only to the top cell. Those two centres must be the endpoints 1 and 8.","上面内侧的中心格只能连X，下面内侧的中心格只能连顶格。这两个中心格必须是数列两端的1和8。"),
      [box(849,938,879,971),box(849,970,880,1000),path([857,957],[852,1009]),path([872,980],[876,929])],[],grid),
    step(tr("가능한 배치와 수 뒤집기","Check one placement and its reversal","验证一个排法及其倒序"),
      tr("표시한 배치는 모든 연속수가 변이나 꼭짓점에서 만나지 않습니다. X가 2입니다. 모든 수를 9에서 빼면 X가 7인 배치도 됩니다.","The marked placement keeps consecutive values from touching even at a corner, with 2 at X. Replacing every value n by 9−n gives a valid placement with 7 at X.","图中排法让连续数既不共边也不共顶点，X为2。把每个n换成9−n，就得到X为7的排法。"),
      [box(847,998,882,1032)], [math("9−2=7")],grid,null,
      [label("7",864,928),label("3",834,956),label("1",864,956),label("4",894,956),
        label("5",834,987),label("8",864,987),label("6",894,987),label("2",871,1029)])
  ]);
  add(17,[60,85,427,116],[
    step(tr("큰 자리에 들어갈 수 확인","Choose the largest feasible leading digits","依次选可用的最大首位数字"),
      tr("180은 9로 나누어지고 몫 20도 한 자리 수의 곱으로 만들 수 있어 첫 자리는 9입니다. 이어서 20의 한 자리 약수 중 가장 큰 것은 5입니다.","9 divides 180 and the remaining product 20 can still be made from digits. The next largest digit dividing 20 is 5.","180能被9整除，剩下的积20仍可用一位数字组成。20最大的个位因数是5，所以第二位放5。"),
      [line(243,475,128)], [math("180÷9=20"),math("20÷5=4")]),
    step(tr("남은 곱 4를 유지하며 마무리","Complete the digits with product four","用积为4的数字补齐"),
      tr("셋째 자리에 4를 두고 뒤는 1로 채웁니다. 최댓값 954111의 자릿수 합은 21입니다.","Use 4 as the third digit and 1 in the remaining places. The maximum is 954111, with digit sum 21.","第三位放4，剩余位置填1。最大数为954111，数字和为21。"),
      [box(80,170,137,194)], [math("9+5+4+1+1+1=21")])
  ]);
  const tilted=[322,278,164,137];
  add(18,[60,287,427,231],[
    step(tr("합동인 두 길이와 가로 대각선","Use the equal sides and horizontal diagonal","标出全等边与水平对角线"),
      tr("색칠 직사각형 한 조각의 가로 폭을 w, 세로 높이를 h라 합니다. 큰 직사각형의 가로가 W이면, 기울어진 조각의 가로 대각선은 W−w입니다.","Use w and h for the width and height of the upright shaded piece. For total width W, the tilted piece's horizontal diagonal has length W−w.","直放的阴影长方形宽w、高h，大长方形宽W。斜放的一块的水平对角线长W−w。"),
      [path([342,397],[383,397],[383,326]),path([383,326],[467,326]),path([383,326],[447,289],[467,326])], [math("(W−w)²=w²+h²")],tilted),
    step(tr("서로 닮은 두 직각삼각형","Match two similar right triangles","找出两组相似直角三角形"),
      tr("색칠 조각의 긴 변은 AC와 평행합니다. 그 긴 변과 가로 대각선이 이루는 각에서 직각변 비가 w/h이고, AC의 큰 직각삼각형에서는 h/W입니다.","The long side is parallel to AC. At its angle to the horizontal diagonal, the right-triangle leg ratio is w/h. The triangle with diagonal AC gives the same ratio h/W.","阴影长方形的长边平行于AC。长边与水平对角线夹角的对边与邻边之比为w/h；以AC为斜边的大直角三角形中，同一比例为h/W。"),
      [path([383,326],[447,289],[467,326],[383,326]),path([342,397],[467,397],[467,326],[342,397])], [frac("w","h")+math("=")+frac("h","W"),math("h²=Ww")],tilted),
    step(tr("큰 직사각형의 넓이","Find the full rectangle area","求大长方形的面积"),
      tr("첫 식을 전개하면 W²−2Ww＝h²입니다. h²＝Ww를 대입하면 W＝3w입니다. 넓이 Wh는 4의 세 배인 12입니다.","Expanding the first equation gives W²−2Ww＝h². Substituting h²＝Ww gives W＝3w. Area Wh is three times 4, or 12.","展开第一式，得W²−2Ww＝h²。代入h²＝Ww，得W＝3w。面积Wh是4的三倍，即12。"),
      [path([342,326],[467,326],[467,397],[342,397],[342,326])], [math("W²=3Ww"),math("Wh=3×4=12")],tilted)
  ]);
  add(19,[60,611,426,116],[
    step(tr("소인수 11을 먼저 떼기","Factor out the forced prime eleven","先找出必有的素因数11"),
      tr("세 소수의 곱은 11의 배수입니다. 따라서 그중 하나는 11입니다. 나머지 p와 q에 대해 pq＝11＋p＋q입니다.","Their product is divisible by 11, so one prime is 11. For the other two, pq＝11＋p＋q.","积是11的倍数，所以其中一个素数是11。设另两个为p、q，则pq＝11＋p＋q。"),
      [line(214,381,657)], [math("(p−1)(q−1)=12")]),
    step(tr("인수쌍마다 소수 확인","Test the factor pairs for primality","逐对检查所得数是否为素数"),
      tr("12의 인수쌍 (1,12), (2,6), (3,4)에 1씩 더합니다. 두 수 모두 소수인 짝은 (2,13)과 (3,7)입니다. 가장 큰 합은 26입니다.","Add 1 to the entries of factor pairs (1,12), (2,6) and (3,4). Only (2,13) and (3,7) are both prime. The larger sum with 11 is 26.","给因数对(1,12)、(2,6)、(3,4)的每项加1。只有(2,13)和(3,7)全为素数。加上11后，最大和为26。"),
      [box(399,696,457,719)], [math("11+2+13=26")])
  ]);
  const bricks=[175,974,214,67];
  add(20,[60,815,427,299],[
    step(tr("앞의 두 번에 윗벽돌을 모두 빼기","Remove both top bricks first","前两次要取走两块上砖"),
      tr("4번 위에는 1번과 2번이 있습니다. 어느 쪽을 먼저 빼든 다음에는 위 벽돌 한 개와 끝 벽돌 한 개 중 골라야 합니다. 두 번째도 위를 고를 확률은 2분의 1입니다.","Bricks 1 and 2 both cover 4. Either first removal leaves one top brick and reveals one end brick. The second is a top brick with probability 1/2.","1号和2号都压着4号。无论先拿哪块，都剩一块上砖，并露出一块端砖。第二次仍选上砖的概率是1/2。"),
      [box(211,982,346,1012),path([245,1000],[280,1018]),path([311,1000],[282,1018])], [frac("1","2")],bricks),
    step(tr("세 번째에 아래 셋 중 4번","Then choose brick 4 from three available bricks","第三步在三块下砖中选4号"),
      tr("위 벽돌을 모두 뺀 뒤에는 3·4·5번이 가능합니다. 그중 4번일 확률은 3분의 1이라 전체 확률은 6분의 1입니다.","Once both top bricks are gone, 3, 4 and 5 are available. The chance of choosing 4 is 1/3, giving an overall probability of 1/6.","两块上砖拿走后，3、4、5号都可选。选到4号的概率是1/3，所以总概率为1/6。"),
      [box(180,1014,380,1036),ring(282,1024,9)], [frac("1","2")+math("×")+frac("1","3")+math("=")+frac("1","6")],bricks)
  ]);
  const overlap=[618,263,176,145];
  add(21,[497,130,426,358],[
    step(tr("겹친 가로와 세로의 길이","Find the width and height of the overlap","求重叠区域的宽和高"),
      tr("큰 정사각형 한 변을 s라 하면, 가로는 7과 8이 s를 덮으므로 15−s가 겹칩니다. 세로는 5와 7이 s를 덮으므로 12−s입니다.","For square side s, widths 7 and 8 cover s and overlap by 15−s. Heights 5 and 7 overlap by 12−s.","设正方形边长s。两块的横向长度为7和8，覆盖宽度s，重叠15−s；竖向相同道理，重叠12−s。"),
      [path([665,289],[727,289]),path([691,381],[755,381]),box(692,321,728,335)], [math("15−s"),math("12−s")],overlap),
    step(tr("넓이와 길이 차로 한 변 결정","Use area and the difference of lengths","用面积和长度差确定边长"),
      tr("겹친 두 변은 양수이며 차가 3, 곱이 18입니다. 변은 6과 3이므로 s는 9, 둘레는 36 cm입니다.","The two positive overlap lengths differ by 3 and multiply to 18. They are 6 and 3, so s＝9 and the perimeter is 36 cm.","重叠的两条边为正数，相差3且乘积是18，所以是6和3。于是s＝9，周长36厘米。"),
      [box(663,290,756,381),box(692,321,728,335)], [math("6×3=18"),math("4×9=36")],overlap)
  ]);
  const productDiagram=[802,528,125,93];
  add(22,[497,534,427,211],[
    step(tr("첫 자리 A가 1이어야 하는 까닭","Force the first digit to be one","说明首位A只能是1"),
      tr("서로 다른 수가 되려면 D는 2 이상입니다. A가 2 이상이면 곱이 2000D 이상으로, D로 시작하는 네 자리 수의 범위를 넘습니다.","A different result requires D≥2. If A≥2, the product is at least 2000D, beyond all four-digit numbers starting with D.","结果是不同的数，所以D≥2。若A≥2，乘积至少2000D，超过所有以D开头的四位数。"),
      [ring(841,548,9),ring(840,601,9),line(833,915,590)], [math("2000D≥1000(D+1)")],productDiagram),
    step(tr("끝자리가 1인 제곱과 가능한 범위","Use the units digit and the upper bound","用平方个位与上限筛选"),
      tr("A가 1이면 D²의 일의 자리는 1입니다. D≥2라서 D는 9입니다. 9를 곱해 9999 이하인 수는 1009부터 1109까지 10씩 늘어나는 11개입니다.","With A＝1, the units digit of D² is 1, forcing D＝9. The candidates whose product stays below 10000 are 1009 through 1109 in steps of ten: eleven numbers.","A＝1时，D²个位是1，而D≥2，所以D＝9。乘9后不超过9999的候选数是1009至1109，每次加10，共11个。"),
      [ring(905,604,10),ring(907,575,10)], [math("9×1109=9981"),math("9×1119=10071")],productDiagram)
  ]);
  const spiral=[749,785,175,180];
  add(23,[497,784,427,353],[
    step(tr("홀수 변 정사각형이 끝나는 수","Find the square numbers at each completed layer","找每层完成时的奇数平方"),
      tr("가운데 1칸에서 한 겹을 채우면 3×3, 다음 겹은 5×5입니다. 그림에서는 7 다음에 8·9를 채우면 첫 겹이 완성됩니다.","Starting from one cell, the first surrounding layer makes 3×3 and the next makes 5×5. In the diagram, place 8 and 9 to complete the first layer.","从中心一格出发，填完第一圈得到3×3，再填一圈得到5×5。在图中接着填8、9，第一圈就完成。"),
      [box(798,835,880,918),...arrow([809,904],[866,904])], [math("1,3²,5²")],spiral,null,[label("8",838,909),label("9",865,909)]),
    step(tr("45칸인 변의 실제 길이","Convert the 45-cell side to centimetres","把45格的边长换算成厘米"),
      tr("2025는 45²이므로 한 변이 45칸인 정사각형입니다. 한 칸이 0.5 cm라서 둘레가 90 cm입니다.","2025 is 45², so the completed figure is a square with 45 cells per side. The perimeter is 90 cm at 0.5 cm per cell.","2025＝45²，图形是边长45格的正方形。每格0.5厘米，所以周长90厘米。"),
      [box(517,1108,607,1133)], [math("4×45×0.5=90")])
  ]);
  add(24,[60,87,427,263],[
    step(tr("5와 짝수 세 자리의 위치","Place five and the even digits","确定5与三个偶数的位置"),
      tr("ABCDE가 5의 배수라 E는 5입니다. B·D·F는 짝수이므로 A·C는 1과 3입니다. 앞 세 자리 합은 4＋B이고 3의 배수라 B는 2입니다.","E is 5 by divisibility by 5. B, D and F are even, so A and C are 1 and 3. The sum 4＋B must be divisible by 3, forcing B＝2.","由5的整除性，E＝5。B、D、F是偶数，所以A、C是1和3。4＋B是3的倍数，故B＝2。"),
      [line(64,328,151),line(63,427,198),line(63,413,224)], [math("A+C=4"),math("4+B=6")]),
    step(tr("끝 두 자리에서 4의 배수 조건","Apply the last-two-digit rule","用末两位检查4的整除性"),
      tr("C는 홀수라 10C를 4로 나눈 나머지는 2입니다. 아직 남은 4와 6 중 D에 6을 놓아야 CD가 4의 배수입니다. 따라서 F는 4입니다.","Odd C makes 10C leave remainder 2 modulo 4. Of the remaining digits 4 and 6, only D＝6 makes CD divisible by 4. Thus F＝4.","C为奇数，10C除以4余2。剩下4和6，D只能取6，才能使CD被4整除。因此F＝4。"),
      [box(221,263,271,287)], [math("123654"),math("321654")])
  ]);
  const chordFigure=[194,581,157,155];
  add(25,[60,455,428,359],[
    step(tr("현의 중점과 두 반지름","Mark the chord midpoint and radii","标出弦中点与两圆半径"),
      tr("큰 원 중심에서 현에 내린 수선은 현을 반으로 나눕니다. 두 중심이 현과 평행한 직선 위에 있어 수선 길이는 작은 원의 반지름 r입니다.","The perpendicular from the large centre bisects the chord. As the centres lie on a line parallel to the chord, the perpendicular distance equals the small radius r.","由大圆心到弦的垂线平分弦。两圆心连线平行于弦，所以垂距等于小圆半径r。"),
      [path([274,660],[233,660],[233,605],[274,660]),path([233,651],[242,651],[242,660])],[],chordFigure,null,
      [label("8",223,638),label("r",250,657),label("R",260,629)]),
    step(tr("직각삼각형의 식을 넓이로","Turn the right-triangle equation into an area","把直角三角形等式用于面积"),
      tr("큰 반지름 R을 빗변으로 하면 R²−r²＝8²입니다. 색칠한 넓이는 두 원 넓이의 차이인 64π입니다.","With large radius R as the hypotenuse, R²−r²＝8². The shaded difference of areas is 64π.","以大圆半径R为斜边，得R²−r²＝8²。两圆面积之差为64π。"),
      [path([274,660],[233,660],[233,605],[274,660])], [math("π(R²−r²)=64π")],chordFigure)
  ]);
  add(26,[60,922,427,193],[
    step(tr("평균과 같은 값을 추가하기","Add a value equal to the current mean","加入一个等于当前平均数的数"),
      tr("처음 두 항의 평균을 m이라 두면 합은 2m입니다. 셋째 항 m을 더하면 세 항의 합은 3m이라 평균은 그대로입니다. 이후에도 반복됩니다.","Let the first mean be m. The first two terms sum to 2m; adding the third term m gives 3m across three terms. The mean stays m at every step.","设前两项平均为m，则和为2m。加上第三项m，三项和为3m，平均仍为m。以后同理。"),
      [line(118,478,969),line(64,427,991)], [frac("2m+m","3")+math("=m")]),
    step(tr("열째 항에서 처음 평균으로","Recover the first mean from term ten","由第十项倒推最初的平均数"),
      tr("열째 항이 26이므로 처음 두 항 평균도 26입니다. 두 항의 합 52에서 첫 항 8을 빼면 44입니다.","Term ten is 26, so the first two also average 26. Subtract the first term 8 from their sum 52 to get 44.","第十项是26，所以前两项的平均也是26。从两项和52减去首项8，得到44。"),
      [box(319,1073,375,1104)], [math("2×26−8=44")])
  ]);
  const triangleNumbers=[800,84,125,117];
  add(27,[497,85,427,257],[
    step(tr("세 변의 합에서 두 번 세는 수","Identify the vertices counted twice","找出三边合计中重复的数"),
      tr("같은 변의 합을 s, 세 꼭짓점 합을 v라고 합시다. 세 변을 모두 더하면 1부터 6까지의 합 21에 꼭짓점 합이 한 번 더 붙습니다.","Let s be the common side sum and v the vertex sum. Adding all three side sums counts 1 through 6 once, then counts the vertices once more.","设每边和为s，顶点和为v。三边相加时先数1至6的总和21，再多算一次三个顶点。"),
      [path([865,109],[827,174],[901,174],[865,109]),ring(865,111,12),ring(829,176,12),ring(902,176,12)], [math("3s=21+v")],triangleNumbers),
    step(tr("가능한 꼭짓점 합을 좁히기","Restrict possible vertex sums","缩小顶点和的范围"),
      tr("가장 작아도 1＋2＋3＝6, 가장 커도 4＋5＋6＝15입니다. 21과 3s가 모두 3의 배수라 v는 6·9·12·15 중 하나입니다.","The smallest possible v is 6 and the largest is 15. Since 21 and 3s are multiples of 3, only 6, 9, 12 and 15 can occur.","v最小为6，最大为15。21与3s都是3的倍数，所以v只能是6、9、12、15。"),
      [ring(865,111,12),ring(829,176,12),ring(902,176,12)], [math("6≤v≤15"),math("v=6,9,12,15")],triangleNumbers),
    step(tr("네 가지가 모두 되는지 배열하기","Check an arrangement for each sum","给出四种顶点和的排法"),
      tr("각 열은 하나의 배치입니다. 위 행은 위·왼쪽 아래·오른쪽 아래 꼭짓점, 아래 행은 왼쪽·오른쪽·아래 변의 중간 수입니다. 네 배치 모두 세 변의 합이 같습니다.","Each column is one solution. Read vertices as top, bottom-left, bottom-right, and midpoints as left, right, bottom. The three side sums are equal in every column.","每列是一种排法。顶点按上、左下、右下排列；中点按左、右、底边排列。每种排法都使三边的和相等。"),
      [ring(865,111,11),ring(847,142,10),ring(884,142,10),ring(865,176,10)], [],triangleNumbers,
      table(tr("윗줄 꼭짓점 · 아랫줄 변의 중간","Vertices above · Midpoints below","上排顶点 · 下排中点"),
        ["v=6","v=9","v=12","v=15"],
        [["1 2 3","1 3 5","2 4 6","4 5 6"],["6 5 4","6 4 2","5 3 1","3 2 1"]]))
  ]);
  add(28,[497,355,427,155],[
    step(tr("파란색을 받는 쌍둥이 쌍 수","Count blue twin pairs first","先确定戴蓝帽的双胞胎对数"),
      tr("파란 모자를 받는 쌍둥이가 0·1·2·3쌍이면, 나머지 여섯 사람에게 주어야 할 파란 모자는 각각 6·4·2·0개입니다.","With 0, 1, 2 or 3 blue twin pairs, the six other children still need 6, 4, 2 or 0 blue hats respectively.","戴蓝帽的双胞胎有0、1、2或3对时，其余六人需分别得到6、4、2或0顶蓝帽。"),
      [line(639,903,365),line(567,819,408)], [math("6−2k")]),
    step(tr("쌍의 선택과 나머지 선택을 곱하기","Multiply the pair and individual choices","把选对子与选个人的种数相乘"),
      tr("가운데 두 경우에는 쌍을 고르는 방법이 3개, 나머지에서 4명 또는 2명을 고르는 방법이 15개입니다. 양끝은 각각 1가지라 합은 92입니다.","In either middle case there are 3 pair choices and 15 ways to pick four or two other children. The two extreme cases each give 1, for 92 total.","中间两种情况各有3种选对子的方法、15种从其余人中选4人或2人的方法。两端各1种，总共92种。"),
      [box(677,479,734,506)], [math("1+3×15+3×15+1=92")])
  ]);
  const areaFigure=[573,648,278,225];
  add(29,[497,525,427,409],[
    step(tr("넓이비를 유지하는 좌표","Set coordinates that preserve area ratios","建立保持面积比的坐标"),
      tr("BA와 BC를 좌표축으로 삼아 A를 (0,1), B를 (0,0), C를 (1,0)으로 둡니다. 모든 삼각형 넓이에 같은 배율이 적용됩니다. I는 (1/2,0), J는 (1/3,2/3)입니다.","Use BA and BC as coordinate axes, setting A(0,1), B(0,0) and C(1,0). This scales all triangle areas by the same factor. I is (1/2,0) and J is (1/3,2/3).","以BA、BC为坐标轴，令A(0,1)、B(0,0)、C(1,0)。各三角形面积同倍缩放。I为(1/2,0)，J为(1/3,2/3)。"),
      [path([733,675],[597,858],[825,858]),ring(710,858,8),ring(761,736,8)],[],areaFigure),
    step(tr("두 직선의 교점 구하기","Intersect the two segment lines","求两条线段的交点"),
      tr("AI는 y＝1−2x, BJ는 y＝2x입니다. 두 식을 같게 놓으면 교점 L의 x는 1/4, y는 1/2입니다.","AI has y＝1−2x and BJ has y＝2x. Equating them gives L at x＝1/4 and y＝1/2.","AI为y＝1−2x，BJ为y＝2x。令两式相等，得交点L的x＝1/4、y＝1/2。"),
      [path([733,675],[710,858]),path([597,858],[761,737]),ring(721,766,10)], [math("1−2x=2x"),math("x=")+frac("1","4")],areaFigure),
    step(tr("밑변의 길이 비로 넓이 구하기","Use shared heights and base ratios","利用等高三角形的底边比"),
      tr("AJ는 AC의 1/3이라 ABJ 넓이는 20입니다. L과 J의 x좌표 비가 3:4라 BL은 BJ의 3/4, JL은 1/4입니다. 같은 높이에서 밑변 비를 적용하면 넓이는 5입니다.","AJ is one-third of AC, making area ABJ equal to 20. The x-coordinates give BL:BJ＝3:4, leaving JL:BJ＝1:4. The shared height gives area 5.","AJ是AC的1/3，所以ABJ面积为20。由横坐标比得BL:BJ＝3:4，所以JL:BJ＝1:4。两三角形等高，ALJ面积为5。"),
      [path([733,675],[721,766],[761,737],[733,675]),path([721,766],[761,737])], [math("60×")+frac("1","3")+math("×")+frac("1","4")+math("=5")],areaFigure)
  ]);
  const finalGrid=[759,944,169,91];
  add(30,[497,943,427,214],[
    step(tr("작은 수부터 어느 행에 넣을지 고르기","Choose a row for each successive number","按数字从小到大选择所在行"),
      tr("행 안에서는 언제나 왼쪽 빈칸부터 채웁니다. 어느 시점에도 아래에 넣은 수가 더 많을 수 없습니다. 그래야 위 칸이 아래 칸보다 먼저 채워집니다.","Fill the next leftmost cell in the chosen row. The lower row can never be ahead, since the upper cell in each column must be filled first.","每次填所选行最左空格。下行填入的个数不能多于上行，才能保证每列上格先填。"),
      [box(773,953,809,991),box(773,990,809,1028),...arrow([792,966],[792,1016])], [],finalGrid),
    step(tr("바로 전 두 상태의 수를 더하기","Add the ways from the two previous states","把两个前一步状态的种数相加"),
      tr("위 u칸, 아래 d칸을 채우는 방법은 마지막 수를 위에 놓는 경우와 아래에 놓는 경우를 더합니다. 예를 들어 (u,d)＝(3,2)는 (2,2)의 2가지와 (3,1)의 3가지를 더해 5가지입니다.","At u top and d bottom entries, add the ways whose last number goes in the top or bottom row. For (u,d)＝(3,2), the two preceding counts are 2 and 3, giving 5.","上行u格、下行d格时，把最后一数放在上行和放在下行的两种情况相加。例如(u,d)＝(3,2)的两种前一步分别有2和3种，合为5种。"),
      [box(771,952,884,991),box(771,990,847,1028)], [],finalGrid,
      table(tr("아래 행을 0–2칸 채운 경우","Zero to two filled cells in the lower row","下行填0至2格"),
        ["d ∖ u","0","1","2","3","4"],
        [["0","1","1","1","1","1"],["1","–","1","2","3","4"],["2","–","–","2","5","9"]])),
    step(tr("두 행을 모두 채우기","Finish filling both rows","填满上下两行"),
      tr("위 4칸·아래 3칸까지는 5＋9＝14가지입니다. 이때 비어 있는 마지막 칸은 오른쪽 아래 한 곳뿐이라, 완성한 배열도 14가지입니다.","Four filled above and three below give 5＋9＝14 ways. Only the bottom-right cell remains, so there are 14 complete fillings.","上行4格、下行3格时有5＋9＝14种。此时只剩右下角一格，因此最后有14种排法。"),
      [box(884,989,919,1028)], [],finalGrid,
      table(tr("마지막 두 열의 경우의 수","Counts for the final two columns","最后两列对应的种数"),
        ["d ∖ u","3","4"],[["2","5","9"],["3","5","14"],["4","–","14"]]))
  ]);

  window.GFIELDKangaroo2025Grade910Board=Object.freeze(lessons);
})(window);
