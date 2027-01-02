// One worked example per map stop. The same strings drive the map and its local translations.
(function () {
  "use strict";
  const examples = {
    3: [
      [
        ["자릿값","Place value","位值"],
        ["406을 십 모형과 일 모형만으로 나타내려면 각각 몇 개가 필요할까요? 십 모형을 가장 많이 쓰세요.","Build 406 using only tens and ones. How many of each do you need if you use as many tens as possible?","只用十和一组成406，尽量多用十。各需要多少个？"],
        ["100은 10이 10개입니다. 400을 십 모형 40개로 바꾸고 일 모형 6개를 더합니다.","Each hundred is 10 tens. Trade 4 hundreds for 40 tens, then add 6 ones.","1个百是10个十。把4个百换成40个十，再加6个一。"]
      ],
      [
        ["배열","Arrays","排列"],
        ["바둑돌을 한 줄에 6개씩 4줄로 놓았습니다. 한 줄에 3개씩 다시 놓으면 몇 줄일까요?","There are 4 rows of 6 counters. How many rows will there be with 3 counters in each row?","每排放6枚棋子，共4排。改为每排3枚，可以排几排？"],
        ["한 줄을 두 줄로 나누면 줄 수가 두 배가 됩니다. 24 ÷ 3 = 8이므로 8줄입니다.","Each row splits into two rows. There are 24 ÷ 3 = 8 rows.","每排分成两排，排数加倍。24 ÷ 3 = 8，共8排。"]
      ],
      [
        ["남은 수","Remainder","余数"],
        ["연필 29자루를 한 봉지에 4자루씩 담습니다. 가득 찬 봉지 수와 남은 연필 수를 구하세요.","Pack 29 pencils in bags of 4. How many full bags can you make? How many pencils are left?","把29支铅笔每4支装一袋。能装满几袋？还剩几支？"],
        ["4 × 7 = 28이므로 7봉지를 채우고 1자루가 남습니다. 한 봉지를 더 채우려면 3자루가 필요합니다.","Seven full bags use 4 × 7 = 28 pencils. One remains, so you would need 3 more for another full bag.","4 × 7 = 28，可以装满7袋，剩1支。再有3支才能多装满一袋。"]
      ],
      [
        ["분배법칙","Distribute","分配律"],
        ["7 × 9를 7 × 10에서 시작해 구해 보세요. 무엇을 빼야 할까요?","Start from 7 × 10 to find 7 × 9. What should you subtract?","从7 × 10算出7 × 9。要减去多少？"],
        ["7개씩 10묶음에서 한 묶음을 뺍니다. 70 − 7 = 63입니다.","Remove one group of 7 from 10 groups of 7. That gives 70 − 7 = 63.","从10组中拿走1组，每组有7个。70 − 7 = 63。"]
      ]
    ],
    4: [
      [
        ["규칙","Patterns","规律"],
        ["표의 윗줄은 1, 2, 3, 4이고 아랫줄은 5, 8, 11, □입니다. 같은 수씩 늘어날 때 빈칸을 구하세요.","A table pairs 1, 2, 3, 4 with 5, 8, 11, □. The outputs increase by a fixed amount. Find the missing number.","表中1、2、3、4分别对应5、8、11、□。对应的数每次增加相同的数，求空格中的数。"],
        ["8 − 5와 11 − 8은 모두 3입니다. 11에 3을 더하면 14입니다.","Both 8 − 5 and 11 − 8 are 3. Add 3 to 11 to get 14.","8 − 5和11 − 8都等于3。11加3等于14。"]
      ],
      [
        ["분수 비교","Fractions","分数比较"],
        ["길이가 같은 두 띠에서 각각 3/4 과 5/8 만큼 잘랐습니다. 어느 쪽을 더 길게 잘랐나요?","Two strips are equally long. Compare 3/4 of one strip with 5/8 of the other. Which piece is longer?","两条纸带一样长。分别剪下其中的 3/4 和 5/8，哪一段比较长？"],
        ["각 띠를 8등분하면 3/4 은 6칸입니다. 6칸이 5칸보다 길어 첫째 조각이 더 깁니다.","Divide each strip into eighths. The first piece covers 6 eighths and the second covers 5, so the first is longer.","把每条纸带平均分成8份。第一段占6份，第二段占5份，所以第一段较长。"]
      ],
      [
        ["넓이","Area","面积"],
        ["둘레가 20 cm인 직사각형의 가로가 6 cm입니다. 넓이는 얼마인가요?","A rectangle is 6 cm long and has perimeter 20 cm. Find its area.","长方形的长是6 cm，周长是20 cm。求面积。"],
        ["가로와 세로의 합은 20 ÷ 2 = 10 cm입니다. 세로는 4 cm이므로 넓이는 6 × 4 = 24 cm²입니다.","Length plus width is 20 ÷ 2 = 10 cm. The width is 4 cm, so the area is 6 × 4 = 24 cm².","长与宽的和是20 ÷ 2 = 10 cm。宽是4 cm，面积是6 × 4 = 24 cm²。"]
      ],
      [
        ["곱셈 순서","Regroup","巧算"],
        ["12 × 25를 곱셈 순서를 바꾸어 간단히 계산해 보세요.","Regroup the factors in 12 × 25 to make the calculation easier.","重新组合因数，简便计算12 × 25。"],
        ["12를 3 × 4로 나타내면 4 × 25를 먼저 계산할 수 있습니다. 3 × 100 = 300입니다.","Write 12 as 3 × 4. Group 4 with 25 to get 100. Then 3 × 100 = 300.","把12写成3 × 4，先算4 × 25 = 100，再算3 × 100 = 300。"]
      ]
    ],
    5: [
      [
        ["곱의 크기","Estimation","估算"],
        ["0.6 × 35가 35보다 클까요, 작을까요? 계산하기 전에 예상해 보세요.","Is 0.6 × 35 greater or less than 35? Predict before calculating.","先不计算，判断0.6 × 35比35大还是小。"],
        ["0.6은 1보다 작으므로 35의 일부만 구합니다. 35를 10등분한 것 중 6개가 21입니다.","Multiplying by 0.6 takes six tenths of 35. This is less than 35 and equals 21.","0.6小于1，求35的十分之六，结果比35小，等于21。"]
      ],
      [
        ["단위량","Unit cost","单价"],
        ["같은 공책 4권의 값이 6달러입니다. 같은 가격으로 10권을 사면 얼마인가요?","Four identical notebooks cost $6. How much do 10 notebooks cost at the same unit price?","4本相同的笔记本共6元。按相同的单价买10本要多少钱？"],
        ["한 권에 6 ÷ 4 = 1.5달러입니다. 10권의 값은 15달러입니다.","One notebook costs $6 ÷ 4 = $1.50. Ten cost $15.","每本6 ÷ 4 = 1.5元。10本共15元。"]
      ],
      [
        ["부피","Volume","体积"],
        ["한 층에 단위 정육면체를 5개씩 3줄 놓습니다. 4층을 빈틈없이 쌓으면 부피는 얼마인가요?","Each layer has 3 rows of 5 unit cubes. Find the volume of 4 full layers.","每层放3排单位正方体，每排5个。叠满4层，体积是多少？"],
        ["한 층에는 5 × 3 = 15개가 들어갑니다. 4층에는 60개가 들어가므로 부피는 60세제곱단위입니다.","One layer contains 5 × 3 = 15 cubes. Four layers give a volume of 60 cubic units.","每层有5 × 3 = 15个正方体。4层的体积是60立方单位。"]
      ],
      [
        ["통분","Fractions","通分"],
        ["1/2 + 1/3 을 2/5 라고 계산했습니다. 어떤 점이 잘못됐나요?","A student adds 1/2 and 1/3 and gets 2/5. What went wrong?","有人把 1/2 和 1/3 相加得到 2/5。错在哪里？"],
        ["두 조각의 크기가 다릅니다. 같은 크기의 조각으로 바꾸면 3/6 + 2/6 = 5/6 입니다.","Halves and thirds are different-sized parts. Use sixths instead. Then 3/6 + 2/6 = 5/6.","二分之一和三分之一的单位不同。通分后，3/6 + 2/6 = 5/6。"]
      ]
    ],
    6: [
      [
        ["음수","Negatives","负数"],
        ["기온이 −4°C에서 3°C로 올랐습니다. 몇 도 올랐나요?","The temperature rises from −4°C to 3°C. How large is the increase?","气温从−4°C升到3°C。上升了多少摄氏度？"],
        ["−4에서 0까지 4도, 0에서 3까지 3도입니다. 모두 7도 올랐습니다.","It rises 4 degrees to zero and another 3 above zero, for a total rise of 7°C.","先升4°C到0°C，再升3°C，共升了7°C。"]
      ],
      [
        ["비","Ratios","比"],
        ["물과 원액을 5 대 2로 섞어 음료 28컵을 만들었습니다. 원액은 몇 컵인가요?","Water and concentrate are mixed in the ratio 5 to 2 to make 28 cups. How many cups of concentrate are needed?","水和浓缩汁按5比2混合成28杯饮料。用了几杯浓缩汁？"],
        ["전체 7몫이 28컵이므로 한 몫은 4컵입니다. 원액 2몫은 8컵입니다.","The 7 equal parts total 28 cups, so each part is 4 cups. Two parts of concentrate give 8 cups.","7份共28杯，每份4杯。浓缩汁占2份，共8杯。"]
      ],
      [
        ["공배수","Multiples","公倍数"],
        ["6분, 8분 간격으로 울리는 두 알람이 지금 함께 울렸습니다. 다음에 함께 울릴 때는 몇 분 뒤일까요?","Two alarms sound together now. They repeat every 6 and 8 minutes. When will they next sound together?","两个闹钟刚刚同时响起，分别每6分钟和8分钟响一次。再过几分钟会同时响起？"],
        ["6의 배수 6, 12, 18, 24 중 8의 배수가 처음 나오는 수는 24입니다. 24분 뒤입니다.","Check 6, 12, 18, 24 in order. The first multiple of 6 also divisible by 8 is 24, so the wait is 24 minutes.","依次看6、12、18、24。第一个也是8的倍数的数是24，所以要等24分钟。"]
      ],
      [
        ["분배법칙","Distribute","分配律"],
        ["3(x + 4)를 3x + 4로 정리했습니다. x에 0을 넣어 두 식을 비교해 보세요.","Is 3(x + 4) equal to 3x + 4 for all x? Try x = 0.","3(x + 4)和3x + 4恒等吗？试把0代入x。"],
        ["두 식의 값은 12와 4로 다릅니다. 괄호 안의 두 항에 모두 3을 곱하면 3x + 12입니다.","The values are 12 and 4. Multiplying both terms inside the parentheses by 3 gives 3x + 12.","两个式子的值分别是12和4。括号内两项都要乘3，得到3x + 12。"]
      ]
    ],
    7: [
      [
        ["유리수","Rationals","有理数"],
        ["−3에서 −8을 빼면 수직선에서 어느 쪽으로 얼마나 이동하나요?","To calculate −3 − (−8), how far and in which direction do you move from −3?","计算−3 − (−8)时，从−3出发，沿数轴往哪个方向移动几个单位？"],
        ["음수를 빼면 그 수의 반대수를 더합니다. 오른쪽으로 8만큼 이동하면 −3 + 8 = 5입니다.","Subtracting a negative adds its opposite. Move 8 units right to reach −3 + 8 = 5.","减去一个负数等于加上它的相反数。向右移8个单位，得到−3 + 8 = 5。"]
      ],
      [
        ["비례","Proportion","正比例"],
        ["y가 x에 정비례합니다. x = 4일 때 y = 10이면 x = 6일 때 y는 얼마인가요?","The value of y is directly proportional to x. If y = 10 when x = 4, find y when x = 6.","y与x成正比。已知x = 4时y = 10，求x = 6时y的值。"],
        ["x가 1일 때 y는 10 ÷ 4 = 2.5입니다. y = 2.5x에 6을 대입하면 15입니다.","For each unit of x, y is 10 ÷ 4 = 2.5. Substitute 6 into y = 2.5x to get 15.","比例常数是10 ÷ 4 = 2.5。把x = 6代入y = 2.5x，得y = 15。"]
      ],
      [
        ["방정식","Equations","方程"],
        ["3(x − 2) = 15를 풀고 구한 값을 처음 식에 대입해 보세요.","Solve 3(x − 2) = 15. Check your answer in the original equation.","解方程3(x − 2) = 15，并把答案代回原式检验。"],
        ["양변을 3으로 나누면 x − 2 = 5입니다. 양변에 2를 더하면 x = 7이고, 3(7 − 2) = 15입니다.","Divide both sides by 3 to get x − 2 = 5. Add 2 to get x = 7. Check that 3(7 − 2) = 15.","两边同除以3，得x − 2 = 5。两边加2，得x = 7。检验可得3(7 − 2) = 15。"]
      ],
      [
        ["축척","Scale","比例尺"],
        ["지도에서 2 cm가 실제 거리 500 m를 나타냅니다. 지도에서 7 cm인 길은 실제로 몇 km인가요?","On a map, 2 cm represents 500 m. How many kilometres does 7 cm represent?","地图上2 cm代表实际距离500 m。地图上7 cm代表多少千米？"],
        ["지도에서 1 cm는 실제로 250 m입니다. 7 × 250 = 1,750 m이므로 1.75 km입니다.","Each centimetre represents 250 m. The distance is 7 × 250 = 1,750 m, or 1.75 km.","地图上1 cm代表250 m。7 × 250 = 1,750 m，即1.75 km。"]
      ],
      [
        ["확률","Probability","概率"],
        ["동전 두 개를 던지면 앞면이 꼭 한 번 나올 확률은 얼마인가요? 두 동전은 공정하며 결과는 서로 독립입니다.","Toss two fair coins independently. What is the probability of getting exactly one head?","独立抛掷两枚均匀的硬币，恰好出现一个正面的概率是多少？"],
        ["앞앞, 앞뒤, 뒤앞, 뒤뒤는 나올 가능성이 같습니다. 이 중 앞뒤와 뒤앞 두 가지이므로 확률은 2/4 = 1/2 입니다.","HH, HT, TH and TT are equally likely. HT and TH give exactly one head, so the probability is 2/4 = 1/2.","正正、正反、反正、反反这四种结果等可能。其中两种恰好有一个正面，所以概率是 2/4 = 1/2。"]
      ]
    ],
    8: [
      [
        ["기울기","Slope","斜率"],
        ["두 점 (1, 3), (5, 11)을 지나는 직선의 기울기를 구하세요.","Find the slope of the line through (1, 3) and (5, 11).","求经过点(1, 3)和(5, 11)的直线的斜率。"],
        ["x의 증가량은 4이고 y의 증가량은 8입니다. 기울기는 8 ÷ 4 = 2입니다.","The change in x is 4 and the change in y is 8. The slope is 8 ÷ 4 = 2.","x增加4，y增加8，斜率是8 ÷ 4 = 2。"]
      ],
      [
        ["교점","Intersection","交点"],
        ["두 직선 y = 2x + 1과 y = 7 − x의 교점을 구하세요.","Where do the lines y = 2x + 1 and y = 7 − x meet?","求直线y = 2x + 1与y = 7 − x的交点。"],
        ["교점에서는 두 식의 y값이 같습니다. 2x + 1 = 7 − x를 풀면 x = 2이고 y = 5입니다. 교점은 (2, 5)입니다.","At the intersection, 2x + 1 = 7 − x. This gives x = 2 and y = 5, so the point is (2, 5).","交点处两个式子的y值相等。解2x + 1 = 7 − x，得x = 2，y = 5。交点为(2, 5)。"]
      ],
      [
        ["제곱근","Roots","平方根"],
        ["넓이가 50 cm²인 정사각형의 한 변은 몇 cm인가요? 근호를 사용해 나타내세요.","A square has area 50 cm². Express the side length in simplest radical form.","正方形的面积是50 cm²。用最简根式表示边长。"],
        ["한 변의 길이는 양수이므로 √50 = √25 × √2 = 5√2 cm입니다.","The length is positive. Since 50 = 25 × 2, the side is √50 = 5√2 cm.","边长为正数。因为50 = 25 × 2，所以边长是√50 = 5√2 cm。"]
      ],
      [
        ["피타고라스","Right angles","勾股定理"],
        ["길이가 6, 8, 11인 세 선분으로 만든 삼각형이 직각삼각형인지 판단하세요.","Do sides of length 6, 8 and 11 form a right triangle? Explain.","边长为6、8、11的三角形是直角三角形吗？说明理由。"],
        ["가장 긴 변의 제곱은 121입니다. 6² + 8² = 100이므로 피타고라스 정리를 만족하지 않습니다.","The longest side has square 121. Since 6² + 8² = 100, the triangle cannot be right-angled.","最长边的平方为121。6² + 8² = 100，与121不相等，所以不是直角三角形。"]
      ]
    ],
    9: [
      [
        ["이차함수","Quadratics","二次函数"],
        ["y = (x − 3)² − 4의 그래프가 x축과 만나는 두 점을 구하세요.","Find the x-intercepts of y = (x − 3)² − 4.","求y = (x − 3)² − 4的图像与x轴的两个交点。"],
        ["y = 0을 대입하면 (x − 3)² = 4입니다. x − 3은 2 또는 −2이므로 두 점은 (5, 0), (1, 0)입니다.","Set y = 0. Then x − 3 is 2 or −2. The intercepts are (5, 0) and (1, 0).","令y = 0，得(x − 3)² = 4。因此x − 3为2或−2，交点是(5, 0)和(1, 0)。"]
      ],
      [
        ["닮음","Similarity","相似"],
        ["닮은 두 삼각형에서 대응하는 변의 길이의 비가 2 대 3입니다. 작은 삼각형의 넓이가 20이면 큰 삼각형의 넓이는 얼마인가요?","Corresponding sides of two similar triangles are in the ratio 2 to 3. The smaller area is 20. Find the larger area.","两个相似三角形的对应边长之比为2比3。小三角形的面积是20，求大三角形的面积。"],
        ["밑변과 높이가 각각 1.5배가 됩니다. 넓이는 20 × 1.5² = 45입니다.","Both base and height scale by 1.5. The larger area is 20 × 1.5² = 45.","底和高都变为原来的1.5倍，面积为20 × 1.5² = 45。"]
      ],
      [
        ["경우의 수","Counting","计数"],
        ["1, 2, 3, 4 중 서로 다른 두 숫자로 만들 수 있는 두 자리 짝수는 모두 몇 개인가요?","How many two-digit even numbers can you form from 1, 2, 3 and 4 without repeating a digit?","从1、2、3、4中选两个不同的数字，能组成多少个两位偶数？"],
        ["일의 자리는 2 또는 4입니다. 각각 십의 자리에 남은 세 숫자 중 하나를 놓으므로 2 × 3 = 6개입니다.","The units digit is 2 or 4. Each choice leaves three options for the tens digit. There are 2 × 3 = 6 numbers.","个位只能是2或4。每种情况下，十位有3种选择，共2 × 3 = 6个。"]
      ],
      [
        ["정의역","Domain","定义域"],
        ["실수 범위에서 함수 y = √(2x − 6)의 정의역을 구하세요.","Find the real domain of y = √(2x − 6).","求函数y = √(2x − 6)在实数范围内的定义域。"],
        ["근호 안의 식은 0 이상이어야 합니다. 2x − 6 ≥ 0을 풀면 x ≥ 3입니다.","The quantity under the square root must be nonnegative. Solving 2x − 6 ≥ 0 gives x ≥ 3.","根号内的式子必须大于或等于0。解2x − 6 ≥ 0，得x ≥ 3。"]
      ]
    ],
    10: [
      [
        ["삼각함수","Sine","正弦"],
        ["0° 이상 360° 미만에서 sin θ = 1/2 을 만족하는 각을 모두 구하세요.","Find all angles with sin θ = 1/2 for 0° ≤ θ < 360°.","在0° ≤ θ < 360°内，求满足 sin θ = 1/2 的所有角。"],
        ["단위원에서 y좌표가 1/2 인 점은 제1사분면과 제2사분면에 있습니다. 따라서 30°와 150°입니다.","On the unit circle the y-coordinate is 1/2 in quadrants I and II. The angles are 30° and 150°.","单位圆上纵坐标为 1/2 的两点分别在第一和第二象限，对应的角为30°和150°。"]
      ],
      [
        ["최댓값","Maximum","最大值"],
        ["둘레가 40인 직사각형의 넓이는 최대 얼마인가요?","A rectangle has perimeter 40. Find its greatest possible area.","长方形的周长为40。求面积的最大值。"],
        ["가로를 x라 하면 넓이는 x(20 − x) = 100 − (x − 10)²입니다. x = 10일 때 최댓값은 100입니다.","For width x, the area is x(20 − x) = 100 − (x − 10)². It reaches 100 when x = 10.","设宽为x，面积为x(20 − x) = 100 − (x − 10)²。当x = 10时，最大面积为100。"]
      ],
      [
        ["나머지","Remainders","余数"],
        ["7의 23제곱을 10으로 나눈 나머지를 구하세요.","What is the remainder when 7²³ is divided by 10?","求7²³除以10的余数。"],
        ["7의 거듭제곱의 일의 자리는 7, 9, 3, 1로 반복됩니다. 23 = 4 × 5 + 3이므로 나머지는 3입니다.","The units digits repeat in the cycle 7, 9, 3, 1. Since 23 = 4 × 5 + 3, the remainder is 3.","个位数字按7、9、3、1循环。23 = 4 × 5 + 3，所以余数是3。"]
      ],
      [
        ["증명","Proof","证明"],
        ["연속한 두 홀수의 합이 항상 4의 배수임을 보이세요.","Prove that the sum of two consecutive odd integers is divisible by 4.","证明两个连续奇数的和一定能被4整除。"],
        ["정수 n에 대해 두 수를 2n + 1과 2n + 3으로 놓습니다. 그 합은 4(n + 1)이므로 4의 배수입니다.","Write the numbers as 2n + 1 and 2n + 3 for an integer n. Their sum is 4(n + 1), a multiple of 4.","设两个连续奇数为2n + 1和2n + 3，其中n为整数。和为4(n + 1)，所以能被4整除。"]
      ]
    ],
    11: [
      [
        ["지수함수","Growth","指数增长"],
        ["어떤 양이 3시간마다 두 배가 됩니다. 처음에 80이면 12시간 뒤에는 얼마인가요?","A quantity doubles every 3 hours. Starting at 80, what is its value after 12 hours?","某个量每3小时翻一倍。初始值为80，12小时后是多少？"],
        ["12시간 동안 네 번 두 배가 됩니다. 80 × 2⁴ = 1,280입니다.","There are 12 ÷ 3 = 4 doubling periods. The value is 80 × 2⁴ = 1,280.","12 ÷ 3 = 4，共翻倍4次，得到80 × 2⁴ = 1,280。"]
      ],
      [
        ["변화율","Rate","变化率"],
        ["f(x) = x²에서 x가 1에서 4까지 변할 때 평균변화율을 구하세요.","Find the average rate of change of f(x) = x² from x = 1 to x = 4.","求f(x) = x²从x = 1到x = 4的平均变化率。"],
        ["함숫값은 16 − 1 = 15만큼, x는 4 − 1 = 3만큼 증가합니다. 평균변화율은 15 ÷ 3 = 5입니다.","The output increases by 16 − 1 = 15 as x increases by 3. The average rate of change is 15 ÷ 3 = 5.","函数值增加16 − 1 = 15，x增加3，平均变化率为15 ÷ 3 = 5。"]
      ],
      [
        ["중앙값","Median","中位数"],
        ["자료 2, 3, 4, 5, 6에서 6을 56으로 바꾸면 평균과 중앙값은 각각 어떻게 변하나요?","Replace 6 by 56 in the data set 2, 3, 4, 5, 6. How do the mean and median change?","把数据2、3、4、5、6中的6换成56。平均数和中位数分别怎样变化？"],
        ["합이 50만큼 늘어 평균은 10만큼 증가합니다. 크기순으로 가운데 있는 수는 여전히 4입니다.","The sum rises by 50, so the mean increases by 10. The middle value remains 4.","总和增加50，平均数增加10。排在中间的数仍然是4。"]
      ],
      [
        ["조합","Choosing","组合"],
        ["6명 중 서로 다른 두 명을 대표로 뽑는 방법은 몇 가지인가요? 두 사람의 역할은 같습니다.","How many pairs of representatives can be chosen from 6 students if both have the same role?","从6名学生中选出2名职责相同的代表，有多少种选法？"],
        ["순서대로 뽑으면 6 × 5 = 30가지입니다. 한 쌍이 두 번씩 세어졌으므로 30 ÷ 2 = 15가지입니다.","Choosing in order gives 6 × 5 = 30. Each pair was counted twice, so there are 30 ÷ 2 = 15 pairs.","依次选有6 × 5 = 30种。每一对都算了两次，所以共有30 ÷ 2 = 15种。"]
      ]
    ],
    12: [
      [
        ["역함수","Inverse","反函数"],
        ["f(x) = 3x − 4의 역함수를 구하고, 두 함수를 차례로 적용해 확인하세요.","Find the inverse of f(x) = 3x − 4. Verify it by composition.","求f(x) = 3x − 4的反函数，并用复合函数检验。"],
        ["4를 더한 뒤 3으로 나누면 원래 수로 돌아갑니다. g(x) = (x + 4) ÷ 3이면 g(f(x)) = x입니다.","Add 4, then divide by 3. For g(x) = (x + 4) ÷ 3, we have g(f(x)) = (3x − 4 + 4) ÷ 3 = x.","先加4，再除以3。设g(x) = (x + 4) ÷ 3，则g(f(x)) = (3x − 4 + 4) ÷ 3 = x。"]
      ],
      [
        ["확률 모형","Probability","概率模型"],
        ["한 번에 성공할 확률이 0.7입니다. 두 번 독립적으로 시도할 때 한 번 이상 성공할 확률은 얼마인가요?","Each attempt succeeds with probability 0.7. In two independent attempts, what is the probability of at least one success?","每次成功的概率是0.7。独立尝试两次，至少成功一次的概率是多少？"],
        ["두 번 모두 실패할 확률은 0.3² = 0.09입니다. 여사건을 이용하면 구하는 확률은 1 − 0.09 = 0.91입니다.","The probability of two failures is 0.3² = 0.09. Take the complement to get 1 − 0.09 = 0.91.","两次都失败的概率为0.3² = 0.09。利用对立事件，所求概率为1 − 0.09 = 0.91。"]
      ],
      [
        ["미분","Derivative","导数"],
        ["함수 f(x) = x²에서 x = 3일 때의 접선의 기울기를 평균변화율로부터 구하세요.","Use the average rate of change of f(x) = x² to find the slope of its tangent at x = 3.","利用f(x) = x²的平均变化率，求图像在x = 3处的切线斜率。"],
        ["h ≠ 0일 때 3에서 3 + h까지의 평균변화율은 ((3 + h)² − 9) ÷ h = 6 + h입니다. h가 0에 가까워지면 기울기는 6에 가까워집니다.","From 3 to 3 + h, the average rate is ((3 + h)² − 9) ÷ h = 6 + h for h ≠ 0. As h approaches 0, the slope approaches 6.","当h ≠ 0时，从3到3 + h的平均变化率为((3 + h)² − 9) ÷ h = 6 + h。当h趋近于0时，切线斜率为6。"]
      ],
      [
        ["통계","Sampling","抽样"],
        ["학교 전체의 통학 시간을 알아보려고 버스 이용자만 조사했습니다. 어떤 문제가 있고 어떻게 개선할까요?","A survey estimates travel time for the whole school using only bus riders. What bias could result? How would you improve the sample?","只调查乘巴士上学的学生来估计全校学生的通学时间。样本有什么问题？如何改进？"],
        ["걸어서 오거나 다른 교통수단을 이용하는 학생이 빠져 있습니다. 전체 학생 명단에서 무작위로 뽑으면 모두에게 뽑힐 기회가 생깁니다.","Walkers and students using other transport are excluded. Sample randomly from the full school register so every student has a chance of selection.","步行或使用其他交通工具的学生没有被纳入。应从全校学生名单中随机抽样，使每名学生都有机会被选中。"]
      ]
    ]
  };
  const translations = window.GFIELDContentTranslations;
  const labels = [
    ["7학년 수학 한눈에", "Grade 7 maths at a glance", "七年级数学概览"],
    ["성장 지도", "Learning map", "学习地图"],
    ["월별 계획", "Monthly plan", "每月计划"],
    ["학년 비교", "Compare grades", "比较年级"],
    ["모의고사", "Mock exams", "模拟考试"],
    ["개념 지점을 골라 보세요", "Choose a topic", "选择知识点"],
    ["지점을 고르면 확인 질문과 자료를 볼 수 있어요.", "Select a topic to see a question and study materials.", "选择知识点，查看练习和学习资料。"],
    ["식과 상황 표현 · 8문항 →", "Modelling with expressions · 8 questions →", "用代数式表示实际情境 · 8题 →"],
    ["8문항 · 20분. 가능성이 같은 결과와 두 시행의 결과를 살펴봐요.", "8 questions · 20 minutes. Explore equally likely outcomes and the outcomes of two trials.", "8题 · 20分钟。练习等可能的结果和两次试验的结果。"],
    ["각 8문항 · 선택형 20분 제한. 식·상황 표현과 방정식·부등식을 확인해요.", "Each test has 8 multiple-choice questions in 20 minutes. Practise modelling with expressions, equations and inequalities.", "每份试卷有8道选择题，限时20分钟。练习用代数式、方程和不等式表示实际情境。"],
    ["식과 상황 표현 모의고사 풀기 →", "Practice test on modelling with expressions →", "代数式应用模拟考试 →"],
    ["방정식과 부등식 모의고사 풀기 →", "Practice test on equations and inequalities →", "方程与不等式模拟考试 →"],
    ["한 문제로 확인", "Quick check", "随堂练习"],
    ["풀이 보기", "Show solution", "查看解答"],
    ["다음 개념", "Next topic", "下一个知识点"],
    ["이전 개념", "Previous topic", "上一个知识点"]
  ];
  for (const [ko, en, zh] of labels.concat(Object.values(examples).flat(2))) {
    translations[ko] = [en, zh];
  }
  window.GFIELDMapExamples = examples;
})();
