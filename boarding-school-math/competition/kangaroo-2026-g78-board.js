(function (root, factory) {
  "use strict";
  const data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  if (root) root.GFIELDKangaroo2026Grade78 = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Original GFIELD explanations and exercises. Coordinates reference only the
  // English/Greek Thales Foundation Grade 7–8 PDF, rendered at 708 × 1000.
  const toPage = ([x, y]) => [x * 595.32 / 708, y * 841.92 / 1000].map(value => +value.toFixed(2));
  const crop = ([x, y, right, bottom]) => [...toPage([x, y]), ...toPage([right - x, bottom - y])];
  const rect = (x, y, right, bottom) => [[x, y], [right, y], [right, bottom], [x, bottom], [x, y]];
  const line = (x, y, right, bottom) => [[x, y], [right, bottom]];
  const tr = (ko, en, zh) => ({ ko, en, "zh-Hans": zh });
  const practice = (prompt, answer, solution) => ({ prompt, answer, solution });
  const pageEnds = [4, 8, 10, 15, 20, 25, 30];
  const sourceAnswers = "EBBEADEDCCCAEECDBACADCBBDDBDAE";
  const questionFrames = [
    [82,98,680,238], [82,268,674,373], [82,387,666,626], [82,654,681,846],
    [82,97,676,371], [82,401,675,535], [82,545,680,813], [82,839,670,912],
    [82,97,682,418], [82,447,682,813],
    [73,98,680,330], [73,336,680,487], [73,496,680,595], [73,607,680,787], [73,798,681,915],
    [73,97,620,248], [73,257,680,421], [73,430,680,536], [73,543,667,748], [73,766,667,887],
    [73,97,674,277], [73,289,669,456], [73,475,671,585], [73,592,677,728], [73,735,671,875],
    [73,97,677,217], [73,225,620,360], [73,369,680,483], [73,494,687,699], [73,702,680,945]
  ];
  const chars = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };
  function notation(expression) {
    return (expression.match(/\d+\/\d+|\d+(?:\.\d+)?|[A-Za-z]+|[^\s]/gu) || []).map(token => {
      if (/^\d+\/\d+$/u.test(token)) {
        const [a, b] = token.split("/");
        return `<mfrac><mn>${a}</mn><mn>${b}</mn></mfrac>`;
      }
      if (/^\d/u.test(token)) return `<mn>${token}</mn>`;
      if (/^[A-Za-zπ]+$/u.test(token)) return `<mi>${token}</mi>`;
      return `<mo>${chars[token] || token}</mo>`;
    }).join("");
  }
  function step(title, text, frame, paths, math = [], labels = []) {
    return {
      title, text, crop: crop(frame), showOnlyStepMath: true,
      marks: paths.map(points => points.map((point, i) => (i ? "L" : "M") + toPage(point).join(" ")).join(" ")),
      math: math.map(notation),
      labels: labels.map(([x, y, text]) => {
        const [pageX, pageY] = toPage([x, y]);
        return { x: pageX, y: pageY, text };
      })
    };
  }
  function lesson(number, domain, skill, title, hint, steps, similar) {
    return {
      sourceConcepts: [skill], domain, title, hint, ...similar,
      source: { page: pageEnds.findIndex(end => number <= end) + 1, answer: sourceAnswers[number - 1],
        crop: crop(questionFrames[number - 1]), steps }
    };
  }

  return [
    lesson(1, "geometry", "compare-areas-of-circle-parts",
      tr("원 조각의 넓이 비교", "Compare areas made of circular parts", "比较圆形各部分的面积"),
      tr("그림마다 반지름이 같은 반원과 사분원을 찾아 보세요.", "Find the semicircles and quarter-circles of the same radius.", "找出半径相同的半圆和四分之一圆。"), [
      step(tr("반지름을 표시해요", "Mark the common radius", "标出相同的半径"),
        tr("A의 사분원과 C의 반원에서 반지름은 모두 정사각형 한 변의 절반이에요. B의 원도 같은 반지름을 가져요.", "The quarter-circles in A, the semicircles in C and the circle in B all have radius half the side of a square.", "A的四分之一圆、C的半圆和B的圆，半径都是正方形边长的一半。"),
        [126,139,518,223], [line(137,150,170,150), line(240,186,273,186), line(339,187,372,187), line(438,154,472,154)]),
      step(tr("한 원으로 모아요", "Make one whole circle", "拼成一个整圆"),
        tr("A는 사분원 네 개, B는 원 한 개, C는 반원 두 개예요. D는 사분원 두 개와 반원 한 개예요. 네 그림 모두 같은 원 한 개의 넓이예요.", "A has four quarters, B one circle, C two halves and D two quarters plus one half. Each gives the area of one circle.", "A由四个四分之一圆组成，B是一个圆，C有两个半圆，D有两个四分之一圆和一个半圆。四个图的涂色面积相同。"),
        [126,139,518,223], [rect(132,145,208,220),rect(235,150,311,222),rect(335,150,411,222),rect(435,150,510,222)],
        ["4 × 1/4 = 2 × 1/2 = 2 × 1/4 + 1/2 = 1"])
      ], practice(
        tr("반지름이 모두 4인 사분원 세 개와 반원 한 개의 넓이 합이 kπ예요. k를 구하세요.", "Three quarter-circles and one semicircle all have radius 4. Their total area is kπ. Find k.", "三个四分之一圆和一个半圆的半径都是4。它们的面积和是kπ，求k。"), 20,
        tr("원 전체 넓이는 16π예요. 사분원 다섯 개에 해당하므로 5×4π＝20π예요.", "Each quarter is 4π. The total is five quarters, or 20π.", "每个四分之一圆的面积是4π。一共相当于五个四分之一圆，所以面积是20π。"))),

    lesson(2, "number", "least-number-under-digit-constraints",
      tr("조건에 맞는 가장 가까운 해", "Find the next year with restricted digits", "找出下一个符合数字条件的年份"),
      tr("천의 자리부터 고정한 뒤 십의 자리를 차례대로 살펴보세요.", "Keep the leading digits and check the tens in order.", "先尽量保留前面的数字，再按顺序检查十位。"), [
      step(tr("20으로 시작하는 수부터 봐요", "Keep the prefix 20", "先看以20开头的年份"),
        tr("2026보다 큰 해를 찾되 천의 자리 2와 백의 자리 0을 그대로 두면 증가 폭이 작아요. 나머지 두 자리는 4, 6, 8 중 서로 다른 숫자예요.", "Keeping 2 in the thousands and 0 in the hundreds gives the smallest possible increase if a valid year exists there. The remaining digits must be different members of 4, 6 and 8.", "只要20开头有符合条件的年份，保留千位2和百位0，年份增加得最少。后两位只能从4、6、8中选两个不同数字。"),
        [87,269,665,307], [line(151,287,174,287),line(112,304,563,304)], ["2 0 □ □"]),
      step(tr("가장 작은 두 자리를 채워요", "Fill the smallest possible ending", "填入最小的末两位"),
        tr("십의 자리에 올 수 있는 가장 작은 숫자는 4예요. 일의 자리는 남은 6과 8 중 6이에요. 2046에서 2026을 뺍니다.", "The smallest available tens digit is 4. The smallest remaining units digit is 6. Subtract 2026 from 2046.", "十位可以取的最小数字是4，个位从剩下的6、8中选6。用2046减去2026。"),
        [103,350,510,377], [rect(208,354,251,373)], ["2046 − 2026 = 20"])
      ], practice(
        tr("2068보다 크고, 네 자리 숫자가 모두 서로 다른 짝수인 가장 작은 수는 2068보다 얼마나 큰가요?", "How much greater than 2068 is the least larger number with four different even digits?", "比2068大、且四个数位上的数字都是不同偶数的最小整数，比2068大多少？"), 16,
        tr("2068까지 십의 자리 6에서 가능한 수를 다 썼어요. 십의 자리를 8, 일의 자리를 4로 두면 2084이고 차는 16이에요.", "The valid endings with tens digit 6 end at 2068. The next tens digit is 8 and the least available units digit is 4. The difference is 2084−2068＝16.", "十位是6时，2068已是最大的符合条件的数。把十位改成8，个位取最小的可用数字4，得到2084，差为16。"))),

    lesson(3, "geometry", "side-view-of-cube-stacks",
      tr("쌓기나무의 옆모습", "Read the side view of stacked cubes", "观察小正方体堆的侧视图"),
      tr("카를라의 시선을 따라 겹쳐 보이는 열을 묶어 보세요.", "Group stacks that line up from Carla’s viewpoint.", "沿卡拉的视线，把重合的几摞归为同一列。"), [
      step(tr("보는 방향을 정해요", "Mark the line of sight", "标出观察方向"),
        tr("카를라는 오른쪽에서 봐요. 같은 방향으로 앞뒤에 놓인 쌓기나무는 겹쳐 보이므로 각 줄에서 가장 높은 열만 남겨요.", "Carla looks from the right. Stacks that line up along her sightline overlap, so each row contributes its maximum height.", "卡拉从右侧看。沿视线排在同一列的小正方体会重合，因此每列只保留最高一摞的高度。"),
        [506,425,658,518], [[[626,485],[604,485],[612,481]],line(604,485,612,490),line(548,498,581,498),line(543,470,586,470)],
        [], [[554,453,"2"],[574,443,"3"]]),
      step(tr("여섯 열의 높이를 읽어요", "Read the six heights", "读出六列的高度"),
        tr("카를라가 보는 왼쪽부터 1, 1, 1, 2, 1, 3개예요. 높이 2는 넷째 열, 높이 3은 여섯째 열에 있는 B입니다.", "From Carla’s left the heights are 1, 1, 1, 2, 1 and 3. B puts the height 2 in column four and height 3 in column six.", "从卡拉看到的左边数，高度是1、1、1、2、1、3。B的第四列高2，第六列高3。"),
        [284,422,421,500], [[[310,493],[310,475],[360,475],[360,459],[377,459],[377,475],[392,475],[392,443],[410,443],[410,493]]],
        [], [[319,470,"1"],[336,470,"1"],[352,470,"1"],[368,454,"2"],[385,470,"1"],[401,438,"3"]])
      ], practice(
        tr("옆에서 볼 때 첫째 열에는 높이 2와 1인 두 쌓기나무가 겹쳐요. 둘째 열은 1과 3, 셋째 열은 2와 2가 겹쳐요. 옆모습에는 정사각형이 모두 몇 개 보이나요?", "From the side, stacks of heights 2 and 1 line up in column one, 1 and 3 in column two, and 2 and 2 in column three. How many squares are visible in the side view?", "从侧面看，第一列有高度2和1的两摞重合，第二列是1和3，第三列是2和2。侧视图共有多少个小正方形？"), 7,
        tr("각 열의 가장 높은 값만 읽으면 2, 3, 2예요. 합은 7개예요.", "Use the greatest height in each column. The total is 2+3+2＝7.", "各列只取最大高度，共2+3+2＝7个。"))),

    lesson(4, "counting", "multiply-route-options",
      tr("구간별 길의 수 세기", "Count routes in two stages", "分两段计算路线数"),
      tr("B에서 길을 두 구간으로 나눠 보세요.", "Split the return trip into two legs at B.", "在B处把回程分成两段。"), [
      step(tr("한 구간의 선택마다 짝을 지어요", "Pair choices from the two legs", "把两段的选择配对"),
        tr("C에서 B로 가는 길이 5개예요. 그중 어느 길을 골라도 B에서 A로 가는 길 3개 중 하나를 고를 수 있어요.", "There are five roads from C to B. Each choice can be paired with any of the three roads from B to A.", "从C到B有5条路。每选其中一条，都可搭配从B到A的3条路之一。"),
        [98,654,672,696], [line(317,674,461,674),line(485,674,649,674)], ["5 × 3 = 15"]),
      step(tr("오던 길과 같은 한 가지를 빼요", "Remove the single reversed route", "去掉完全相同的一条路线"),
        tr("두 구간을 모두 갈 때와 같은 길로 돌아가는 한 가지를 빼요. 한 구간만 같은 길은 이용할 수 있어요.", "Exactly one combination retraces both legs. A route that retraces just one leg is allowed.", "两段都沿原路返回的组合只有一个。只重复其中一段的路线可以使用。"),
        [101,823,512,847], [rect(462,826,505,843)], ["15 − 1 = 14"])
      ], practice(
        tr("P에서 Q까지 길 4개, Q에서 R까지 길 6개가 있어요. Q를 거치는 경로 두 가지가 통제되면 P에서 R로 가는 경로는 몇 가지인가요?", "There are four roads from P to Q and six from Q to R. Exactly two whole routes via Q are closed. How many remain?", "从P到Q有4条路，从Q到R有6条路。经过Q的完整路线中有恰好两条停用，还剩几条？"), 22,
        tr("두 구간의 길을 짝지은 24가지 중 두 가지를 빼면 22가지예요.", "The paired choices give 24 routes. Removing two leaves 22.", "两段路线配对有24种，去掉两种还剩22种。"))),

    lesson(5, "geometry", "mirror-image-digital-time",
      tr("거울에 비친 디지털 시각", "Read a digital clock in a mirror", "读出镜中的电子时钟"),
      tr("숫자의 모양과 숫자가 놓인 순서를 함께 바꿔 보세요.", "Reflect both the shapes of the digits and their order.", "同时翻转数字的形状和排列顺序。"), [
      step(tr("거울에서 읽을 수 있는 숫자를 골라요", "Find digits that stay readable", "找出镜中仍可读的数字"),
        tr("0과 8은 그대로예요. 2와 5는 서로 바뀌어요. 다른 숫자가 들어간 B와 D는 시각으로 읽을 수 없어요.", "0 and 8 reflect to themselves. 2 and 5 swap. B and D contain a digit that cannot be read as a reflected clock digit.", "0和8的镜像保持不变，2和5互换。B和D含有镜中无法读成时钟数字的图形。"),
        [508,133,677,177], [rect(529,141,550,172),rect(580,141,603,172),rect(626,141,639,172),rect(656,141,673,172)],
        ["0 ↔ 0", "8 ↔ 8", "2 ↔ 5"]),
      step(tr("반대쪽부터 읽고 유효한 시각을 찾아요", "Reverse the order and check the times", "倒序读取并检查有效时间"),
        tr("오른쪽 숫자부터 뒤집어 읽으면 A는 20:50이에요. C는 02:80, E는 50:05가 되어 시각 범위를 벗어나요.", "Reading from the other end and reflecting each digit gives 20:50 for A. C gives 02:80 and E gives 50:05, which are outside the time ranges.", "从右往左读取镜像数字，A得到20:50。C得到02:80，E得到50:05，都超出正确的时间范围。"),
        [112,256,597,366], [rect(138,261,235,309),line(410,355,428,355),line(584,312,594,312)], ["02:05 → 20:50"])
      ], practice(
        tr("같은 디지털 시계가 05:05를 가리켜요. 거울에서 읽히는 시각의 시는 몇 시인가요?", "The same kind of clock displays 05:05. What hour appears in the mirror?", "同样的电子时钟显示05:05。镜中显示的是几点几分？只填写小时数。"), 20,
        tr("오른쪽부터 읽어 5를 2로 바꾸면 20:20이에요.", "Reverse the order and swap each 5 to 2. The display reads 20:20.", "倒序读数，把两个5变成2，得到20:20。"))),

    lesson(6, "number", "least-positive-fraction-by-digit-pairs",
      tr("분자와 분모를 짝지어 최솟값 찾기", "Minimise a fraction by pairing digits", "配对数字求最小正分数"),
      tr("분자는 양수예요. 양수가 되려면 분모의 부호는 어떠해야 하나요?", "The numerator is positive. What sign must the denominator have?", "分子是正数。要让分数是正数，分母应是什么符号？"), [
      step(tr("가능한 분자를 나눠요", "List the possible numerators", "列出可能的分子"),
        tr("두 수의 합은 2, 4, 6, 8 중 하나예요. 각 합에 남은 두 수를 큰 수에서 작은 수 순서로 빼요. 합이 6일 때 남은 두 수는 2와 2여서 분모가 0이에요.", "A sum of two numbers is 2, 4, 6 or 8. In each case subtract the smaller remaining digit from the larger. A sum of 6 leaves two 2s, which give a zero denominator.", "两个数的和可能是2、4、6或8。每种情况都用剩下的较大数减较小数。和为6时剩下两个2，分母为0。"),
        [590,405,682,483], [line(602,440,670,440),rect(603,445,674,474)], ["6 − 2 = 4", "6 − 0 = 6", "2 − 0 = 2"]),
      step(tr("분수의 크기를 비교해요", "Compare the remaining fractions", "比较剩下的分数"),
        tr("분자가 2, 4, 8이면 분모는 각각 4, 6, 2예요. 가장 작은 양수는 2/4, 즉 1/2이에요.", "Numerators 2, 4 and 8 leave denominators 4, 6 and 2. The least positive fraction is 2/4, or 1/2.", "分子为2、4、8时，分母分别是4、6、2。最小的正分数是2/4，也就是1/2。"),
        [102,506,505,539], [rect(379,508,417,535)], ["2/4 = 1/2 < 4/6 < 8/2"])
      ], practice(
        tr("0, 2, 2, 8을 한 번씩 써서 (두 수의 합)을 (남은 두 수의 차)로 나눠요. 만들 수 있는 가장 작은 양의 분수를 기약분수로 나타냈을 때 분모는 얼마인가요?", "Use 0, 2, 2 and 8 once each. Divide the sum of two numbers by the difference of the other two. What is the denominator of the least positive result in simplest form?", "把0、2、2、8各用一次，用两个数的和除以另两个数的差。最小的正分数化为最简分数后，分母是多少？"), 3,
        tr("가능한 양수는 2/6, 4/8, 10/2예요. 최솟값은 1/3이라 분모는 3이에요.", "The positive fractions are 2/6, 4/8 and 10/2. The least reduces to 1/3.", "与条件相符的正分数是2/6、4/8和10/2。最小的化简为1/3，分母是3。"))),

    lesson(7, "geometry", "count-connected-land-parts",
      tr("퍼즐을 끼워 이어지는 땅 찾기", "Count islands after fitting the tile", "拼上拼片后数岛屿"),
      tr("틀에는 밝은 땅이 네 곳 있어요. 조각의 밝은 부분이 어떤 땅과 만나나요?", "There are four land masses around the hole. Which ones touch the pale parts of the tile?", "缺口周围有四块浅色陆地。拼片的浅色部分分别与哪块陆地相接？"), [
      step(tr("틀의 네 땅을 표시해요", "Mark the four land masses", "标出四块陆地"),
        tr("빈칸 위·왼쪽·오른쪽·아래에 밝은 땅이 하나씩 있어요. 한 조각의 같은 땅이 경계에서 두 곳에 닿으면 두 땅이 이어져요.", "Mark one land mass above, on each side and below the gap. One continuous pale patch on the tile can join two land masses across the seam.", "缺口上方、左侧、右侧和下方各有一块浅色陆地。拼片上同一块陆地如果在接缝处碰到两块陆地，就会把它们连起来。"),
        [568,551,679,659], [line(610,572,636,568),line(590,603,598,617),line(655,614,664,617),line(612,642,638,642)],
        [], [[626,566,"1"],[582,606,"2"],[670,616,"3"],[625,650,"4"]]),
      step(tr("조각마다 합쳐지는 땅을 세어요", "Count which parts join", "检查各拼片连起了哪些陆地"),
        tr("A는 위·왼쪽·오른쪽이 이어져요. B는 왼쪽·오른쪽·아래가 이어져요. C와 D는 위·오른쪽, 왼쪽·아래가 각각 이어져요. 네 경우 모두 섬이 두 개예요.", "A joins top, left and right. B joins left, right and bottom. C and D both join top to right and left to bottom. That leaves two islands in each case.", "A连起上、左、右三块。B连起左、右、下三块。C和D都把上与右、左与下分别连起来。这四种都得到两座岛。"),
        [111,655,355,806], [line(147,725,209,725),line(282,725,344,725),line(146,800,211,800),line(280,800,347,800)],
        [], [[224,723,"2"],[350,723,"2"],[224,798,"2"],[351,798,"2"]]),
      step(tr("E에서는 섬 세 개가 남아요", "Tile E leaves three islands", "E留下三座岛"),
        tr("E의 위쪽 밝은 부분은 위와 왼쪽의 땅을 이어요. 오른쪽과 아래쪽은 서로 이어지지 않고 각각 남아요.", "E’s upper pale patch joins the top and left lands. The right and bottom lands remain separate.", "E上方的浅色部分把上方与左侧连起来。右侧和下方仍各自独立。"),
        [385,722,492,811], [[[415,766],[427,755],[443,755],[455,748]],line(476,771,480,785),line(434,795,457,795)],
        [], [[447,742,"1"],[486,771,"2"],[446,806,"3"]])
      ], practice(
        tr("처음에는 섬 A, B, C, D, E가 따로 있어요. 모래톱이 A와 B, B와 D, C와 E를 각각 이어요. 이어진 땅을 한 섬으로 세면 몇 개 남나요?", "Five islands A, B, C, D and E are initially separate. Sandbanks join A to B, B to D and C to E. How many connected islands remain?", "岛A、B、C、D、E原本彼此分开。沙洲分别连接A与B、B与D、C与E。相连的陆地算一座岛，还剩几座？"), 2,
        tr("A·B·D가 한 섬, C·E가 한 섬을 이뤄요.", "A, B and D form one island. C and E form the other.", "A、B、D组成一座岛，C、E组成另一座。"))),

    lesson(8, "number", "consecutive-positive-sums",
      tr("연속하는 자연수의 합", "Test sums of consecutive positive integers", "判断连续正整数的和"),
      tr("두 수의 합, 세 수의 합, 네 수 이상인 경우로 나눠 보세요.", "Check lengths two, three, and at least four.", "按加数为两个、三个、至少四个来检查。"), [
      step(tr("두 수와 세 수의 합을 살펴요", "Check sums of two and three terms", "检查两个或三个加数"),
        tr("연속하는 두 수의 합은 홀수이고, 연속하는 세 수의 합은 가운데 수의 세 배예요. 8은 짝수이고 3의 배수가 아니에요.", "Two consecutive numbers add to an odd number. Three add to three times their middle number. Eight is even and is not a multiple of 3.", "两个连续整数的和是奇数。三个连续整数的和是中间数的三倍。8是偶数，也不是3的倍数。"),
        [102,842,671,866], [line(323,860,601,860)], ["n + (n + 1) = 2n + 1", "(n − 1) + n + (n + 1) = 3n"]),
      step(tr("네 수부터는 8을 넘어요", "Four or more already exceed eight", "四个以上的和已超过8"),
        tr("가장 작은 자연수 네 개를 더해도 10이에요. 5, 6, 7, 9는 각각 2+3, 1+2+3, 3+4, 2+3+4로 만들 수 있어요.", "The four least positive integers already add to 10. The other choices are 2+3, 1+2+3, 3+4 and 2+3+4.", "最小的四个正整数之和已经是10。其余选项可分别写成2+3、1+2+3、3+4、2+3+4。"),
        [102,886,510,916], [rect(379,889,416,912)], ["1 + 2 + 3 + 4 = 10 > 8"])
      ], practice(
        tr("12, 13, 15, 16, 17 중 두 개 이상 연속하는 자연수의 합으로 나타낼 수 없는 수를 쓰세요.", "Which of 12, 13, 15, 16 and 17 cannot be written as a sum of at least two consecutive positive integers?", "12、13、15、16、17中，哪个不能写成至少两个连续正整数的和？"), 16,
        tr("16은 두 수의 합인 홀수도, 세 수의 합인 3의 배수도 아니에요. 네 수의 합은 10, 14, 18, …, 다섯 수의 합은 15, 20, …이고 여섯 수의 합은 최소 21이에요. 12와 15는 세 수, 13과 17은 두 수로 나타낼 수 있어요.", "Two terms give an odd sum and three give a multiple of 3. Four terms give 10, 14, 18, …, five give 15, 20, …, and six or more give at least 21. The other even choice is 3+4+5. The odd choices are sums of two consecutive terms.", "两个加数的和为奇数，三个加数是3的倍数。四项的和依次为10、14、18……，五项依次为15、20……，六项以上至少21。12＝3+4+5，其余的奇数都可写成两个连续整数的和。"))),

    lesson(9, "geometry", "match-folds-and-cut-edges",
      tr("잘라 접어 세우는 도형", "Match a cut-and-fold template", "匹配剪折图样"),
      tr("가장 큰 면의 두 열을 세고, 작은 면은 접는 선부터 자르는 선까지 재어 보세요.", "Count the two columns of the largest face. For a small flap, measure from the fold to the cut.", "数出最大竖面两列的高度。小片的尺寸则从折线量到剪线。"), [
      step(tr("큰 면과 작은 면을 세어요", "Read the sizes of the standing faces", "数竖直面所占的方格"),
        tr("큰 면은 높이 3과 2인 두 열이 이어져 있어요. 나머지는 높이 2인 한 열과 한 칸짜리 면 세 장이에요. 큰 면의 계단 모양을 만드는 도안은 A, C, E예요.", "The largest face has adjoining columns of heights 3 and 2. The other upright faces are one column of height 2 and three single squares. A, C and E have the required stepped flap.", "最大竖面由高3格和高2格的两列组成。其余是一个高2格的面和三个单格面。A、C、E能折起所需的阶梯形大面。"),
        [551,107,673,195], [[[577,165],[577,122],[589,116],[589,132],[602,125],[602,153]],line(635,130,635,159),line(613,146,623,142),line(601,174,612,168),line(625,169,635,175)],
        [], [[572,142,"3"],[604,133,"2"]]),
      step(tr("오른쪽 접는 선에서 한 칸을 확인해요", "Measure the right flap from its fold", "从右侧折线量出一格"),
        tr("C의 오른쪽 접는 선과 아래쪽 자르는 선 사이는 한 칸이에요. A와 E의 같은 곳은 두 칸이에요. C의 아래 접는 선 오른쪽도 한 칸이고, 나머지 접는 선은 두 칸과 한 칸짜리 면을 만들어요.", "In C the right fold is one square from the lower cut. In A and E that gap is two squares. In C there is also one square to the right of the bottom fold, with the remaining folds making faces of two squares and one square.", "C右侧折线到下方剪线只有一格，A和E都有两格。C底部折线右边也只有一格，其余折线分别形成一个两格面和一个单格面。"),
        [449,243,558,329], [line(493,278,493,307),line(508,264,508,278),line(523,263,537,263),rect(536,293,552,307),rect(536,308,552,322)],
        [], [[546,304,"1"],[546,320,"1"]])
      ], practice(
        tr("종이를 접어 세운 벽이 세 개예요. 첫 벽의 높이는 왼쪽부터 3칸, 2칸이고, 둘째와 셋째 벽은 각각 한 칸이에요. 세 벽에 있는 단위 정사각형은 모두 몇 개인가요?", "A paper model has three upright faces. The first consists of columns of heights 3 and 2, and the other two each have one square. How many squares stand upright?", "一个纸模型有三个竖面。第一个竖面有高3格和高2格的两列，其余两个面各有一格。共有多少个竖直的单位正方形？"), 7,
        tr("계단 모양의 벽은 3+2＝5칸이에요. 한 칸짜리 두 장을 더하면 7칸이에요.", "The stepped face uses 3+2＝5 squares. Adding the two single squares gives 7.", "阶梯形竖面占3+2＝5格，再加两个单格面，共7格。"))),

    lesson(10, "counting", "eliminate-seat-placements",
      tr("자리 조건으로 순서 정하기", "Place the adjacent pair first", "先安排必须相邻的一对"),
      tr("안드레아스와 바시아를 한 쌍으로 놓을 수 있는 자리부터 찾으세요.", "Find the possible starting seats for the Andreas–Vasia pair.", "先找安德烈亚斯和瓦西亚这对相邻者可以坐的位置。"), [
      step(tr("붙어 앉는 두 자리를 찾아요", "Locate the adjacent seats", "找出相邻的两个座位"),
        tr("안드레아스는 1번이 아니고 바시아가 바로 오른쪽에 있어요. 두 사람은 2·3번 또는 3·4번에 앉아요.", "Andreas cannot sit first, and Vasia sits immediately to his right. Their only possible pairs of seats are 2–3 and 3–4.", "安德烈亚斯不能坐1号，瓦西亚紧挨着坐在他右边。因此这两人只可能坐2、3号或3、4号。"),
        [104,478,484,552], [line(145,497,320,497),line(145,515,396,515)], ["(2, 3)", "(3, 4)"]),
      step(tr("양 끝에 앉을 수 없는 사람을 놓아요", "Place the person who cannot sit at an end", "安排不能坐在两端的人"),
        tr("2·3번을 두 사람이 차지하면 디미트리스가 양 끝에만 앉을 수 있어요. 따라서 두 사람은 3·4번이에요. 디미트리스는 2번, 카를라는 1번이 됩니다.", "If the pair takes seats 2–3, only the ends remain for Dimitris. So the pair takes 3–4, leaving 2 for Dimitris and 1 for Carla.", "如果这两人占2、3号，迪米特里斯就只能坐在两端，不合条件。所以这两人坐3、4号，迪米特里斯坐2号，卡拉坐1号。"),
        [103,756,497,783], [line(113,775,489,775)], ["1 · 2 · 3 · 4"])
      ], practice(
        tr("1번부터 4번까지 네 자리에 A, B, C, D가 한 명씩 앉아요. A는 B 바로 오른쪽이에요. C는 양 끝에 앉지 않고, D는 4번에 앉아요. A는 몇 번에 앉나요?", "A, B, C and D sit in seats 1 to 4. A sits immediately to the right of B, C is not at an end, and D sits in 4. Which seat is A’s?", "A、B、C、D各坐在1至4号座位之一。A紧挨着坐在B右边，C不坐两端，D坐4号。A坐几号？"), 2,
        tr("B와 A가 2·3번이면 C가 1번에 가야 해요. 그래서 순서는 B, A, C, D예요.", "Seats 2–3 for B and A would force C to sit in 1. The order is B, A, C, D.", "若B和A坐2、3号，C只能坐1号，不合条件。所以顺序是B、A、C、D。"))),

    lesson(11, "counting", "minimum-right-turns",
      tr("우회전 횟수의 최솟값", "Minimise right turns on a street map", "求路线上的最少右转次数"),
      tr("A에서 처음 향하는 방향과 B에 도착할 때의 방향을 표시해 보세요.", "Mark the direction on leaving A and on reaching B.", "标出离开A和到达B时的行进方向。"), [
      step(tr("출발과 도착 방향을 비교해요", "Compare the start and finish headings", "比较出发和到达方向"),
        tr("A에서 위로 출발해 B에는 아래로 들어와요. 가능한 우회전 횟수는 2, 6, 10, …번이에요. 두 번이면 위·오른쪽·아래로만 가므로 A보다 왼쪽에 있는 B에 닿을 수 없어요.", "The first heading is north and the last is south. The right-turn counts can only be 2, 6, 10, …. With two turns the headings would be north, east and south, so B cannot be reached to the west of A.", "从A向上出发，从上往下到达B。右转次数只能是2、6、10……次。若只转两次，只能向上、向右、向下走，无法到达A左边的B。"),
        [538,126,677,263], [line(641,248,641,218),[[637,222],[641,217],[645,222]],line(575,218,575,248),[[571,244],[575,249],[579,244]]],
        ["2, 6, 10, …"]),
      step(tr("여섯 번 도는 길을 따라가요", "Trace a route with six right turns", "沿右转六次的路线走"),
        tr("위로 가다가 오른쪽 바깥길로 나와요. 아래쪽 길을 따라 왼쪽 끝으로 간 다음, 위·오른쪽·아래 순서로 돌아 B에 들어가면 우회전 여섯 번이에요.", "Go north, then east to the outer road. Turn south, travel west along the bottom road, then turn north, east and south into B. This route uses six right turns.", "先向上，再向右到外侧道路。接着向下，沿底部向左走到最左边，再依次向上、向右、向下进入B，共右转六次。"),
        [538,126,677,263], [[[641,246],[641,163],[668,163],[668,230],[548,230],[548,192],[574,192],[574,246]]],
        [], [[635,158,"1"],[666,158,"2"],[665,224,"3"],[550,226,"4"],[550,187,"5"],[570,187,"6"]])
      ], practice(
        tr("장애물 없는 바둑판 모양 길에서 북쪽으로 출발해 남쪽을 향한 채 도착해요. 도착점이 출발점보다 서쪽이라면, 우회전만 할 때 최소 몇 번 돌아야 하나요?", "On an open grid, you start heading north and finish heading south at a point west of the start. What is the least number of right turns?", "在无障碍的方格路上，出发时朝北，到达时朝南，终点在起点西边。只准右转时最少要转几次？"), 6,
        tr("두 번은 북·동·남이라 서쪽으로 갈 수 없어요. 여섯 번이면 북·동·남·서·북·동·남 순서로 가고, 서쪽 구간을 길게 잡을 수 있어요.", "Two turns cannot produce a westward leg. With six turns, go north, east, south, west, north, east, south. Make the westward leg long enough.", "转两次只能向北、东、南。转六次可以走北、东、南、西、北、东、南，让向西的一段足够长即可。"))),

    lesson(12, "geometry", "reconstruct-a-cyclic-order",
      tr("컵 둘레의 숫자 배열", "Reconstruct the order around a mug", "还原杯身数字的环形排列"),
      tr("사진에 겹쳐 나오는 숫자 묶음을 짝지어 보세요.", "Match repeated columns of digits across the pictures.", "把几张图中重复出现的数字列对起来。"), [
      step(tr("서로 이어지는 숫자 열을 모아요", "Join the matching digit columns", "接上有重叠的数字列"),
        tr("B에서 (7,8)·4·(2,6), D에서 4·(2,6)·5가 이어져요. C와 E를 더하면 5·(9,1)·3·(7,8)까지 이어져 한 바퀴를 이뤄요.", "B shows (7,8), 4, (2,6) and D continues to 5. C and E complete the circle from 5 through (9,1), 3 and back to (7,8).", "B显示（7，8）、4、（2，6），D接到5。再利用C和E，从5经过（9，1）、3，接回（7，8），组成一圈。"),
        [207,405,535,486], [line(219,476,262,476),line(305,476,350,476),line(394,476,437,476),line(479,476,526,476)]),
      step(tr("5 바로 옆의 열을 확인해요", "Check the columns next to 5", "检查5左右相邻的数字列"),
        tr("같은 컵에서 5의 왼쪽은 (2,6), 오른쪽은 (9,1)이에요. A에서 5 바로 오른쪽이 (7,8)이므로 다른 컵이에요.", "In the reconstructed mug, (2,6) is directly left of 5 and (9,1) directly right. Picture A puts (7,8) directly right of 5.", "还原后，5的左边紧挨（2，6），右边紧挨（9，1）。A中5右边紧挨的是（7，8），所以A是另一个杯子。"),
        [102,405,191,485], [rect(128,427,164,477)])
      ], practice(
        tr("회전하는 다섯 칸의 띠에서 사진마다 연속한 세 칸이 보여요. 첫 사진은 2, 4, 1이고 둘째는 4, 1, 5, 셋째는 5, 3, 2예요. 3 바로 앞에는 어떤 수가 있나요?", "Three successive positions of a five-position ring are visible in each photo. The rows are (2, 4, 1), (4, 1, 5) and (5, 3, 2). Which number immediately precedes 3?", "一个五格圆环的照片分别拍到连续三格：2、4、1；4、1、5；5、3、2。按图中的顺序，紧排在3前面的是几？"), 5,
        tr("겹치는 수를 맞추면 2·4·1·5·3 순서로 한 바퀴 돌아요. 3 바로 앞은 5예요.", "Matching the shared numbers gives the cycle 2, 4, 1, 5, 3. The preceding number is 5.", "对齐重复的数字，可得到循环顺序2、4、1、5、3。3的前面是5。"))),

    lesson(13, "algebra", "equate-two-expressions-for-a-difference",
      tr("같은 차를 두 식으로 나타내기", "Express the same difference two ways", "用两个式子表示同一个差"),
      tr("두 문장을 모두 리아와 마리아의 차에 대한 식으로 바꿔 보세요.", "Rewrite both clues in terms of the difference between Ria’s and Maria’s amounts.", "把两个条件都写成里娅与玛丽亚的钱数之差。"), [
      step(tr("한 사람의 금액 차를 찾아요", "Write down both expressions for the difference", "写出金额差的两个表达式"),
        tr("엠마의 금액을 e라고 하면 첫 조건은 리아가 마리아보다 13−e만큼 더 가졌다는 뜻이에요. 둘째 조건에서는 그 차가 e+5예요.", "Let e be Emma’s amount. The first clue gives Ria minus Maria as 13−e. The second gives the same difference as e+5.", "设艾玛的钱数为e。第一个条件给出里娅减玛丽亚等于13−e，第二个条件给出同一个差等于e+5。"),
        [100,497,672,533], [line(180,515,561,515),line(125,531,317,531)], ["R − M = 13 − e", "R − M = e + 5"]),
      step(tr("두 식의 값이 같도록 놓아요", "Set the two expressions equal", "令两个表达式相等"),
        tr("같은 차이므로 13−e＝e+5예요. 양변에 e를 더하고 5를 빼면 2e＝8이에요.", "Set 13−e＝e+5. Adding e and subtracting 5 on both sides gives 2e＝8.", "两个式子表示同一个差，所以13−e＝e+5。两边都加e再减5，得2e＝8。"),
        [98,575,515,598], [rect(465,577,508,593)], ["13 − e = e + 5", "2e = 8", "e = 4"])
      ], practice(
        tr("민아는 준과 하람이 가진 돈의 합보다 20이 적어요. 준은 민아와 하람이 가진 돈의 합보다 6이 많아요. 하람이 가진 돈은 얼마인가요?", "Mina has 20 less than Jun and Haram together. Jun has 6 more than Mina and Haram together. How much does Haram have?", "美娜的钱比俊和哈兰的钱加起来少20。俊的钱比美娜和哈兰的钱加起来多6。哈兰有多少钱？"), 7,
        tr("준과 민아의 차는 20−h이면서 h+6이에요. 같다고 놓으면 2h＝14예요.", "Jun’s amount exceeds Mina’s by both 20−h and h+6. Equating them gives 2h＝14.", "俊减美娜既等于20−h，又等于h+6。令两式相等，得2h＝14。"))),

    lesson(14, "number", "weighted-percentage-by-volume",
      tr("부피가 다른 세 덩어리의 백분율", "Combine percentages of different volumes", "按体积合并不同的百分比"),
      tr("정육면체 작은 조각을 단위로 삼아 덩어리마다 부피를 구하세요.", "Use a small cube as one unit and find each block’s volume.", "以一个小正方体为一单位，先求出每一块的体积。"), [
      step(tr("세 덩어리의 부피를 구해요", "Find the three starting volumes", "求三块原来的体积"),
        tr("각 덩어리의 한 모서리에 작은 정육면체가 1개, 2개, 3개씩 놓였어요. 부피는 각각 1, 8, 27이고 전체는 36이에요.", "The blocks have side lengths 1, 2 and 3 small cubes. Their volumes are 1, 8 and 27, making 36 in all.", "三块的棱长分别是1、2、3个小正方体的棱长。体积是1、8、27，总共36。"),
        [523,608,650,669], [line(532,662,549,662),line(553,662,585,662),line(593,662,639,662)],
        ["1 + 8 + 27 = 36"], [[540,643,"1"],[566,625,"8"],[617,614,"27"]]),
      step(tr("먹은 부피를 전체와 비교해요", "Compare the eaten volume with the total", "用吃掉的体积除以总体积"),
        tr("부피 1과 8인 덩어리에서는 40%씩, 27인 덩어리에서는 20%를 먹었어요. 먹은 부피의 합은 9이므로 전체의 25%예요.", "The mouse eats 40% of 1 and of 8, and 20% of 27. The eaten volume is 9, which is 25% of the total.", "体积为1和8的两块各吃掉40%，体积为27的一块吃掉20%。共吃掉9，占总体积的25%。"),
        [523,672,672,725], [line(532,721,549,721),line(553,721,585,721),line(593,721,639,721)],
        ["0.4 × (1 + 8) + 0.2 × 27 = 9", "9/36 = 25%"])
      ], practice(
        tr("작은 정육면체로 한 모서리가 2칸인 덩어리와 4칸인 덩어리를 만들었어요. 작은 덩어리의 절반과 큰 덩어리의 1/8을 덜어 냈어요. 덜어 낸 부피는 단위 정육면체 몇 개와 같나요?", "Two blocks of unit cubes have sides of length 2 and 4. Remove half the smaller block and 1/8 of the larger. How many unit cubes have been removed?", "两个由单位正方体拼成的方块，棱长分别为2和4。取走小块的一半和大块的1/8，一共取走多少个单位正方体？"), 12,
        tr("부피는 각각 8과 64예요. 8의 절반과 64의 1/8은 각각 4와 8이므로 합은 12예요.", "The volumes are 8 and 64. Half of 8 is 4, and 1/8 of 64 is 8, giving 12.", "体积分别是8和64。8的一半是4，64的1/8是8，共12。"))),

    lesson(15, "data", "mean-includes-the-unknown",
      tr("모르는 값을 포함한 평균", "Write a mean that includes an unknown", "表示含有未知数的平均数"),
      tr("평균을 낼 때 어른 요정이 먹은 양도 합에 넣으세요.", "Include the senior elf’s cherries in the total before dividing.", "求平均前，把年长精灵吃的樱桃也加进总数。"), [
      step(tr("여섯 명의 평균을 식으로 써요", "Write the mean for all six", "写出六人的平均数"),
        tr("어린 요정 다섯 명이 먹은 양은 30개예요. 어른 요정이 먹은 양을 x개라 하면, 여섯 명이 먹은 양의 합은 30+x개예요.", "The five younger elves eat 30 cherries in total. If the senior eats x, the total for all six is 30+x.", "五个年幼精灵共吃30颗。设年长精灵吃x颗，六人的总数就是30+x。"),
        [98,802,668,852], [line(103,819,392,819),line(354,836,584,836)], ["5 × 6 = 30", "(30 + x) ÷ 6"]),
      step(tr("평균보다 5개 많다는 조건을 써요", "Use the difference of five", "用比平均多5颗的条件"),
        tr("평균은 x−5개예요. 평균에 6을 곱한 값이 30+x이므로 6x−30＝30+x, 따라서 x＝12예요.", "The mean is x−5. The total is therefore both 6(x−5) and 30+x. Solving gives x＝12.", "平均数是x−5。总数既等于6(x−5)，也等于30+x，解得x＝12。"),
        [98,895,513,920], [rect(294,899,339,916)], ["6(x − 5) = 30 + x", "5x = 60", "x = 12"])
      ], practice(
        tr("세 학생이 각각 구슬 5개를 가지고 있어요. 네 번째 학생은 네 명의 평균보다 3개 더 가지고 있어요. 네 번째 학생의 구슬은 몇 개인가요?", "Three students have five marbles each. A fourth student has three more than the mean for all four. How many does the fourth have?", "三名学生各有5颗弹珠。第四名学生比四人的平均数多3颗。这名学生有多少颗？"), 9,
        tr("네 번째의 수를 x라 하면 4(x−3)＝15+x예요. 3x＝27이므로 9개예요.", "With x for the fourth student, 4(x−3)＝15+x, so 3x＝27 and x＝9.", "设第四名有x颗。4(x−3)＝15+x，所以3x＝27、x＝9。"))),

    lesson(16, "geometry", "opposite-angles-in-four-triangles",
      tr("맞꼭지각과 네 삼각형의 각의 합", "Use vertical angles in four triangles", "利用对顶角求四个三角形中的角"),
      tr("가운데 사각형의 꼭짓점마다 바깥 삼각형과 마주 보는 각을 찾아요.", "At each vertex of the middle quadrilateral, look for the vertically opposite angle in the outside triangle.", "在中间四边形的每个顶点，找出外侧三角形内与它相对的角。"), [
      step(tr("가운데 사각형을 그려요", "Trace the middle quadrilateral", "描出中间的四边形"),
        tr("바깥쪽 삼각형 네 개에서 각각 색칠하지 않은 각 하나는 가운데 사각형의 내각과 맞꼭지각이에요. 네 각을 더하면 사각형의 내각의 합인 360°예요.", "The one unshaded angle in each outer triangle is vertically opposite an interior angle of the middle quadrilateral. Those four unshaded angles add to 360°.", "每个外侧三角形唯一没涂色的角，与中间四边形的一个内角互为对顶角。这四个没涂色的角之和等于360°。"),
        [103,132,398,222], [[[203,161],[288,156],[327,172],[259,186],[203,161]]], ["360°"]),
      step(tr("네 삼각형에서 색칠하지 않은 각을 빼요", "Subtract the unshaded angles", "减去没有涂色的角"),
        tr("삼각형 네 개의 내각을 모두 더하면 720°예요. 그중 색칠하지 않은 네 각의 합 360°를 빼면 색칠한 각의 합이 남아요.", "The interior angles of the four triangles total 720°. Subtract the 360° of unshaded angles to leave the shaded sum.", "四个三角形的内角一共是720°。减去未涂色的360°，就得到涂色角之和。"),
        [103,132,398,222], [line(122,163,144,160),line(162,151,180,153),line(248,137,275,144),line(311,149,340,151),line(345,170,360,172),line(375,188,387,196),line(202,199,233,199),line(280,204,307,209)],
        ["4 × 180° − 360° = 360°"])
      ], practice(
        tr("오각형의 다섯 꼭짓점에서 각을 이루는 두 변을 연장해 바깥에 삼각형을 하나씩 만들어요. 오각형 내각의 맞꼭지각을 빼고 남은 삼각형 각은 모두 몇 도인가요?", "Extend the two sides past each vertex of a pentagon to form an outside triangle. Remove the angle vertically opposite the pentagon angle in each case. What is the sum in degrees of the remaining triangle angles?", "延长五边形每个顶点相交的两条边，在外侧各构成一个三角形。去掉每个三角形中与五边形内角互为对顶角的那个角，其余角一共是多少度？"), 360,
        tr("삼각형 다섯 개의 각은 900°예요. 오각형 내각의 합인 540°를 빼면 360°예요.", "Five triangles contribute 900°. The pentagon contributes 540°, so the difference is 360°.", "五个三角形的内角和为900°。减去五边形内角和540°，得360°。"))),

    lesson(17, "counting", "partition-overlapping-groups",
      tr("겹친 인원을 한 번만 세기", "Count the overlap only once", "重叠人数只算一次"),
      tr("프랑스어만 좋아하는 학생 수와 둘 다 좋아하는 학생 수를 같은 수로 놓으세요.", "Use the same variable for French-only and for pupils who like both.", "用同一个字母表示只喜欢法语和两门都喜欢的人数。"), [
      step(tr("두 집단을 세 부분으로 나눠요", "Split the groups into three disjoint parts", "把两组分成三个互不重叠的部分"),
        tr("두 과목을 모두 좋아하는 사람이 x명이면 프랑스어만 좋아하는 사람도 x명이에요. 프랑스어를 좋아하는 전체는 2x명이고, 수학을 좋아하는 전체는 4x명이에요.", "If x pupils like both, another x like only French. The French group totals 2x and the Maths group totals 4x.", "如果两门都喜欢的有x人，只喜欢法语的也有x人。喜欢法语的共有2x人，喜欢数学的共有4x人。"),
        [100,258,674,311], [line(103,292,552,292),line(103,309,469,309)], ["F = 2x", "M = 4x"]),
      step(tr("전체 인원을 5의 배수로 나타내요", "Use the multiple of five", "利用总人数是5的倍数"),
        tr("수학을 좋아하는 4x명에는 두 과목을 모두 좋아하는 학생도 들어 있어요. 여기에 프랑스어만 좋아하는 x명을 더하면 5x명이에요. 23과 29 사이의 5의 배수는 25뿐이에요.", "The 4x Maths pupils already include those who like both. Add the French-only x for a total of 5x. The only multiple of 5 strictly between 23 and 29 is 25.", "4x名喜欢数学的学生已包括两门都喜欢的学生。再加上只喜欢法语的x人，共5x人。23与29之间只有25是5的倍数。"),
        [101,399,517,425], [rect(206,402,249,421)], ["4x + x = 5x", "23 < 25 < 29"])
      ], practice(
        tr("30명보다 많고 36명보다 적은 반에서 모두 수영이나 달리기 중 하나 이상을 좋아해요. 수영을 좋아하는 인원은 달리기를 좋아하는 인원의 세 배이고, 둘 다 좋아하는 수는 달리기만 좋아하는 수와 같아요. 반은 몇 명인가요?", "A class has more than 30 and fewer than 36 pupils. Everyone likes swimming or running. Three times as many like swimming as running. As many like both as like only running. How many pupils are there?", "一个班多于30人、少于36人，每人至少喜欢游泳和跑步中的一项。喜欢游泳的人数是喜欢跑步的三倍，两项都喜欢的人数与只喜欢跑步的人数相同。这个班有多少人？"), 35,
        tr("둘 다 좋아하는 사람이 x명이면 달리기를 좋아하는 사람은 2x명이에요. 수영을 좋아하는 6x명에 달리기만 좋아하는 x명을 더하면 7x명이므로 35명이에요.", "If x like both, 2x like running. Add x who like only running to the 6x who like swimming. The only possible multiple of 7 is 35.", "设两项都喜欢的有x人。喜欢跑步的有2x人，喜欢游泳的有6x人，再加只喜欢跑步的x人，共7x人，唯一符合范围的是35。"))),

    lesson(18, "algebra", "model-a-removed-units-digit",
      tr("일의 자리를 지운 수와 원래 수", "Relate a number to its truncated form", "联系去掉个位前后的两个数"),
      tr("일의 자리를 지운 수에 10을 곱한 뒤 어떤 수를 더해야 하나요?", "What must be added after multiplying the shortened number by 10?", "把去掉个位后的数乘10，再加几才会得到原数？"), [
      step(tr("원래 수를 자릿값으로 나타내요", "Write the original using place value", "用数位表示原数"),
        tr("일의 자리를 지운 수가 n이면 원래 수는 10n+1이에요. 두 수를 빼면 9n+1이 남아요.", "If n is the number with the units digit removed, the original is 10n+1. Their difference is 9n+1.", "设去掉个位后的数是n，原数就是10n+1。两个数相减得9n+1。"),
        [98,432,673,470], [line(122,450,220,450),line(214,467,456,467)], ["(10n + 1) − n = 9n + 1"]),
      step(tr("원래 수를 되찾아 숫자를 더해요", "Recover the original and add its digits", "还原原数并把各位数字相加"),
        tr("9n+1＝2026이므로 n＝225예요. 원래 수 2251의 각 자리 숫자를 더하면 10이에요.", "From 9n+1＝2026 we get n＝225. The original is 2251, whose digits add to 10.", "由9n+1＝2026得n＝225。原数是2251，各位数字之和为10。"),
        [96,512,517,537], [rect(98,514,142,533)], ["9n = 2025", "10 × 225 + 1 = 2251", "2 + 2 + 5 + 1 = 10"])
      ], practice(
        tr("일의 자리가 3인 자연수에서 3을 지웠더니 원래 수보다 1110만큼 작아졌어요. 원래 수의 각 자리 숫자의 합을 구하세요.", "A positive integer ends in 3. Removing the last digit makes it 1110 smaller. Find the digit sum of the original.", "一个正整数的个位是3。去掉个位后，比原数少1110。求原数各位数字之和。"), 9,
        tr("지운 수를 n이라 하면 9n+3＝1110이라 n＝123이에요. 1233의 각 자리 숫자의 합은 9예요.", "With n as the shortened number, 9n+3＝1110, so n＝123. The original is 1233 and its digit sum is 9.", "设去掉个位后为n，9n+3＝1110，得n＝123。原数是1233，各位数字之和为9。"))),

    lesson(19, "geometry", "opposite-and-adjacent-cube-faces",
      tr("정육면체에서 이웃한 면과 마주 보는 면", "Check adjacent and opposite faces of a cube", "判断正方体的相邻面与相对面"),
      tr("작은 정사각형 네 개가 합쳐지는 면이 어느 면을 마주 보는지 먼저 보세요.", "Find the face opposite the one made from the four small squares.", "先找出四个小正方形拼成的面与哪一面相对。"), [
      step(tr("네 조각이 닫히는 면을 찾아요", "Locate the face closed by the four tabs", "找出由四个小片合成的面"),
        tr("작은 정사각형 네 개를 접으면 한 면을 만들어요. 그 면은 검은 점이 있는 가운데 면을 마주 보므로 검은 점의 면과 모서리를 맞댈 수 없어요. A와 E를 지워요.", "The four small tabs close the face opposite the central black dot. That face cannot share an edge with the black dot, ruling out A and E.", "四个小片合成的面与中间有黑点的面相对，不能与黑点面共用一条棱，所以排除A和E。"),
        [535,550,665,679], [rect(541,598,558,614),rect(599,555,616,572),rect(642,612,660,630),rect(585,657,601,673),rect(585,598,616,629)]),
      step(tr("검은 칸의 위치와 빈 면의 관계를 봐요", "Check the dark squares and the two blank faces", "检查黑格位置和两个空白面"),
        tr("검은 작은 칸 두 개는 대각선에 있어요. 한 변을 함께 쓰는 B는 달라요. 빈 원과 이웃한 두 빈 면은 서로 마주 보므로 D처럼 맞닿을 수 없어요. 남는 보기는 C예요.", "The two black squares are diagonally opposite, ruling out B. The two blank faces next to the hollow circle face are opposite each other, ruling out D. C remains.", "两个黑格位于对角，排除黑格共边的B。与空心圆面相邻的两个空白面彼此相对，排除D。剩下C。"),
        [106,613,454,743], [[[398,637],[421,664]],rect(390,620,448,679)])
      ], practice(
        tr("정육면체에서 빨간 면과 파란 면이 서로 마주 봐요. 빨간 면과도 파란 면과도 모서리를 하나씩 함께 쓰는 면은 몇 개인가요?", "A cube’s red face and blue face are opposite. How many faces share an edge with both of them?", "正方体的红面与蓝面相对。同时与红面、蓝面各共用一条棱的面有几个？"), 4,
        tr("마주 보는 두 면 사이를 두르는 네 면은 각각 빨간 면과 파란 면에 닿아요.", "Each of the four faces around the cube meets both opposing faces.", "围在两个相对面之间的四个面，各与红面和蓝面共用一条棱。"))),

    lesson(20, "number", "addition-carries-with-digits",
      tr("일의 자리와 십의 자리의 올림", "Track carries in a digit puzzle", "追踪数字谜题里的进位"),
      tr("일의 자리와 십의 자리에서 B+C가 반복돼요. 두 자리의 올림을 비교해 보세요.", "The sum B+C occurs in both the units and tens columns. Compare their carries.", "个位和十位都出现B+C。比较这两列的进位。"), [
      step(tr("두 자리의 덧셈을 비교해요", "Compare units and tens", "比较个位和十位"),
        tr("일의 자리 올림을 u, 십의 자리 올림을 v라 하면 B+C＝A+10u이고 B+C+u＝4+10v예요. 따라서 A+11u＝4+10v예요.", "Let u be the carry from units and v the carry from tens. Then B+C＝A+10u and B+C+u＝4+10v, so A+11u＝4+10v.", "设个位向十位进u，十位向百位进v。则B+C＝A+10u，且B+C+u＝4+10v，所以A+11u＝4+10v。"),
        [554,783,655,855], [rect(627,789,647,850),rect(606,789,626,850)],
        ["B + C = A + 10u", "B + C + u = 4 + 10v"]),
      step(tr("올림 두 가지를 대입해요", "Test the two possible first carries", "代入个位两种进位情况"),
        tr("u가 0이면 A＝4, v＝0이라 C＝8인데, B+C가 4가 될 수 없어요. u가 1이면 v＝1, A＝3, C＝7이고 B＝6이에요.", "Without a first carry, A＝4, v＝0 and C＝8, so B+C cannot be 4. With u＝1, the equation gives v＝1 and A＝3. The hundreds then give C＝7, leaving B＝6.", "若u＝0，则A＝4、v＝0、C＝8，不可能使B+C等于4。若u＝1，则v＝1、A＝3，百位给出C＝7，再得B＝6。"),
        [554,783,655,855], [rect(581,790,604,850),line(584,851,642,851)],
        ["2 × 3 + 1 = 7", "B + 7 = 13", "3 + 6 + 7 = 16"])
      ], practice(
        tr("A와 B가 각기 0이 아닌 숫자예요. 두 자리 수 AB와 BA를 더하면 132가 돼요. A+B를 구하세요.", "A and B are non-zero digits. The two-digit numbers AB and BA add to 132. Find A+B.", "A和B都不是0。两位数AB与BA的和为132，求A+B。"), 12,
        tr("합은 10A+B+10B+A＝11(A+B)예요. 132를 11로 나누면 12예요.", "The sum is 10A+B+10B+A＝11(A+B). Dividing 132 by 11 gives 12.", "两数的和是10A+B+10B+A＝11(A+B)。132除以11得12。"))),

    lesson(21, "geometry", "subtract-area-of-a-parallel-cut",
      tr("평행하게 자르고 남은 넓이", "Find the area left after a parallel cut", "求平行切割后剩下的面积"),
      tr("맨 왼쪽과 맨 오른쪽 정사각형의 높이 차를 잘려 나간 삼각형의 높이와 비교해 보세요.", "Compare the height difference of the two end squares with the height of the missing triangle.", "比较两端正方形的高度差与被切去三角形的高度。"), [
      step(tr("다섯 정사각형의 넓이와 밑변을 더해요", "Add the square areas and their widths", "求五个正方形的面积和总宽"),
        tr("변의 길이는 1, 2, 3, 4, 5이고 전체 넓이는 55예요. 나란히 붙은 밑변의 길이는 15예요. 양 끝 정사각형의 변은 4와 5예요.", "The side lengths 1, 2, 3, 4 and 5 give total area 55 and total width 15. The two end squares have sides 4 and 5.", "边长1、2、3、4、5的五个正方形面积共55，总宽为15。两端正方形的边长是4和5。"),
        [451,94,657,185], [line(465,172,638,172),line(469,123,469,167),line(636,112,636,155)], ["1 + 4 + 9 + 16 + 25 = 55"]),
      step(tr("아래에서 잘려 나간 삼각형을 빼요", "Subtract the triangle below the cut", "减去下方切掉的三角形"),
        tr("AB가 CD와 평행하므로 오른쪽 끝에서 잘린 높이는 두 정사각형의 높이 차 1이에요. 밑변 15, 높이 1인 삼각형의 넓이 7.5를 빼요.", "Because AB is parallel to CD, the cut rises by 1 across the full width. The removed triangle has base 15 and height 1, so subtract 7.5.", "AB与CD平行，切线从左到右升高1。被切掉的三角形底为15、高为1，面积为7.5。"),
        [451,94,657,185], [[[470,167],[635,167],[635,156],[470,167]],line(470,122,635,112)],
        ["15 × 1/2 = 7.5", "55 − 7.5 = 47.5"], [[644,170,"1"]])
      ], practice(
        tr("한 변의 길이가 3인 정사각형을 왼쪽에, 5인 정사각형을 오른쪽에 붙였어요. 밑변은 같은 직선 위에 있어요. 왼쪽 아래 꼭짓점에서 양쪽 바깥 위 꼭짓점을 잇는 선분과 평행하게 잘라 아래 조각을 덜어 냈어요. 남은 넓이는 얼마인가요?", "Squares of sides 3 and 5 stand side by side on the same baseline, smaller on the left. Cut from the bottom-left vertex along a line parallel to the segment joining the outer top corners. Remove the piece below the cut. What area remains?", "边长为3和5的两个正方形左右相接，小的在左，底边在同一直线上。从左下顶点沿平行于两个外侧上顶点连线的方向剪开，去掉切线下方的部分。剩余面积是多少？"), 26,
        tr("전체는 9+25＝34예요. 잘려 나간 삼각형의 밑변은 8, 높이는 2라서 넓이가 8이에요. 34−8＝26이에요.", "The original area is 9+25＝34. The triangle has base 8 and height 2, so it has area 8. The difference is 26.", "原面积为9+25＝34。剪去的三角形底为8、高为2，面积为8，因此剩下26。"))),

    lesson(22, "number", "compare-clock-rates",
      tr("빠른 시계와 느린 시계", "Compare fast and slow clocks", "比较走快和走慢的钟"),
      tr("실제 1시간이 흐를 때 두 시계가 각각 몇 분 움직이는지 써 보세요.", "Write how many minutes each watch advances in one real hour.", "写出实际经过一小时时，两只表各走了多少分钟。"), [
      step(tr("느린 시계로 실제 시간을 구해요", "Find the real time from the slow watch", "由慢表求实际经过的时间"),
        tr("느린 시계로 오후 9시부터 다음 날 오전 8시까지는 11시간, 즉 660분이에요. 실제 한 시간당 55분씩 움직였으므로 실제로 12시간이 흘렀어요.", "The slow watch moves 11 hours, or 660 minutes. It advances 55 minutes per real hour, so 12 real hours pass.", "慢表从晚上9点走到第二天早上8点，共走11小时，也就是660分钟。每实际过一小时它走55分钟，因此实际过了12小时。"),
        [98,290,674,350], [line(284,322,447,322),line(102,338,452,338)], ["11 × 60 = 660", "660 ÷ 55 = 12"]),
      step(tr("빠른 시계가 움직인 시간을 더해요", "Add the fast watch’s elapsed time", "加上快表走过的时间"),
        tr("빠른 시계는 실제 한 시간당 65분씩 움직여요. 12시간 동안 780분, 즉 13시간 움직였어요. 오후 9시에 13시간을 더하면 다음 날 오전 10시예요.", "The fast watch advances 65 minutes per real hour. In 12 hours it moves 780 minutes, or 13 hours. Adding 13 hours to 9 pm gives 10 am the next day.", "快表每实际过一小时走65分钟。12小时共走780分钟，也就是13小时。从晚上9点加13小时，得到第二天上午10点。"),
        [99,416,486,456], [rect(379,417,479,435)], ["12 × 65 = 780", "780 ÷ 60 = 13", "21:00 + 13h → 10:00"])
      ], practice(
        tr("오전 7시에 두 시계를 맞췄어요. 한 시계는 실제 한 시간에 4분씩 느려지고 다른 시계는 4분씩 빨라져요. 느린 시계가 오전 10시 44분이면 빠른 시계는 오전 11시 몇 분인가요?", "Two clocks are set at 7 am. One loses four minutes per real hour and the other gains four. When the slow clock reads 10:44 am, how many minutes past 11 does the fast clock show?", "上午7点把两个钟校准。一个每实际过一小时慢4分钟，另一个快4分钟。慢钟显示上午10:44时，快钟显示上午11点过多少分钟？"), 16,
        tr("느린 시계는 224분 움직였으므로 실제로 4시간이 지났어요. 빠른 시계는 256분 움직여 오전 11시 16분이에요.", "The slow clock moves 224 minutes at 56 minutes per real hour. After four real hours, the fast clock has moved 256 minutes, showing 11:16 am.", "慢钟每小时走56分钟，走224分钟用了4小时。快钟走了256分钟，显示上午11:16。"))),

    lesson(23, "geometry", "rectangle-area-ratios",
      tr("높이가 같은 직사각형의 넓이 비", "Use area ratios in a partitioned rectangle", "利用分割长方形中的面积比"),
      tr("넓이 9인 부분의 위쪽 변을 왼쪽으로 연장해 보세요.", "Extend the upper edge of the area-9 part to the left.", "把面积为9的长方形上边向左延长。"), [
      step(tr("왼쪽 위 부분을 나눠요", "Split the upper left rectangle", "分开左上方的长方形"),
        tr("가운데 9와 18은 너비가 같아서 높이가 1:2예요. 높이 9에 해당하는 띠를 왼쪽까지 나누면, 그 띠의 왼쪽 넓이는 12의 절반인 6이에요. 24에서 빼면 위쪽 왼편은 18이에요.", "The area-9 and area-18 rectangles share a width, so their heights are in the ratio 1:2. The left part of the matching strip has area 6, half of 12. The remaining upper-left area is 24−6＝18.", "面积为9和18的两块等宽，所以高之比是1:2。把面积为9的横条向左延伸，左边同高的小块面积是12的一半，即6。左上剩下24−6＝18。"),
        [526,475,669,585], [line(533,529,573,529),rect(573,529,629,577)], ["9 : 18 = 1 : 2", "24 − 6 = 18"], [[553,544,"6"],[554,506,"18"]]),
      step(tr("같은 높이를 가진 넓이로 계산해요", "Scale from equal heights", "用相同高度换算面积"),
        tr("윗줄에서 오른쪽 전체 너비는 왼쪽 너비의 42/18배예요. 아래 두 줄의 높이를 합친 왼쪽 넓이는 6+12＝18이므로 같은 높이의 오른쪽 전체 넓이는 42예요. 9와 18을 빼면 15가 남아요.", "In the top row, the entire right width is 42/18 times the left width. The two lower rows together also have left area 6+12＝18, so their whole right side has area 42. Remove the known 9 and 18.", "最上方一行，右边总宽是左边宽的42/18倍。下面两行合起来，左边面积也是6+12＝18，右边同高的总面积就是42。减去9和18，剩15。"),
        [526,475,669,585], [line(533,529,573,529),rect(573,480,661,529),rect(573,529,661,577)],
        ["6 + 12 = 18", "42 − 9 − 18 = 15"])
      ], practice(
        tr("직사각형을 가로선 하나와 세로선 하나로 나눴어요. 위 왼쪽 넓이는 18, 위 오른쪽은 27, 아래 왼쪽은 12예요. 아래 오른쪽 넓이를 구하세요.", "One horizontal and one vertical cut split a rectangle into four rectangles. The top left area is 18, top right 27, and bottom left 12. Find the bottom right area.", "一条横线和一条竖线把长方形分成四块。左上面积18、右上27、左下12，求右下面积。"), 18,
        tr("위와 아래 모두 오른쪽 너비는 왼쪽 너비의 27/18배예요. 아래 오른쪽은 12×27/18＝18이에요.", "The right width is 27/18 times the left width in both rows. The missing area is 12×27/18＝18.", "每行的右边宽度都是左边的27/18倍，所以右下面积是12×27/18＝18。"))),

    lesson(24, "number", "parity-and-bounds-in-a-count",
      tr("짝수 조건과 가능한 수의 범위", "Use parity and bounds together", "结合奇偶性和取值范围"),
      tr("두 사람의 펜 수가 짝수라는 사실을 전체의 조건에 써 보세요.", "Use the fact that two of the pen counts are even.", "利用其中两人的钢笔数都是偶数这个条件。"), [
      step(tr("세 사람의 펜 수는 모두 짝수예요", "All three pen counts are even", "三人的钢笔数都是偶数"),
        tr("펜과 자는 합쳐서 30개예요. 자가 짝수 개이므로 펜도 짝수 개예요. 안나와 바시아의 펜 수는 각각 다른 사람의 자 수의 두 배라서, 클레아의 펜 수도 짝수예요.", "There are 30 items. An even number of rulers means an even number of pens. Anna and Vasia each have twice someone’s ruler count, so their pen counts are even. Clea’s must be even too.", "钢笔和尺一共30件。尺的总数为偶数，所以钢笔总数也为偶数。安娜和瓦西亚的钢笔数各是别人尺子数的两倍，因此克莱娅的钢笔数也是偶数。"),
        [100,594,675,649], [line(103,629,547,629),line(103,645,457,645)], ["A + B + C = 30 − R"]),
      step(tr("살 수 있는 범위로 답을 좁혀요", "Narrow the counts using the limits", "用购买数量的限制缩小范围"),
        tr("안나와 바시아는 펜을 각각 10개 이하로 사므로 클레아와 안나는 자를 각각 5개 이하로 샀어요. 안나의 펜이 5~10개이므로 클레아의 자는 3~5개예요. 클레아의 펜은 5 이상 7 이하인 짝수, 즉 6개라 안나는 8개, 바시아는 4개예요.", "Anna and Vasia each buy at most 10 pens, so Clea and Anna each buy at most 5 rulers. Anna therefore buys 5 to 10 pens, and Clea 3 to 5 rulers. Clea’s even pen count lies from 5 to 7, so it is 6. Anna buys 8 pens and Vasia buys 4.", "安娜和瓦西亚的钢笔数都不超过10，所以克莱娅和安娜的尺子数都不超过5。安娜买了5至10支钢笔，因此克莱娅买了3至5把尺。克莱娅的钢笔数是5至7间的偶数，只能是6。安娜买8支，瓦西亚买4支。"),
        [98,705,521,728], [rect(165,707,204,725)], ["5 ≤ C ≤ 7", "A = 2(10 − 6) = 8", "B = 2(10 − 8) = 4"])
      ], practice(
        tr("A, B, C가 펜과 자를 각각 합쳐 6개씩 샀어요. A의 펜은 C의 자의 두 배, B의 펜은 A의 자의 두 배예요. 자의 전체 수가 짝수라면 B의 펜은 몇 개인가요?", "A, B and C each buy six items, pens or rulers. A buys twice as many pens as C buys rulers. B buys twice as many pens as A buys rulers. The total number of rulers is even. How many pens does B buy?", "A、B、C各买了6件文具，每件是钢笔或尺。A的钢笔数是C的尺数的两倍，B的钢笔数是A的尺数的两倍。尺的总数为偶数，B买了几支钢笔？"), 4,
        tr("C의 펜은 짝수예요. A의 펜은 3~6개이므로 C의 자는 2~3개예요. 그 범위에서 C의 펜은 4개뿐이에요. A는 펜 4개, 자 2개를 샀으므로 B의 펜은 4개예요.", "C’s pen count is even. A buys 3 to 6 pens, which puts C’s ruler count between 2 and 3. C’s only possible even pen count is 4. A buys four pens and two rulers, so B buys four pens.", "C的钢笔数是偶数。A买3至6支钢笔，因此C买2至3把尺。C的钢笔数只能是4，得A买4支钢笔、2把尺，所以B买4支钢笔。"))),

    lesson(25, "geometry", "rotation-and-isosceles-angles",
      tr("회전 뒤 생기는 이등변삼각형", "Use the isosceles triangle made by rotation", "利用旋转得到的等腰三角形"),
      tr("회전의 중심 B에서 C와 C′까지의 거리를 비교해 보세요.", "Compare the distances from the rotation centre B to C and C′.", "比较旋转中心B到C与C′的距离。"), [
      step(tr("회전에서 같은 변과 각을 찾아요", "Find the equal sides and matching angle", "找出对应角和相等的边"),
        tr("회전해도 BC와 BC′의 길이는 같아요. ∠BCA가 ∠BC′A′로 옮겨지고, C′에서 A′와 C는 같은 방향에 있으므로 ∠BC′C＝15°예요.", "Rotation preserves BC＝BC′. Angle BCA becomes angle BC′A′. Since A′ and C are on the same ray from C′, angle BC′C is 15°.", "旋转保持BC＝BC′。∠BCA对应∠BC′A′，而从C′看A′和C在同一条射线上，所以∠BC′C＝15°。"),
        [483,741,664,830], [line(496,756,570,808),line(570,808,649,809),[[625,800],[624,805],[623,809]]],
        ["BC = BC′"], [[635,796,"15°"]]),
      step(tr("B의 각을 구해 원래 삼각형으로 돌아와요", "Find the angle at B, then return to ABC", "求B处的角，再回到原三角形"),
        tr("삼각형 BCC′에서 밑각이 각각 15°라 ∠CBC′는 150°예요. 직선 위의 ∠ABC는 30°예요. 삼각형 ABC의 나머지 각은 135°예요.", "Triangle BCC′ has two base angles of 15°, so angle CBC′ is 150°. On the straight line through B, angle ABC is 30°. The last angle of ABC is 135°.", "等腰三角形BCC′的两个底角都是15°，顶角∠CBC′为150°。B在直线上，∠ABC为30°。三角形ABC剩下的角是135°。"),
        [483,741,664,830], [[[496,756],[530,809],[570,809],[496,756]],[[552,809],[553,803],[556,799]]],
        ["180° − 2 × 15° = 150°", "180° − 150° = 30°", "180° − 30° − 15° = 135°"], [[549,793,"30°"]])
      ], practice(
        tr("같은 회전에서 A, B, C′가 이 순서로 한 직선에 있고, C′에서 A′와 C를 향한 방향이 같아요. ∠BCA가 20°일 때 ∠BAC는 몇 도인가요?", "A rotation about B maps ABC to A′BC′. A, B and C′ lie in that order on a line, and A′ and C lie on the same ray from C′. If angle BCA is 20°, find angle BAC in degrees.", "绕B旋转，三角形ABC变成A′BC′。A、B、C′依次在同一直线上，从C′朝向A′与C的射线相同。若∠BCA为20°，∠BAC是多少度？"), 120,
        tr("삼각형 BCC′의 밑각은 20°씩이라 ∠CBC′는 140°예요. ∠ABC＝40°이므로 ∠BAC＝180°−40°−20°＝120°예요.", "The base angles of BCC′ are each 20°, so CBC′ is 140° and ABC is 40°. Thus angle BAC is 180°−40°−20°＝120°.", "等腰三角形BCC′的底角各为20°，故∠CBC′为140°，∠ABC为40°。于是∠BAC＝180°−40°−20°＝120°。"))),

    lesson(26, "geometry", "maximize-surface-gain-per-cube",
      tr("작은 정육면체를 빼고 겉넓이 늘리기", "Increase surface area by removing unit cubes", "移走单位正方体以增加表面积"),
      tr("작은 정육면체 하나를 빼면 원래 보이던 면과 새로 보이는 면이 각각 몇 개인가요?", "When one cube is removed, how many exposed faces can disappear and how many new faces can appear?", "移走一个小正方体时，原来看得见的面最少消失几个，新露出的面最多有几个？"), [
      step(tr("한 개를 뺄 때 최대 증가량을 구해요", "Bound the gain from one removal", "求移走一块时的最大增量"),
        tr("겉에서 꺼내는 한 조각은 드러난 면이 적어도 하나예요. 그 면이 사라지고 최대 다섯 면이 새로 드러나 한 번에 최대 4 늘어요. 원래 겉넓이는 96이고 그 절반인 48을 늘려야 해요.", "A cube removed from the outside already has at least one exposed face. Removing it loses that face and exposes at most five new ones, a net gain of at most 4. The original surface area is 96, so the required gain is 48.", "能从外面取出的正方体至少有一个面露在外面。移走它会失去这个面，最多新露出五个面，每次最多增加4。原表面积为96，需要增加48。"),
        [96,99,675,147], [line(434,118,641,118),line(541,134,650,134)], ["6 × 4² = 96", "96 × 1/2 = 48", "5 − 1 = 4"]),
      {
        ...step(tr("열두 개로 실제로 48을 늘려요", "Achieve the gain with twelve cubes", "用十二块达到所需增量"),
          tr("각 면 안쪽의 2×2에서 대각선 위치 두 조각을 골라 빼요. 제거할 조각들은 모서리에 닿지 않고 서로 면을 맞대지 않아요. 여섯 면에서 각각 두 개씩 빼면 모두 12개이고, 겉넓이가 48 늘어요.", "On each face remove two diagonally positioned cubes from the central 2×2. These never share a face with another removed cube and are away from the edges. Two from each of six faces give twelve removals and a gain of 48.", "在每个面的中央2×2中移走对角上的两块。被移走的方块远离大正方体的棱，而且互不共用一个面。六个面各移两块，共12块，表面积刚好增加48。"),
          [98,192,514,218], [rect(377,195,422,214)], ["48 ÷ 4 = 12", "6 × 2 = 12"]),
        diagram: {
          viewBox: [0, 0, 120, 72],
          label: tr("4×4 한 면에서 가운데 대각선 칸 두 개를 표시했어요.", "Two diagonal squares in the central 2×2 of one face.", "标出一个4×4表面中央2×2中的两个对角格。"),
          shapes: [
            ["rect", { x: 28, y: 4, width: 64, height: 64, fill: "#f7fafc", stroke: "#233c4d" }],
            ["path", { d: "M44 4v64M60 4v64M76 4v64M28 20h64M28 36h64M28 52h64", stroke: "#233c4d" }],
            ["path", { d: "M47 23l10 10m0-10-10 10M63 39l10 10m0-10-10 10", stroke: "#2762a5", "stroke-width": 2.4 }]
          ]
        }
      }
      ], practice(
        tr("한 모서리가 5인 정육면체를 단위 정육면체로 만들었어요. 겉에서 단위 정육면체를 꺼내 겉넓이를 24 늘리려면 최소 몇 개를 빼야 하나요?", "A cube of side 5 is made of unit cubes. Remove cubes from the outside to increase the surface area by 24. What is the minimum number to remove?", "棱长为5的大正方体由单位正方体组成。从外部取走一些小正方体，使表面积增加24，最少要取走几块？"), 6,
        tr("한 개를 뺄 때 최대 4 늘어요. 각 면의 한가운데 조각을 하나씩 빼면 서로 맞닿지 않아 여섯 개로 24를 늘려요.", "Each cube can add at most 4. Removing the centre cube from each of the six faces yields exactly 24, achieving the bound.", "每移一块最多增加4。六个面各移走正中心的一块，彼此不相邻，恰好增加24。"))),

    lesson(27, "counting", "test-two-truth-cases",
      tr("참과 거짓이 일치하는 경우", "Find a consistent truth assignment", "找出前后一致的真假组合"),
      tr("2번과 3번은 같은 참·거짓 값을 가져요. 두 경우를 확인하세요.", "Statements 2 and 3 must have the same truth value. Test both cases.", "第2、3句的真假必须相同。试两种情况。"), [
      step(tr("2번과 3번이 참이면 모순이에요", "If 2 and 3 are true, a contradiction follows", "若第2、3句为真，会出现矛盾"),
        tr("2번과 3번이 참이면 4번은 거짓이에요. 1번도 거짓이라면 거짓이 정확히 두 개여서 1번이 참이 돼요. 1번이 참이라면 거짓은 4번뿐이라 1번이 거짓이 돼요.", "If 2 and 3 are true, 4 is false. If 1 is false, exactly two are false, which would make 1 true. If 1 is true, only 4 is false, which would make 1 false.", "若第2、3句为真，第4句为假。若第1句为假，恰有两句为假，第1句反而为真。若第1句为真，就只有第4句为假，第1句反而为假。"),
        [97,259,628,328], [line(106,290,415,290),line(106,305,458,305),line(106,322,524,322)]),
      step(tr("4번만 참인 경우를 확인해요", "Check the case with only statement 4 true", "验证只有第4句为真的情况"),
        tr("2번과 3번이 거짓일 때 1번이 참이면 4번은 거짓이고 거짓이 세 개라 모순이에요. 1번도 거짓이면 4번은 참이고 거짓이 세 개여서 네 문장의 내용과 들어맞아요.", "With 2 and 3 false, making 1 true also makes 4 false. That gives three false statements, contradicting 1. Making 1 false leaves 4 true and three false statements, so all the statements are consistent.", "若第2、3句为假而第1句为真，第4句为假，就有三句为假，与第1句矛盾。若第1句也为假，第4句为真，共三句为假，四句都自洽。"),
        [97,259,628,328], [line(106,275,364,275),line(106,322,532,322)], [],
        [[604,276,"×"],[604,293,"×"],[604,308,"×"],[604,323,"✓"]])
      ], practice(
        tr("P: 세 문장이 모두 참이다. Q: R은 참이다. R: P는 거짓이다. 참인 문장은 몇 개인가요?", "P: All three statements are true. Q: R is true. R: P is false. How many statements are true?", "P：三句话都是真的。Q：R是真的。R：P是假的。有几句话是真的？"), 2,
        tr("P가 참이면 R이 거짓이라 모순이에요. P가 거짓이면 R과 Q가 참이고, 참인 문장은 두 개예요.", "If P were true, R would be false, a contradiction. So P is false and both R and Q are true: two true statements.", "若P为真，R为假，与P矛盾。因此P为假，R和Q为真，共两句真话。"))),

    lesson(28, "counting", "enumerate-divisible-consecutive-triples",
      tr("나눗셈 조건을 쓰며 수의 배열 세기", "Enumerate rows using divisibility", "按整除条件列出排列"),
      tr("맨 뒤의 홀수부터 고른 뒤, 왼쪽으로 한 자리씩 채우세요.", "Choose the odd last digit and fill the row from right to left.", "先选最后一个奇数，再从右往左逐格填入。"), [
      step(tr("오른쪽 두 수의 합에서 앞 수를 정해요", "Use the last two terms to test the preceding term", "用右边两数的和筛选前一项"),
        tr("연속한 세 수가 a, b, c면 합이 a로 나누어떨어질 때 b+c도 a로 나누어떨어져요. 끝 수 1, 3, 5 각각에 대해 그 앞의 수를 고르고, 남은 수 중 두 수의 합의 약수만 왼쪽에 붙여요.", "For consecutive terms a, b, c, the rule is equivalent to a dividing b+c. Start with an ending of 1, 3 or 5, choose its predecessor, then extend left using unused divisors of the sum of the next two terms.", "对连续三项a、b、c，a整除三项之和等价于a整除b+c。末位取1、3或5，选倒数第二项，再从未用数字里选出右边两项和的因数，向左填入。"),
        [98,374,676,421], [line(112,389,663,389),line(103,406,615,406)], ["(a + b + c) ÷ a", "(b + c) ÷ a"]),
      step(tr("끝 수마다 끝까지 이어지는 배열을 세어요", "Count the completed rows for each ending", "按末位统计完整排列"),
        tr("끝이 1이면 23541, 45321이고, 3이면 25143이에요. 끝이 5이면 21345, 43125예요. 세 가지 끝 수에서 각각 2개, 1개, 2개라 모두 5개예요.", "Ending in 1 gives 23541 and 45321. Ending in 3 gives 25143. Ending in 5 gives 21345 and 43125. The counts are 2, 1 and 2, giving five rows.", "末位为1有23541、45321，末位为3有25143，末位为5有21345、43125。三种末位分别有2、1、2种，共5种。"),
        [98,463,520,487], [rect(379,466,417,484)], ["2 + 1 + 2 = 5"])
      ], practice(
        tr("1, 2, 3, 4를 한 번씩 써서 마지막 수가 짝수인 줄을 만들어요. 연속한 세 수의 합이 그 세 수의 첫 번째 수로 나누어떨어지는 줄은 몇 개 있나요?", "Arrange 1, 2, 3 and 4 once each, with an even number last. For each consecutive triple, its sum must be divisible by its first member. How many arrangements work?", "把1、2、3、4各用一次排成一行，最后一项为偶数。每三个连续项的和都能被这三个数中的第一项整除。共有多少种排法？"), 6,
        tr("뒤에서부터 두 수의 합을 나누는 수를 붙여요. 끝이 2면 1342, 4132, 4312, 끝이 4면 1324, 2134, 3124예요.", "Extend left by a divisor of the next two terms’ sum. The rows ending in 2 are 1342, 4132, 4312. Those ending in 4 are 1324, 2134, 3124.", "从右往左，每次填入能整除右边两项之和的数。末位是2的有1342、4132、4312，末位是4的有1324、2134、3124。"))),

    lesson(29, "geometry", "equal-legs-and-parallel-base-angles",
      tr("이등변삼각형과 평행선에서 각 구하기", "Find angles using equal sides and parallel lines", "利用等边关系与平行线求角"),
      tr("∠EDA와 ∠BAD를 공통 각의 3배와 2배로 두세요.", "Write EDA and BAD as three and two times the same angle.", "把∠EDA和∠BAD分别看作同一个角的3倍和2倍。"), [
      step(tr("밑각이 같은 삼각형을 써요", "Use the equal base angles of AED", "利用三角形AED的两个底角相等"),
        tr("∠EDA를 3x, ∠BAD를 2x로 놓아요. EA＝ED이므로 ∠EAD도 3x예요. 그러면 ∠AED와 같은 ∠ADC는 180°−6x예요.", "Write EDA as 3x and BAD as 2x. Since EA＝ED, EAD is also 3x. Hence AED, and therefore ADC, is 180°−6x.", "设∠EDA＝3x、∠BAD＝2x。由EA＝ED得∠EAD＝3x，所以∠AED，也就是∠ADC，等于180°−6x。"),
        [595,532,686,623], [[[611,568],[649,544],[668,580],[611,568]]], ["∠ADC = 180° − 6x"],
        [[630,567,"3x"],[654,575,"3x"]]),
      step(tr("평행사변형이 될 수 없는 이유를 봐요", "Rule out parallel legs", "排除两腰平行的情况"),
        tr("AB와 CD까지 평행하면 평행사변형의 이웃한 두 각인 ∠BAD와 ∠ADC의 합이 180°예요. 그러면 2x+180°−6x＝180°이라 x＝0이 되는데, 주어진 각의 비를 이룰 수 없어요.", "If AB and CD were also parallel, BAD and ADC would be supplementary angles of a parallelogram. Then 2x+180°−6x＝180°, forcing x＝0, which cannot give the stated angle ratio.", "如果AB与CD也平行，ABCD就是平行四边形，邻角∠BAD与∠ADC互补。于是2x+180°−6x＝180°，得x＝0，无法形成题给的角度比。"),
        [595,532,686,623], [line(611,569,617,603),line(668,580,651,610),line(611,569,668,580),line(617,603,651,610)],
        ["2x + (180° − 6x) = 180°", "x = 0"]),
      step(tr("사다리꼴의 밑각과 한쪽 내각을 구해요", "Use the trapezium and the co-interior angles", "利用等腰梯形和同旁内角"),
        tr("평행한 두 밑변과 같은 길이의 두 옆변으로 등변사다리꼴이 돼요. 밑각 ∠BAD와 ∠ADC는 같아서 180°−6x＝2x예요. ∠ADC가 45°이므로 같은 쪽 내각인 ∠DCB는 135°예요.", "The parallel bases and equal nonparallel sides form an isosceles trapezium. Its base angles BAD and ADC are equal, so 180°−6x＝2x. Then ADC is 45°, and DCB, its co-interior angle, is 135°.", "两底平行、两腰相等，ABCD是等腰梯形。同一底边上的∠BAD与∠ADC相等，故180°−6x＝2x。∠ADC为45°，同旁内角∠DCB为135°。"),
        [595,532,686,623], [[[611,569],[617,603],[651,610],[668,580],[611,569]],[[654,601],[648,597],[642,603]]],
        ["8x = 180°", "2x = 45°", "180° − 45° = 135°"])
      ], practice(
        tr("AD와 BC가 평행한 등변사다리꼴 ABCD에서 AD 위쪽에 EA＝ED인 삼각형 EAD를 만들었어요. ∠AED＝∠ADC이고 ∠EDA와 ∠BAD의 비가 2:1이에요. ∠DCB는 몇 도인가요?", "ABCD is an isosceles trapezium with AD parallel to BC. Triangle EAD is attached above AD with EA＝ED. If AED＝ADC and the angle ratio EDA:BAD is 2:1, find angle DCB in degrees.", "等腰梯形ABCD中AD∥BC。在AD上方作等腰三角形EAD，EA＝ED。若∠AED＝∠ADC，且∠EDA:∠BAD＝2:1，求∠DCB的度数。"), 144,
        tr("∠BAD를 x라 하면 ∠EDA와 ∠EAD는 각각 2x예요. ∠ADC는 ∠BAD와 같으므로 180°−4x＝x예요. x＝36°이고 ∠DCB는 144°예요.", "Let BAD be x. Then the two base angles of EAD are 2x. Since ADC equals BAD, 180°−4x＝x. Thus x＝36° and DCB＝144°.", "设∠BAD＝x，∠EDA与∠EAD各为2x。∠ADC等于∠BAD，所以180°−4x＝x，得x＝36°，于是∠DCB＝144°。"))),

    lesson(30, "counting", "update-candidates-after-shared-answers",
      tr("두 사람의 대답을 듣고 후보 좁히기", "Narrow the choices after each shared reply", "根据两人的回答逐轮缩小范围"),
      tr("무늬나 모양이 한 후보에만 있으면 그 특징을 들은 사람은 답을 알아요.", "If a pattern or shape occurs exactly once, the person told that feature knows the answer.", "如果某种花纹或形状只出现一次，知道该特征的人就能确定答案。"), [
      step(tr("첫 번째 ‘모른다’로 두 개를 지워요", "Eliminate two from the first pair of replies", "根据第一轮‘不知道’排除两项"),
        tr("무늬가 없는 것은 B뿐이고 지팡이 모양은 C뿐이에요. 첫 질문에서 둘 다 모른다고 했으므로 B와 C는 빠져요. A, D, E가 남아요.", "B is the only plain wrapper and C the only cane shape. Since neither person can tell in the first round, eliminate B and C. A, D and E remain.", "只有B没有花纹，只有C是手杖形。第一轮两人都不知道，所以排除B和C，剩A、D、E。"),
        [104,878,511,947], [line(205,926,250,893),line(282,927,338,899)], [], [[227,943,"×"],[309,943,"×"]]),
      step(tr("남은 세 개만 보고 한 번 더 지워요", "Repeat with the three remaining sweets", "只在剩下的三项中再排除一轮"),
        tr("A만 둥글고 D만 줄무늬예요. 두 번째에도 둘 다 모른다고 했으므로 이 두 후보가 빠져 E 하나가 남아요. 두 사람은 세 번째에 동시에 알아요.", "Among A, D and E, only A is round and only D is striped. The second pair of ‘No’ replies eliminates both, so both people know it is E in the third round.", "在A、D、E中，只有A是圆形，只有D是条纹。第二轮两人都不知道，排除A和D，只剩E。第三轮两人就都知道了。"),
        [104,878,511,947], [line(205,926,250,893),line(282,927,338,899),line(128,931,179,894),line(362,927,415,887),rect(429,881,502,938)],
        [], [[463,943,"✓"]])
      ], practice(
        tr("카드 1은 줄무늬·원, 2는 민무늬·정사각형, 3은 점무늬·정사각형, 4는 점무늬·삼각형, 5는 민무늬·원이에요. 한 명은 무늬만, 다른 한 명은 모양만 알아요. 두 차례 모두 두 사람이 동시에 모른다고 한 뒤 세 번째에 둘 다 알아낸 카드의 번호는 무엇인가요?", "Card 1 is striped and round. Card 2 is plain and square. Card 3 is spotted and square. Card 4 is spotted and triangular. Card 5 is plain and round. One pupil is told the pattern, another the shape. Both say ‘I don’t know’ twice, then both know. Which card was chosen?", "卡1是条纹圆形，卡2是无纹正方形，卡3是圆点正方形，卡4是圆点三角形，卡5是无纹圆形。一人只知道花纹，另一人只知道形状。两人有两轮同时回答‘不知道’，第三轮都知道了。选中的是几号卡？"), 2,
        tr("첫째에는 줄무늬가 유일한 1과 삼각형이 유일한 4를 지워요. 둘째에는 남은 것 중 원이 유일한 5와 점무늬가 유일한 3을 지워 2만 남아요.", "The first replies remove the only striped card, 1, and the only triangle, 4. The next replies remove the remaining only circle, 5, and only spotted card, 3. Card 2 remains.", "第一轮排除唯一的条纹卡1和唯一的三角形卡4。第二轮排除余下唯一的圆形卡5和唯一的圆点卡3，只剩卡2。")))
  ];
});
